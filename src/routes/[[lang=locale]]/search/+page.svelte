<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { asset, resolve } from '$app/paths';
  import { mdiPlus } from '@mdi/js';
  import VailTag from '#lib/components/VailTag.svelte';
  import { i18n } from '#lib/i18n/index.svelte';
  import { searchState } from '#lib/searchState.svelte';
  import type { RegistryEntry } from '#lib/registry';
  import type { CategorySlug } from '#lib/vail';

  interface Props {
    data: {
      initialItems: RegistryEntry[];
      totalCount: number;
    };
  }

  interface ScoredEntry {
    item: RegistryEntry;
    score: number;
  }

  const PAGE_SIZE = 48;

  const CATEGORY_KEY: Record<CategorySlug, string> = {
    g: 'quiz-cat-game',
    s: 'quiz-cat-software',
    w: 'quiz-cat-website',
    v: 'quiz-cat-service',
    e: 'quiz-cat-experience',
    t: 'quiz-cat-thing'
  };

  const CATEGORY_ALIASES: Record<CategorySlug, string[]> = {
    g: ['g', 'game'],
    s: ['s', 'software'],
    w: ['w', 'website'],
    v: ['v', 'service'],
    e: ['e', 'experience'],
    t: ['t', 'thing']
  };

  let { data }: Props = $props();

  let loadedAllItems = $state<RegistryEntry[] | null>(null);
  const allItems = $derived(loadedAllItems ?? data.initialItems);
  let proxyFallbackImages = $state<Record<string, boolean>>({});
  const fullLoaded = $derived(loadedAllItems !== null || data.totalCount <= PAGE_SIZE);
  let page = $state(1);
  let failedImages = $state<Record<string, boolean>>({});
  let resultsTop = $state<HTMLElement | null>(null);

  async function ensureFullRegistry() {
    if (fullLoaded) return;
    try {
      const res = await fetch(asset('registry.json'));
      if (res.ok) {
        loadedAllItems = (await res.json()) as RegistryEntry[];
      }
    } catch {
      // keep initialItems if offline
    }
  }

  let urlSyncReady = false;

  onMount(() => {
    const qParam = new URLSearchParams(window.location.search).get('q');
    if (qParam !== null) {
      searchState.query = qParam;
    }
    urlSyncReady = true;
    if (!fullLoaded) {
      ensureFullRegistry();
    }
  });

  $effect(() => {
    const q = searchState.query;
    // Reset to page 1 and ensure full registry is loaded whenever query changes
    if (q) {
      page = 1;
      ensureFullRegistry();
    }
    if (urlSyncReady && typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (q.trim()) {
        url.searchParams.set('q', q);
      } else {
        url.searchParams.delete('q');
      }
      const next = `${url.pathname}${url.search}${url.hash}`;
      const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (next !== current) {
        window.history.replaceState(window.history.state, '', next);
      }
    }
  });

  function getCategoryLabel(slug: CategorySlug): string {
    return i18n.t(CATEGORY_KEY[slug] ?? 'quiz-cat-thing');
  }

  function escapeRegExp(s: string): string {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function splitHighlights(text: string, tokens: string[]): Array<{ text: string; hit: boolean }> {
    if (tokens.length === 0) return [{ text, hit: false }];

    const lower = text.toLowerCase();
    const mask = new Array<boolean>(text.length).fill(false);

    for (const token of tokens) {
      let idx = lower.indexOf(token);
      while (idx !== -1) {
        for (let i = idx; i < idx + token.length; i++) {
          mask[i] = true;
        }
        idx = lower.indexOf(token, idx + 1);
      }
    }

    const segments: Array<{ text: string; hit: boolean }> = [];
    let start = 0;
    let currentHit = mask[0];
    for (let i = 1; i <= text.length; i++) {
      if (i === text.length || mask[i] !== currentHit) {
        segments.push({ text: text.slice(start, i), hit: currentHit });
        start = i;
        currentHit = mask[i];
      }
    }
    return segments;
  }

  const queryTokens = $derived(
    searchState.query
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
  );

  function scoreEntry(item: RegistryEntry, rawQuery: string, tokens: string[]): ScoredEntry | null {
    const q = rawQuery.trim().toLowerCase();
    if (!q) {
      return { item, score: 0 };
    }

    const titleLower = item.title.toLowerCase();
    const vailLower = item.vail.toLowerCase();
    const vailSlots = vailLower.split(':');
    const slug = (item.category ?? 't') as CategorySlug;
    const localizedCat = getCategoryLabel(slug).toLowerCase();
    const categoryTerms = [...new Set([localizedCat, ...(CATEGORY_ALIASES[slug] ?? [slug])])];

    let totalScore = 0;

    if (titleLower === q) totalScore += 1000;
    else if (titleLower.startsWith(q)) totalScore += 400;

    for (const token of tokens) {
      let tokenScore = 0;

      // 1. Title match
      if (titleLower.includes(token)) {
        const wordRe = new RegExp(`\\b${escapeRegExp(token)}\\b`);
        let s = 50;
        if (titleLower === token) s = 200;
        else if (wordRe.test(titleLower)) s = 120;
        else if (titleLower.startsWith(token)) s = 80;
        // Favor tighter title matches (e.g. "Tetris" beats "Tetris Effect" for "tetris")
        s += Math.round((token.length / Math.max(1, titleLower.length)) * 100);
        tokenScore = Math.max(tokenScore, s);
      }

      // 2. VAIL tag match
      if (vailLower.includes(token)) {
        let s = 40;
        if (vailLower === token || vailSlots.includes(token)) s = 90;
        else if (vailSlots.some((slot) => slot.startsWith(token))) s = 65;
        tokenScore = Math.max(tokenScore, s);
      }

      // 3. Category match
      const catExact = categoryTerms.some((term) => term === token);
      const catPrefix = !catExact && categoryTerms.some((term) => term.startsWith(token));
      const catSub =
        !catExact &&
        !catPrefix &&
        token.length >= 2 &&
        categoryTerms.some((term) => term.includes(token));
      if (catExact || catPrefix || catSub) {
        const s = catExact ? 90 : catPrefix ? 60 : 35;
        tokenScore = Math.max(tokenScore, s);
      }

      if (tokenScore === 0) {
        return null;
      }

      totalScore += tokenScore;
    }

    return { item, score: totalScore };
  }

  const filtered = $derived.by<ScoredEntry[]>(() => {
    void i18n.locale;
    const q = searchState.query;
    const tokens = queryTokens;
    const results: ScoredEntry[] = [];
    for (const item of allItems) {
      const scored = scoreEntry(item, q, tokens);
      if (scored) results.push(scored);
    }
    if (q.trim()) {
      results.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
    }
    return results;
  });

  $effect(() => {
    searchState.resultCount = fullLoaded || !searchState.query.trim() ? filtered.length : null;
  });

  const totalPages = $derived(Math.max(1, Math.ceil(filtered.length / PAGE_SIZE)));
  const currentPage = $derived(Math.min(page, totalPages));
  const pagedItems = $derived(
    filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)
  );

  function getImageSrc(item: RegistryEntry): string | null {
    if (!item.image) return null;
    if (proxyFallbackImages[item.url]) return item.image;
    return `https://wsrv.nl/?url=${encodeURIComponent(item.image)}&w=640&output=webp`;
  }

  function handleImageError(url: string) {
    if (!proxyFallbackImages[url]) {
      proxyFallbackImages = { ...proxyFallbackImages, [url]: true };
      return;
    }
    failedImages = { ...failedImages, [url]: true };
  }

  async function goToPage(nextPage: number) {
    page = nextPage;
    await tick();
    resultsTop?.focus();
  }
</script>

<svelte:head>
  <title>{i18n.t('search-title')}</title>
  <meta
    name="description"
    content="Search games, software, websites, services, experiences, and things by title or VAIL accessibility tag."
  />
  <meta property="og:title" content={i18n.t('search-title')} />
  <meta
    property="og:description"
    content="Search games, software, websites, services, experiences, and things by title or VAIL accessibility tag."
  />
  <meta name="twitter:title" content={i18n.t('search-title')} />
  <meta
    name="twitter:description"
    content="Search games, software, websites, services, experiences, and things by title or VAIL accessibility tag."
  />
</svelte:head>

<section class="search-page" bind:this={resultsTop} tabindex="-1" aria-label={i18n.t('nav-search')}>
  <p class="sr-only" aria-live="polite">
    {#if filtered.length === 0}
      {i18n.t('search-status-empty')}
    {:else}
      {i18n.t('search-status', {
        shown: pagedItems.length,
        total: filtered.length,
        current: currentPage,
        totalPages
      })}
    {/if}
  </p>

  {#if pagedItems.length === 0}
    <div class="empty-state">
      <h2>{i18n.t('search-empty-title')}</h2>
      <p class="muted">{i18n.t('search-empty-body')}</p>
      <a
        class="btn"
        href={resolve('/[[lang=locale]]/submit', { lang: i18n.locale })}
      >
        <svg class="icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path fill="currentColor" d={mdiPlus} />
        </svg>
        <span>{i18n.t('search-empty-cta')}</span>
      </a>
    </div>
  {:else}
    <div class="results-grid">
      {#each pagedItems as { item }, idx (`${idx}:${item.url}:${item.title}`)}
        {@const categorySlug = (item.category ?? 't') as CategorySlug}
        {@const imageSrc = getImageSrc(item)}
        {@const hasImage = Boolean(imageSrc && !failedImages[item.url])}
        <article class="card entry-card">
          <a
            class="entry-link"
            href={resolve('/[category=category]/[slug]', {
              category: categorySlug,
              slug: item.slug
            })}
            aria-label={item.title}
          ></a>
          {#if hasImage}
            <div class="entry-media">
              <img
                class="entry-img"
                src={imageSrc}
                referrerpolicy="no-referrer"
                loading="lazy"
                decoding="async"
                alt=""
                onerror={() => handleImageError(item.url)}
              />
              <div class="entry-tag">
                <VailTag tag={item.vail} size="md" highlightTokens={queryTokens} />
              </div>
            </div>
            <div class="entry-body">
              <h2 class="entry-title">
                {#each splitHighlights(item.title, queryTokens) as seg}
                  {#if seg.hit}<mark class="title-mark">{seg.text}</mark>{:else}{seg.text}{/if}
                {/each}
              </h2>
            </div>
          {:else}
            <div class="entry-plain">
              <h2 class="entry-title">
                {#each splitHighlights(item.title, queryTokens) as seg}
                  {#if seg.hit}<mark class="title-mark">{seg.text}</mark>{:else}{seg.text}{/if}
                {/each}
              </h2>
              <div class="entry-tag-inline">
                <VailTag tag={item.vail} size="md" highlightTokens={queryTokens} />
              </div>
            </div>
          {/if}
        </article>
      {/each}
    </div>

    {#if totalPages > 1}
      <nav class="pagination" aria-label={i18n.t('search-pagination')}>
        <button
          class="btn"
          type="button"
          disabled={currentPage <= 1}
          onclick={() => goToPage(currentPage - 1)}
        >
          {i18n.t('search-prev')}
        </button>
        <span class="muted">{i18n.t('search-page-of', { current: currentPage, total: totalPages })}</span>
        <button
          class="btn"
          type="button"
          disabled={currentPage >= totalPages}
          onclick={() => goToPage(currentPage + 1)}
        >
          {i18n.t('search-next')}
        </button>
      </nav>
    {/if}
  {/if}
</section>

<style>
  .search-page {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .search-page:focus {
    outline: none;
  }

  .results-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 1rem;
  }

  .entry-card {
    position: relative;
    padding: 0;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    min-height: 209px;
  }

  .entry-card:hover {
    border-color: var(--border-strong);
  }

  .entry-card:has(.entry-link:focus-visible) {
    outline: 2px solid var(--focus-ring);
    outline-offset: 2px;
  }

  .entry-link {
    position: absolute;
    inset: 0;
    z-index: 1;
  }

  .entry-link:focus-visible {
    outline: none;
  }

  .entry-media {
    position: relative;
    width: 100%;
    height: 155px;
    background-color: var(--surface-2);
    border-bottom: 1px solid var(--border);
  }

  .entry-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .entry-tag {
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
    z-index: 2;
    text-decoration: none;
    border-radius: 4px;
  }

  .entry-body {
    padding: 0.85rem 1rem;
    min-width: 0;
  }

  .entry-plain {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.65rem;
    padding: 1rem;
    min-width: 0;
  }

  .entry-tag-inline {
    position: relative;
    z-index: 2;
    text-decoration: none;
    border-radius: 4px;
  }

  .entry-title {
    margin: 0;
    font-size: 1rem;
    max-width: 100%;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .title-mark {
    background-color: var(--mark-bg);
    color: inherit;
    border-radius: 2px;
    padding: 0 1px;
  }

  .pagination {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
  }

  .pagination .btn:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }

  .empty-state h2,
  .empty-state p {
    margin: 0;
  }
</style>

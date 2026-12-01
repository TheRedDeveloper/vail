<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { asset, resolve } from '$app/paths';
  import VailTag from '#lib/components/VailTag.svelte';
  import { i18n } from '#lib/i18n/index.svelte';
  import { searchState } from '#lib/searchState.svelte';
  import type { RegistryEntry } from './+page.server';

  interface Props {
    data: {
      initialItems: RegistryEntry[];
      totalCount: number;
    };
  }

  const PAGE_SIZE = 50;

  let { data }: Props = $props();

  let loadedAllItems = $state<RegistryEntry[] | null>(null);
  const allItems = $derived(loadedAllItems ?? data.initialItems);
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

  onMount(() => {
    if (!fullLoaded) {
      ensureFullRegistry();
    }
  });

  $effect(() => {
    // Reset to page 1 and ensure full registry is loaded whenever query changes
    if (searchState.query) {
      page = 1;
      ensureFullRegistry();
    }
  });

  const filtered = $derived.by(() => {
    const q = searchState.query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (item) => item.title.toLowerCase().includes(q) || item.vail.toLowerCase().includes(q)
    );
  });

  const totalPages = $derived(Math.max(1, Math.ceil(filtered.length / PAGE_SIZE)));
  const currentPage = $derived(Math.min(page, totalPages));
  const pagedItems = $derived(
    filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)
  );

  function handleImageError(url: string) {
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
    <div class="card empty-state">
      <h2>{i18n.t('search-empty-title')}</h2>
      <p class="muted">{i18n.t('search-empty-body')}</p>
      <a
        class="btn"
        href="https://github.com/TheRedDeveloper/vail/edit/main/registry.csv"
        target="_blank"
        rel="noopener noreferrer"
      >
        {i18n.t('search-empty-cta')}<span class="sr-only"> {i18n.t('opens-new-tab')}</span>
      </a>
    </div>
  {:else}
    <div class="results-grid">
      {#each pagedItems as item (item.url)}
        <article class="card entry-card">
          <a
            class="entry-link"
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${item.title} ${i18n.t('opens-new-tab')}`}
          ></a>
          <div class="entry-media">
            {#if item.image && !failedImages[item.url]}
              <img
                class="entry-img"
                src={item.image}
                referrerpolicy="no-referrer"
                loading="lazy"
                alt=""
                onerror={() => handleImageError(item.url)}
              />
            {/if}
            <a
              class="entry-tag"
              href={`${resolve('/g')}#${item.vail}`}
              title={i18n.t('search-inspect-tag')}
              aria-label={`${i18n.t('search-inspect-tag')}: ${item.vail}`}
            >
              <VailTag tag={item.vail} size="md" />
            </a>
          </div>
          <div class="entry-body">
            <h2 class="entry-title">{item.title}</h2>
          </div>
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

  .entry-title {
    margin: 0;
    font-size: 1rem;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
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

<script lang="ts">
  import { tick } from 'svelte';
  import { resolve } from '$app/paths';
  import VailTag from '#lib/components/VailTag.svelte';
  import { i18n } from '#lib/i18n/index.svelte';
  import type { RegistryEntry } from '#lib/registry';

  interface Props {
    items: RegistryEntry[];
    pageSize?: number;
  }

  let { items, pageSize = 48 }: Props = $props();
  let page = $state(1);
  let proxyFallbackImages = $state<Record<string, boolean>>({});
  let failedImages = $state<Record<string, boolean>>({});
  let gridTop = $state<HTMLElement | null>(null);

  const totalPages = $derived(Math.max(1, Math.ceil(items.length / pageSize)));
  const currentPage = $derived(Math.min(page, totalPages));
  const pagedItems = $derived(items.slice((currentPage - 1) * pageSize, currentPage * pageSize));

  $effect(() => {
    void items;
    page = 1;
  });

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
    gridTop?.focus();
  }
</script>

<div class="grid-wrap" bind:this={gridTop} tabindex="-1">
  <div class="results-grid">
    {#each pagedItems as item (`${item.category}:${item.slug}`)}
      {@const imageSrc = getImageSrc(item)}
      {@const hasImage = Boolean(imageSrc && !failedImages[item.url])}
      <article class="card entry-card">
        <a
          class="entry-link"
          href={resolve('/[category=category]/[slug]', { category: item.category, slug: item.slug })}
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
              <VailTag tag={item.vail} size="md" />
            </div>
          </div>
          <div class="entry-body">
            <h2 class="entry-title">{item.title}</h2>
          </div>
        {:else}
          <div class="entry-plain">
            <h2 class="entry-title">{item.title}</h2>
            <div class="entry-tag-inline">
              <VailTag tag={item.vail} size="md" />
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
</div>

<style>
  .grid-wrap {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .grid-wrap:focus {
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
    pointer-events: none;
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
    pointer-events: none;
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
</style>

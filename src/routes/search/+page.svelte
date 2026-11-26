<script lang="ts">
  import { onMount } from 'svelte';
  import { asset, resolve } from '$app/paths';
  import VailTag from '#lib/components/VailTag.svelte';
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
</script>

<svelte:head>
  <title>Search Registry - VAIL</title>
</svelte:head>

<section class="search-page">
  {#if pagedItems.length === 0}
    <div class="card empty-state">
      <h2>No matching entries found</h2>
      <p class="muted">
        Don't see what you're looking for? You can add a game, software, or thing to
        <code>registry.csv</code> by opening a pull request on GitHub.
      </p>
      <a
        class="btn"
        href="https://github.com/TheRedDeveloper/vail/edit/main/registry.csv"
        target="_blank"
        rel="noopener noreferrer"
      >
        Add via GitHub PR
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
            aria-label={item.title}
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
            <a class="entry-tag" href={`${resolve('/g')}#${item.vail}`} title="Inspect VAIL tag">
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
      <nav class="pagination" aria-label="Pagination">
        <button
          class="btn"
          type="button"
          disabled={currentPage <= 1}
          onclick={() => (page = currentPage - 1)}
        >
          Previous
        </button>
        <span class="muted">Page {currentPage} of {totalPages}</span>
        <button
          class="btn"
          type="button"
          disabled={currentPage >= totalPages}
          onclick={() => (page = currentPage + 1)}
        >
          Next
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
    border-color: #4b5563;
  }

  .entry-link {
    position: absolute;
    inset: 0;
    z-index: 1;
  }

  .entry-media {
    position: relative;
    width: 100%;
    height: 155px;
    background-color: #111318;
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

<script lang="ts">
  import '@fontsource-variable/geist';
  import '@fontsource-variable/geist-mono';
  import '../app.css';
  import { page } from '$app/state';
  import { asset, resolve } from '$app/paths';
  import { mdiFormSelect, mdiMagnify } from '@mdi/js';
  import { searchState } from '#lib/searchState.svelte';
  import type { Snippet } from 'svelte';

  interface Props {
    children: Snippet;
  }

  let { children }: Props = $props();

  const isSearchPage = $derived(page.route.id === '/search');
  const isQuizPage = $derived(page.route.id === '/quiz');
  let searchInput = $state<HTMLInputElement | null>(null);

  $effect(() => {
    if (isSearchPage && searchInput) {
      searchInput.focus();
    }
  });
</script>

<svelte:head>
  <title>VAIL - Vision · Audio · Input · Language</title>
</svelte:head>

<div class="shell">
  <header class="site-header">
    <nav class="nav" aria-label="Primary">
      <a class="brand" href={resolve('/')}>
        <img class="brand-logo" src={asset('logo.svg')} alt="VAIL" />
      </a>
      {#if isSearchPage}
        <div class="nav-search">
          <svg class="icon nav-search-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path fill="currentColor" d={mdiMagnify} />
          </svg>
          <input
            bind:this={searchInput}
            class="input nav-search-input"
            type="search"
            bind:value={searchState.query}
            placeholder="Search by title or VAIL tag (e.g. Celeste, L0, I!*)"
            aria-label="Search registry"
          />
        </div>
      {:else}
        <div class="nav-links">
          {#if !isQuizPage}
            <a class="nav-btn" href={resolve('/quiz')} aria-label="Create VAIL tag">
              <svg class="icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path fill="currentColor" d={mdiFormSelect} />
              </svg>
              <span>Create</span>
            </a>
          {/if}
          <a class="nav-btn" href={resolve('/search')} aria-label="Search registry">
            <svg class="icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path fill="currentColor" d={mdiMagnify} />
            </svg>
            <span>Search</span>
          </a>
        </div>
      {/if}
    </nav>
  </header>

  <main class="main">
    {@render children()}
  </main>

  <footer class="site-footer">
    <span>0BSD</span>
    <span>·</span>
    <a href="https://github.com/TheRedDeveloper/vail" target="_blank" rel="noopener noreferrer">
      GitHub
    </a>
  </footer>
</div>

<style>
  .shell {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .site-header {
    position: sticky;
    top: 0;
    z-index: 50;
    border-bottom: 1px solid var(--border);
    background-color: var(--surface);
  }

  .nav {
    max-width: 960px;
    margin: 0 auto;
    padding: 0.75rem 1.25rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }

  .brand {
    display: inline-flex;
    align-items: center;
    text-decoration: none;
    flex-shrink: 0;
  }

  .brand-logo {
    height: 26px;
    width: auto;
    display: block;
  }

  .brand:hover {
    text-decoration: none;
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .nav-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.42rem 0.85rem;
    background-color: #1f2430;
    border: 1px solid #374151;
    border-radius: 6px;
    color: var(--text);
    font-size: 0.9rem;
    font-weight: 500;
    text-decoration: none;
  }

  .nav-btn:hover {
    background-color: #282f3f;
    text-decoration: none;
  }

  .nav-search {
    position: relative;
    flex: 1;
    display: flex;
    align-items: center;
  }

  .nav-search-icon {
    position: absolute;
    left: 0.7rem;
    color: var(--muted);
    pointer-events: none;
  }

  .nav-search-input {
    width: 100%;
    padding: 0.42rem 0.75rem 0.42rem 2.2rem;
    font-size: 0.92rem;
  }

  .icon {
    display: block;
    flex-shrink: 0;
  }

  .main {
    flex: 1;
    width: 100%;
    max-width: 960px;
    margin: 0 auto;
    padding: 2rem 1.25rem 3rem;
  }

  .site-footer {
    border-top: 1px solid var(--border);
    padding: 1.25rem;
    text-align: center;
    font-size: 0.85rem;
    color: var(--muted);
    display: flex;
    justify-content: center;
    gap: 0.5rem;
  }
</style>

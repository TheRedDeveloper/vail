<script lang="ts">
  import { resolve } from '$app/paths';
  import RegistryGrid from '#lib/components/RegistryGrid.svelte';
  import { i18n } from '#lib/i18n/index.svelte';
  import { getTraitLabel } from '#lib/registry';
  import type { CategorySlug } from '#lib/vail';
  import type { PageData } from './$types';

  interface Props {
    data: PageData;
  }

  const CATEGORY_KEY: Record<CategorySlug, string> = {
    g: 'quiz-cat-game',
    s: 'quiz-cat-software',
    w: 'quiz-cat-website',
    v: 'quiz-cat-service',
    e: 'quiz-cat-experience',
    t: 'quiz-cat-thing'
  };

  let { data }: Props = $props();

  const traitLabel = $derived.by(() => {
    void i18n.locale;
    return getTraitLabel(data.trait);
  });
  const pageTitle = $derived(`${traitLabel} (${data.items.length}) - VAIL`);
  const pageDescription = $derived(`${traitLabel} (${data.items.length})`);
  const pageJsonLd = $derived({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: pageTitle,
    url: `https://vail.cc.cd/any/${data.trait}/`,
    description: pageDescription
  });

  function safeJsonLd(value: unknown): string {
    return JSON.stringify(value)
      .replace(/</g, '\\u003c')
      .replace(/>/g, '\\u003e')
      .replace(/&/g, '\\u0026')
      .replace(/\u2028/g, '\\u2028')
      .replace(/\u2029/g, '\\u2029');
  }
</script>

<svelte:head>
  <title>{pageTitle}</title>
  <meta name="description" content={pageDescription} />
  <meta property="og:title" content={pageTitle} />
  <meta name="twitter:title" content={pageTitle} />
  {@html `<script type="application/ld+json">${safeJsonLd(pageJsonLd)}<\/script>`}
</svelte:head>

<div class="page">
  <header class="trait-header">
    <h1>{traitLabel} ({data.items.length})</h1>
    {#if data.qualifyingCategories.length > 0}
      <div class="trait-cats">
        {#each data.qualifyingCategories as cat (cat.slug)}
          <a
            class="btn"
            href={resolve('/[category=category]/[slug]', {
              category: cat.slug,
              slug: data.trait
            })}
          >
            {i18n.t(CATEGORY_KEY[cat.slug])} ({cat.count})
          </a>
        {/each}
      </div>
    {/if}
  </header>

  <RegistryGrid items={data.items} />
</div>

<style>
  .trait-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem 1.25rem;
    margin-bottom: 1.5rem;
  }

  .trait-header h1 {
    margin: 0;
    font-size: 1.5rem;
  }

  .trait-cats {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
</style>

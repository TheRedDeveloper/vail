<script lang="ts">
  import { resolve } from '$app/paths';
  import { mdiOpenInNew, mdiPencil } from '@mdi/js';
  import RegistryGrid from '#lib/components/RegistryGrid.svelte';
  import TagExplainer from '#lib/components/TagExplainer.svelte';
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

  const SCHEMA_TYPE: Record<CategorySlug, string> = {
    g: 'VideoGame',
    s: 'SoftwareApplication',
    w: 'WebApplication',
    v: 'Service',
    e: 'CreativeWork',
    t: 'Thing'
  };

  let { data }: Props = $props();
  let useDirectImage = $state(false);
  let imageFailed = $state(false);

  const itemCategoryLabel = $derived(
    data.kind === 'item' ? i18n.t(CATEGORY_KEY[data.item.category] ?? 'quiz-cat-thing') : ''
  );
  const traitCategoryLabel = $derived(
    data.kind === 'trait' ? i18n.t(CATEGORY_KEY[data.category] ?? 'quiz-cat-thing') : ''
  );
  const traitLabel = $derived.by(() => {
    void i18n.locale;
    return data.kind === 'trait' ? getTraitLabel(data.trait) : '';
  });

  const itemImageSrc = $derived.by(() => {
    if (data.kind !== 'item' || !data.item.image) return null;
    if (useDirectImage) return data.item.image;
    return `https://wsrv.nl/?url=${encodeURIComponent(data.item.image)}&w=1200&output=webp`;
  });
  const hasItemImage = $derived(Boolean(itemImageSrc && !imageFailed));

  function handleImgError() {
    if (!useDirectImage) {
      useDirectImage = true;
      return;
    }
    imageFailed = true;
  }

  const pageTitle = $derived.by(() => {
    if (data.kind === 'item') {
      return `${data.item.title} (${data.item.vail}) - VAIL`;
    }
    return `${traitLabel}: ${traitCategoryLabel} - VAIL`;
  });

  const pageDescription = $derived.by(() => {
    if (data.kind === 'item') {
      const base = i18n.t('item-meta-desc', {
        title: data.item.title,
        vail: data.item.vail,
        category: itemCategoryLabel.toLowerCase()
      });
      return data.item.note ? `${base} ${data.item.note}` : base;
    }
    return `${traitLabel}: ${traitCategoryLabel} (${data.items.length})`;
  });

  function safeJsonLd(value: unknown): string {
    return JSON.stringify(value)
      .replace(/</g, '\\u003c')
      .replace(/>/g, '\\u003e')
      .replace(/&/g, '\\u0026')
      .replace(/\u2028/g, '\\u2028')
      .replace(/\u2029/g, '\\u2029');
  }

  const pageJsonLd = $derived.by(() => {
    if (data.kind === 'item') {
      const itemUrl = `https://vail.cc.cd/${data.item.category}/${data.item.slug}/`;
      return {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: pageTitle,
        url: itemUrl,
        description: pageDescription,
        about: {
          '@type': SCHEMA_TYPE[data.item.category] ?? 'Thing',
          name: data.item.title,
          url: data.item.url,
          ...(data.item.image ? { image: data.item.image } : {})
        }
      };
    }
    return {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: pageTitle,
      url: `https://vail.cc.cd/${data.category}/${data.trait}/`,
      description: pageDescription
    };
  });
</script>

<svelte:head>
  <title>{pageTitle}</title>
  <meta name="description" content={pageDescription} />
  <meta property="og:title" content={pageTitle} />
  <meta property="og:description" content={pageDescription} />
  <meta name="twitter:title" content={pageTitle} />
  <meta name="twitter:description" content={pageDescription} />
  {@html `<script type="application/ld+json">${safeJsonLd(pageJsonLd)}<\/script>`}
</svelte:head>

<div class="page">
  {#if data.kind === 'item'}
    <header class="item-hero" class:centered={hasItemImage}>
      {#if hasItemImage}
        <img
          class="item-media"
          src={itemImageSrc}
          alt={data.item.title}
          referrerpolicy="no-referrer"
          decoding="async"
          onerror={handleImgError}
        />
      {/if}
      <h1 class="item-title">
        <a
          class="item-title-link"
          href={data.item.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{data.item.title}</span>
          <svg class="icon title-ext-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path fill="currentColor" d={mdiOpenInNew} />
          </svg>
          <span class="sr-only"> {i18n.t('opens-new-tab')}</span>
        </a>
      </h1>
    </header>

    <TagExplainer
      tag={data.item.vail}
      categoryLabel={itemCategoryLabel}
      categorySlug={data.item.category}
      ready={true}
      center={hasItemImage}
    />

    {#if data.item.note}
      <p class="muted item-note">{data.item.note}</p>
    {/if}

    {#if data.itemTraits.length > 0}
      {@const _loc = i18n.locale}
      <section class="section">
        <h2>{i18n.t(`item-like-this-${data.item.category}`)}</h2>
        <div class="trait-pills">
          {#each data.itemTraits as trait (trait)}
            <a
              class="btn trait-pill"
              href={resolve('/[category=category]/[slug]', {
                category: data.item.category,
                slug: trait
              })}
            >
              {getTraitLabel(trait)}
            </a>
          {/each}
        </div>
      </section>
    {/if}

    <p class="muted edit-row">
      <a
        class="edit-link"
        href="https://github.com/TheRedDeveloper/vail/edit/main/registry.csv"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg class="icon" viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
          <path fill="currentColor" d={mdiPencil} />
        </svg>
        <span>{i18n.t('item-edit-entry')}</span><span class="sr-only"> {i18n.t('opens-new-tab')}</span>
      </a>
    </p>
  {:else}
    <header class="trait-header">
      <h1>{traitLabel}: {traitCategoryLabel} ({data.items.length})</h1>
      <a class="trait-any-link" href={resolve('/any/[trait]', { trait: data.trait })}>
        {i18n.t('trait-across-categories', { count: data.anyCount })}
      </a>
    </header>

    <RegistryGrid items={data.items} />
  {/if}
</div>

<style>
  .item-hero {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
    margin-bottom: 1.25rem;
    text-align: left;
  }

  .item-hero.centered {
    align-items: center;
    text-align: center;
  }

  .item-media {
    width: 100%;
    max-height: 22rem;
    object-fit: cover;
    border-radius: 0.5rem;
    display: block;
    background: var(--surface-2);
  }

  .item-title {
    margin: 0;
    font-size: 1.5rem;
  }

  .item-title-link {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    color: inherit;
    text-decoration: none;
  }

  .item-title-link:hover {
    text-decoration: underline;
    text-underline-offset: 0.18em;
  }

  .title-ext-icon {
    opacity: 0.65;
    flex-shrink: 0;
  }

  .item-note {
    margin: 1.25rem 0 0;
    font-size: 0.94rem;
    line-height: 1.55;
  }

  .trait-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
  }

  .trait-pill {
    font-size: 0.92rem;
  }

  .edit-row {
    margin-top: 2rem;
    font-size: 0.9rem;
  }

  .edit-link {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
  }

  .trait-header {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.5rem 1rem;
    margin-bottom: 1.5rem;
  }

  .trait-header h1 {
    margin: 0;
    font-size: 1.5rem;
  }

  .trait-any-link {
    font-size: 0.95rem;
  }
</style>

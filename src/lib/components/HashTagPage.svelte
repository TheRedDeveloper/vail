<script lang="ts">
  import { onMount } from 'svelte';
  import TagExplainer from '#lib/components/TagExplainer.svelte';
  import { i18n } from '#lib/i18n/index.svelte';
  import type { CategorySlug } from '#lib/vail';

  interface Props {
    categoryLabel: string;
    categorySlug: CategorySlug;
  }

  const CATEGORY_KEY: Record<CategorySlug, string> = {
    g: 'quiz-cat-game',
    s: 'quiz-cat-software',
    w: 'quiz-cat-website',
    v: 'quiz-cat-service',
    e: 'quiz-cat-experience',
    t: 'quiz-cat-thing'
  };

  let { categoryLabel, categorySlug }: Props = $props();
  let tag = $state('');
  let ready = $state(false);

  const localizedCategory = $derived(i18n.t(CATEGORY_KEY[categorySlug]));
  const pageTitle = $derived(
    tag ? `${tag} - VAIL (${localizedCategory})` : `VAIL (${localizedCategory})`
  );
  const pageDescription = $derived(
    `Inspect and understand a VAIL accessibility tag for ${categoryLabel.toLowerCase()}.`
  );

  function syncFromLocation() {
    const raw = window.location.hash.startsWith('#')
      ? window.location.hash.slice(1)
      : window.location.hash;
    const queryTag = new URLSearchParams(window.location.search).get('tag') ?? '';
    const source = raw || queryTag;
    try {
      tag = decodeURIComponent(source);
    } catch {
      tag = source;
    }
    ready = true;
  }

  onMount(() => {
    syncFromLocation();
  });
</script>

<svelte:window onhashchange={syncFromLocation} />

<svelte:head>
  <title>{pageTitle}</title>
  <meta name="description" content={pageDescription} />
  <meta property="og:title" content={pageTitle} />
  <meta property="og:description" content={pageDescription} />
  <meta name="twitter:title" content={pageTitle} />
  <meta name="twitter:description" content={pageDescription} />
</svelte:head>

<TagExplainer {tag} {categoryLabel} {categorySlug} {ready} />

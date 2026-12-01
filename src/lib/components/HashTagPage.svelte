<script lang="ts">
  import { onMount } from 'svelte';
  import TagExplainer from '#lib/components/TagExplainer.svelte';
  import type { CategorySlug } from '#lib/vail';

  interface Props {
    categoryLabel: string;
    categorySlug: CategorySlug;
  }

  let { categoryLabel, categorySlug }: Props = $props();
  let tag = $state('');
  let ready = $state(false);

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
  <title>{tag ? `${tag} - VAIL (${categoryLabel})` : `VAIL (${categoryLabel})`}</title>
</svelte:head>

<TagExplainer {tag} {categoryLabel} {categorySlug} {ready} />

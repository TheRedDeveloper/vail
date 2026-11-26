<script lang="ts">
  import { onMount } from 'svelte';
  import TagExplainer from '#lib/components/TagExplainer.svelte';
  import { parseOtherRouteInput } from '#lib/sanitize';

  let tag = $state('');
  let categoryLabel = $state('thing');
  let wasRejected = $state(false);
  let ready = $state(false);

  function syncFromLocation() {
    const parsed = parseOtherRouteInput(window.location.hash, window.location.search);
    tag = parsed.tag;
    categoryLabel = parsed.category.label;
    wasRejected = parsed.category.wasRejected;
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

<TagExplainer {tag} {categoryLabel} categorySlug="o" {wasRejected} {ready} />

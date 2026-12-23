<script lang="ts">
  import { page } from '$app/state';
  import HashTagPage from '#lib/components/HashTagPage.svelte';
  import type { CategorySlug } from '#lib/vail';

  const CATEGORY_LABELS: Record<CategorySlug, string> = {
    g: 'game',
    s: 'software',
    w: 'website',
    v: 'service',
    e: 'experience',
    t: 'thing'
  };

  const categorySlug = $derived((page.params.category ?? 't') as CategorySlug);
  const categoryLabel = $derived(CATEGORY_LABELS[categorySlug] ?? 'thing');
</script>

<HashTagPage {categoryLabel} {categorySlug} />

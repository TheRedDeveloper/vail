import { SUPPORTED_LOCALES } from '#lib/i18n/index.svelte';
import { CATEGORY_SLUGS, type CategorySlug } from '#lib/vail';

export function entries(): Array<{ lang?: (typeof SUPPORTED_LOCALES)[number]; category: CategorySlug }> {
  const out: Array<{ lang?: (typeof SUPPORTED_LOCALES)[number]; category: CategorySlug }> = [];
  for (const category of CATEGORY_SLUGS) {
    out.push({ category });
    for (const lang of SUPPORTED_LOCALES) {
      out.push({ lang, category });
    }
  }
  return out;
}

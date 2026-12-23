import { SUPPORTED_LOCALES } from '#lib/i18n/index.svelte';

export function coreLocaleEntries(): Array<{ lang?: string }> {
  return [{}, ...SUPPORTED_LOCALES.map((lang) => ({ lang }))];
}

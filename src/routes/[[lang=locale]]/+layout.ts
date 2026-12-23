import { i18n, isSupportedLocale } from '#lib/i18n/index.svelte';
import type { LayoutLoad } from './$types';

export const load: LayoutLoad = async ({ params }) => {
  const routeLocale = params.lang && isSupportedLocale(params.lang) ? params.lang : undefined;
  await i18n.loadLocale(routeLocale ?? 'en');
  return { routeLocale };
};

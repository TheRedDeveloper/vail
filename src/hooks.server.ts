import { isSupportedLocale } from '#lib/i18n/index.svelte';

export async function handle({
  event,
  resolve
}: {
  event: { params: Record<string, string | undefined> };
  resolve: (
    event: { params: Record<string, string | undefined> },
    opts?: { transformPageChunk?: (input: { html: string }) => string }
  ) => Promise<Response>;
}): Promise<Response> {
  const paramLang = event.params.lang;
  const lang = paramLang && isSupportedLocale(paramLang) ? paramLang : 'en';

  return resolve(event, {
    transformPageChunk: ({ html }) => html.replace('<html lang="en">', `<html lang="${lang}">`)
  });
}

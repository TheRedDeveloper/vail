import { defineParams } from '@sveltejs/kit/params';
import { isKnownLocaleCode, type Locale } from '#lib/i18n/locales';
import type { CategorySlug } from '#lib/vail';

const CATEGORIES = new Set<string>(['g', 's', 'w', 'v', 'e', 't']);

export const params = defineParams({
  locale: (param): Locale | undefined => (isKnownLocaleCode(param) ? param : undefined),
  category: (param): CategorySlug | undefined =>
    CATEGORIES.has(param) ? (param as CategorySlug) : undefined
});

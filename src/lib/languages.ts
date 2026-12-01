export interface LanguageOption {
  code: string;
  name: string;
}

// Standard ISO 639-1 two-letter language codes.
const ISO_639_1_CODES = [
  'aa', 'ab', 'ae', 'af', 'ak', 'am', 'an', 'ar', 'as', 'av', 'ay', 'az',
  'ba', 'be', 'bg', 'bh', 'bi', 'bm', 'bn', 'bo', 'br', 'bs',
  'ca', 'ce', 'ch', 'co', 'cr', 'cs', 'cu', 'cv', 'cy',
  'da', 'de', 'dv', 'dz',
  'ee', 'el', 'en', 'eo', 'es', 'et', 'eu',
  'fa', 'ff', 'fi', 'fj', 'fo', 'fr', 'fy',
  'ga', 'gd', 'gl', 'gn', 'gu', 'gv',
  'ha', 'he', 'hi', 'ho', 'hr', 'ht', 'hu', 'hy', 'hz',
  'ia', 'id', 'ie', 'ig', 'ii', 'ik', 'io', 'is', 'it', 'iu',
  'ja', 'jv',
  'ka', 'kg', 'ki', 'kj', 'kk', 'kl', 'km', 'kn', 'ko', 'kr', 'ks', 'ku', 'kv', 'kw', 'ky',
  'la', 'lb', 'lg', 'li', 'ln', 'lo', 'lt', 'lu', 'lv',
  'mg', 'mh', 'mi', 'mk', 'ml', 'mn', 'mr', 'ms', 'mt', 'my',
  'na', 'nb', 'nd', 'ne', 'ng', 'nl', 'nn', 'no', 'nr', 'nv', 'ny',
  'oc', 'oj', 'om', 'or', 'os',
  'pa', 'pi', 'pl', 'ps', 'pt',
  'qu',
  'rm', 'rn', 'ro', 'ru', 'rw',
  'sa', 'sc', 'sd', 'se', 'sg', 'si', 'sk', 'sl', 'sm', 'sn', 'so', 'sq', 'sr', 'ss', 'st', 'su', 'sv', 'sw',
  'ta', 'te', 'tg', 'th', 'ti', 'tk', 'tl', 'tn', 'to', 'tr', 'ts', 'tt', 'tw', 'ty',
  'ug', 'uk', 'ur', 'uz',
  've', 'vi', 'vo',
  'wa', 'wo',
  'xh',
  'yi', 'yo',
  'za', 'zh', 'zu'
] as const;

const COMMON_PRIORITY = new Set([
  'en', 'es', 'fr', 'de', 'ja', 'zh', 'pt', 'ru', 'ko', 'it', 'ar', 'hi', 'nl', 'pl', 'tr', 'sv', 'uk', 'vi', 'th', 'id'
]);

export function getLanguageOptions(locale = 'en'): LanguageOption[] {
  let displayNames: Intl.DisplayNames | null = null;
  try {
    if (typeof Intl !== 'undefined' && Intl.DisplayNames) {
      displayNames = new Intl.DisplayNames([locale], { type: 'language' });
    }
  } catch {
    displayNames = null;
  }

  return ISO_639_1_CODES.map((code) => {
    let name = code.toUpperCase();
    try {
      const resolved = displayNames?.of(code);
      if (resolved) name = resolved;
    } catch {
      // fallback to uppercase code
    }
    return { code, name };
  }).sort((a, b) => {
    const aCommon = COMMON_PRIORITY.has(a.code) ? 0 : 1;
    const bCommon = COMMON_PRIORITY.has(b.code) ? 0 : 1;
    if (aCommon !== bCommon) return aCommon - bCommon;
    return a.name.localeCompare(b.name, locale);
  });
}

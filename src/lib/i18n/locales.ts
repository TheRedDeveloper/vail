export const HUMAN_LOCALES = ['en', 'de', 'tp'] as const;

export const AI_LOCALES = [
  'es', 'zh', 'ja', 'fr', 'pt', 'ru', 'ko', 'it', 'ar', 'hi',
  'nl', 'pl', 'tr', 'vi', 'id', 'uk', 'sv', 'th', 'cs', 'ro',
  'el', 'hu', 'da', 'fi', 'no', 'he', 'bn', 'ms', 'tl', 'fa',
  'ur', 'ta', 'te', 'mr', 'pa', 'gu', 'kn', 'ml', 'sk', 'bg',
  'hr', 'sr', 'ca', 'lt', 'sl', 'lv', 'et', 'sw', 'af', 'kk',
  'uz', 'az', 'ka', 'hy', 'be', 'sq', 'mk', 'bs', 'is', 'ga',
  'cy', 'eu', 'gl', 'mt', 'lb', 'eo', 'my', 'km', 'lo', 'si',
  'ne', 'or', 'as', 'ps', 'ku', 'am', 'ha', 'yo', 'ig', 'zu',
  'xh', 'so', 'om', 'ti', 'rw', 'mg', 'sn', 'mn', 'ky', 'tg',
  'tk', 'ug', 'bo', 'jv', 'su', 'ht', 'qu', 'gn', 'ay', 'mi',
  'sm', 'to', 'fj', 'gd', 'br', 'fy', 'fo', 'yi', 'la', 'sa',
  'sd', 'ks', 'dv', 'dz', 'tt', 'ba', 'cv', 'ce', 'os', 'av',
  'kv', 'nb', 'nn', 'se', 'rm', 'oc', 'co', 'sc', 'an', 'wa',
  'gv', 'kw', 'ln', 'kg', 'lg', 'rn', 'sg', 'ny', 'tn', 'st',
  'ss', 'ts', 've', 'nd', 'nr', 'bm', 'ff', 'wo', 'ak', 'ee',
  'tw', 'ki', 'kr', 'hz', 'ng', 'kj', 'lu', 'ty', 'mh', 'ch',
  'na', 'bi', 'ho', 'iu', 'ik', 'cr', 'oj', 'nv', 'kl', 'ab',
  'aa', 'ia', 'ie', 'io', 'vo', 'ii', 'za', 'bh', 'pi', 'ae',
  'cu', 'yue', 'wuu', 'nan', 'hak', 'ceb', 'ilo', 'hil', 'war', 'bcl',
  'arz', 'ary', 'apc', 'acm', 'apd', 'arq', 'aeb', 'mai', 'bho', 'awa',
  'mag'
] as const;

export type Locale = (typeof HUMAN_LOCALES)[number] | (typeof AI_LOCALES)[number];

const ALL_LOCALE_SET = new Set<string>([...HUMAN_LOCALES, ...AI_LOCALES]);

export function isKnownLocaleCode(value: string | null | undefined): value is Locale {
  return typeof value === 'string' && ALL_LOCALE_SET.has(value);
}

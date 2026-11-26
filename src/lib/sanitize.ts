const BLOCKED_WORDS = [
  'fuck',
  'shit',
  'bitch',
  'asshole',
  'bastard',
  'cunt',
  'dick',
  'cock',
  'pussy',
  'whore',
  'slut',
  'fag',
  'faggot',
  'nigger',
  'nigga',
  'retard',
  'kike',
  'chink',
  'spic',
  'tranny',
  'porn',
  'hentai',
  'xxx',
  'nude',
  'nudes',
  'nsfw',
  'onlyfans',
  'viagra',
  'cialis',
  'casino',
  'crypto',
  'airdrop',
  'phishing',
  'malware',
  'ransomware',
  'trojan',
  'suicide',
  'rape',
  'pedophile',
  'pedo',
  'loli',
  'shota',
  'nazi',
  'hitler',
  'isis',
  'terrorist'
];

const MAX_CUSTOM_LABEL_LENGTH = 40;

export interface SanitizedLabel {
  label: string;
  wasRejected: boolean;
}

/**
 * Sanitizes a user-supplied product type from /o#<name>=<tag>.
 * Only allows plain words (letters, numbers, and spaces), blocking URLs,
 * emails, symbols, and blocked words.
 */
export function sanitizeCustomCategory(raw: string | null | undefined): SanitizedLabel {
  if (!raw) {
    return { label: 'thing', wasRejected: false };
  }

  let decoded: string;
  try {
    decoded = decodeURIComponent(raw.replace(/\+/g, ' '));
  } catch {
    return { label: 'thing', wasRejected: true };
  }

  const normalized = decoded.replace(/\s+/g, ' ').trim();
  if (!normalized || normalized.length > MAX_CUSTOM_LABEL_LENGTH) {
    return { label: 'thing', wasRejected: Boolean(normalized) };
  }

  // Only allow Unicode letters, digits, and single spaces between words.
  // Rejects punctuation, @ (emails), :// or . (URLs/domains), < > (HTML), etc.
  if (!/^[\p{L}\p{N}]+(?:\s+[\p{L}\p{N}]+)*$/u.test(normalized)) {
    return { label: 'thing', wasRejected: true };
  }

  const lower = normalized.toLowerCase();
  const words = lower.split(' ');
  const compact = words.join('');

  for (const blocked of BLOCKED_WORDS) {
    if (words.includes(blocked) || compact.includes(blocked)) {
      return { label: 'thing', wasRejected: true };
    }
  }

  return { label: normalized, wasRejected: false };
}

/**
 * Parses `/o#<category>=<tag>` (or fallback `?category=tag`).
 */
export function parseOtherRouteInput(hash: string, search: string): {
  category: SanitizedLabel;
  tag: string;
} {
  const rawFragment = hash.startsWith('#') ? hash.slice(1) : hash;
  const rawQuery = search.startsWith('?') ? search.slice(1) : search;
  const source = rawFragment || rawQuery;

  if (!source) {
    return { category: { label: 'thing', wasRejected: false }, tag: '' };
  }

  const eqIndex = source.indexOf('=');
  if (eqIndex === -1) {
    let tag = source;
    try {
      tag = decodeURIComponent(source);
    } catch {
      // keep raw
    }
    return { category: { label: 'thing', wasRejected: false }, tag };
  }

  const rawCategory = source.slice(0, eqIndex);
  let rawTag = source.slice(eqIndex + 1);
  try {
    rawTag = decodeURIComponent(rawTag);
  } catch {
    // keep raw
  }

  return {
    category: sanitizeCustomCategory(rawCategory),
    tag: rawTag
  };
}

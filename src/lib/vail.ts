import { i18n } from '#lib/i18n/index.svelte';

export type Tier = '0' | '1' | '-' | '' | '!';
export type CategorySlug = 'g' | 's' | 'w' | 'v' | 'e' | 't';
export const CATEGORY_SLUGS: readonly CategorySlug[] = ['g', 's', 'w', 'v', 'e', 't'];

export interface PillarMeta {
  code: 'V' | 'A' | 'I' | 'L';
  name: string;
}

export interface ParsedPillar {
  raw: string;
  code: 'V' | 'A' | 'I' | 'L';
  tier: Tier;
  assisted: boolean;
  valid: boolean;
  /** For Input: OR-separated groups, where each group is an array of AND-ed device codes */
  inputGroups?: string[][];
  /** For Language: explicit ISO 639-1 codes (1-3) */
  langCodes?: string[];
  /** For Language: count when 4+ languages, e.g. L(12) */
  langCount?: number;
}

export interface ParsedVailTag {
  raw: string;
  valid: boolean;
  pillars: ParsedPillar[];
  error?: string;
}

export const TIER_INFO: Record<
  Tier,
  { label: string; colorClass: string; colorName: string }
> = {
  '0': { label: 'Unnecessary', colorClass: 'tier-0', colorName: 'green' },
  '1': { label: 'Optional', colorClass: 'tier-1', colorName: 'lime' },
  '-': { label: 'Low', colorClass: 'tier-low', colorName: 'yellow' },
  '': { label: 'Standard', colorClass: 'tier-std', colorName: 'orange' },
  '!': { label: 'Heavy', colorClass: 'tier-heavy', colorName: 'red' }
};

export const INPUT_DEVICES: Record<string, { name: string; detail: string }> = {
  m: { name: 'Mouse', detail: 'standard click and scroll' },
  k: { name: 'Keyboard', detail: 'keyboard input' },
  t: { name: 'Touch', detail: 'standard tap and drag' },
  p: { name: 'Pen', detail: 'stylus or drawing tablet' },
  g: { name: 'Gamepad', detail: 'console or PC controller' },
  w: { name: 'Steering wheel', detail: 'wheel controller' },
  n: { name: 'Motion', detail: 'gyroscope or tilt input' },
  b: { name: 'Body', detail: 'full-body movement' },
  c: { name: 'Camera', detail: 'webcam, AR, or gaze tracking' },
  v: { name: 'Voice', detail: 'voice or microphone input' },
  s: { name: 'Adaptive switch', detail: 'single-button or switch play' },
  o: { name: 'Other input', detail: 'other specialized input method' }
};

export const TIER_DESCRIPTIONS: Record<'V' | 'A' | 'I' | 'L', Record<Tier, string>> = {
  V: {
    '0': 'No visuals needed for the full experience, or no visuals available. Blind users can experience and discuss everything.',
    '1': 'Visuals exist, but the experience is fully usable without sight.',
    '-': 'Basic sight only: large shapes, high contrast, minimal UI.',
    '': 'Standard vision: typical UI, text, and visual cues.',
    '!': 'High visual demand: tiny UI, color-only cues, or visual clutter.'
  },
  A: {
    '0': 'No audio needed for the full experience, or no audio available. Deaf users can experience and discuss everything.',
    '1': 'Audio exists, but the experience is fully usable without sound.',
    '-': 'Minimal audio awareness needed.',
    '': 'Standard hearing: typical dialogue and sound cues.',
    '!': 'Audio-mandatory: rhythm timing or directional sound-hunting.'
  },
  I: {
    '0': 'Input is always required.',
    '1': 'Input is always required.',
    '-': 'Relaxed, simple actions with low cognitive load.',
    '': 'Standard pacing: typical real-time interaction.',
    '!': 'High demand: strict reflexes, tight timers, or heavy cognitive/motor load.'
  },
  L: {
    '0': 'Language-free: no words anywhere.',
    '1': 'Words exist, but it is usable via icons and visuals.',
    '-': 'Basic words: short UI labels and simple prompts.',
    '': 'Standard reading: normal dialogue and menus.',
    '!': 'Heavy language: dense prose, wordplay, or fast reading.'
  }
};

export const ASSISTED_DESCRIPTIONS: Record<'V' | 'A' | 'I' | 'L', string> = {
  V: 'Includes visual accommodations like colorblind modes or scalable UI.',
  A: 'Includes audio accommodations like captions or separate volume sliders.',
  I: 'Includes input accommodations like remappable controls or assist modes.',
  L: 'Includes language accommodations like dyslexia-friendly fonts or plain-language modes.'
};

let cachedDisplayLocale: string | null = null;
let displayNames: Intl.DisplayNames | null = null;
function getLanguageName(code: string): string {
  const normalized = code.toLowerCase();
  const overrideKey = `lang-${normalized}`;
  if (i18n.has(overrideKey)) {
    return i18n.t(overrideKey);
  }
  try {
    const locale = i18n.locale;
    if ((!displayNames || cachedDisplayLocale !== locale) && typeof Intl !== 'undefined' && Intl.DisplayNames) {
      displayNames = new Intl.DisplayNames([locale], { type: 'language' });
      cachedDisplayLocale = locale;
    }
    return displayNames?.of(normalized) ?? code.toUpperCase();
  } catch {
    return code.toUpperCase();
  }
}

function parseTier(char: string | undefined): Tier | null {
  if (char === undefined) return '';
  if (char === '0' || char === '1' || char === '-' || char === '!') return char;
  return null;
}

export function parseVailTag(input: string): ParsedVailTag {
  const trimmed = input.trim();
  if (!trimmed) {
    return { raw: input, valid: false, pillars: [], error: i18n.t('error-empty-tag') };
  }

  const parts = trimmed.split(':');
  if (parts.length !== 4) {
    return {
      raw: trimmed,
      valid: false,
      pillars: [],
      error: i18n.t('error-slot-count', { count: parts.length })
    };
  }

  const expectedCodes: Array<'V' | 'A' | 'I' | 'L'> = ['V', 'A', 'I', 'L'];
  const pillars: ParsedPillar[] = [];
  let allValid = true;

  for (let i = 0; i < 4; i++) {
    const rawPart = parts[i];
    const code = expectedCodes[i];

    if (!rawPart || rawPart[0].toUpperCase() !== code) {
      allValid = false;
      pillars.push({
        raw: rawPart,
        code,
        tier: '',
        assisted: false,
        valid: false
      });
      continue;
    }

    let rest = rawPart.slice(1);
    let tier: Tier = '';
    let inputTierInvalid = false;
    if (rest.length > 0 && ['0', '1', '-', '!'].includes(rest[0])) {
      tier = parseTier(rest[0]) ?? '';
      if (code === 'I' && (tier === '0' || tier === '1')) {
        inputTierInvalid = true;
      }
      rest = rest.slice(1);
    }

    let assisted = false;
    if (rest.startsWith('*')) {
      assisted = true;
      rest = rest.slice(1);
    }

    if (code === 'V' || code === 'A') {
      const valid = rest.length === 0;
      if (!valid) allValid = false;
      pillars.push({ raw: rawPart, code, tier, assisted, valid });
    } else if (code === 'I') {
      let valid = !inputTierInvalid;
      let inputGroups: string[][] | undefined;
      if (rest.length > 0) {
        const groups = rest.split('/');
        inputGroups = [];
        for (const group of groups) {
          if (!group) {
            valid = false;
            continue;
          }
          const chars = [...group];
          for (const ch of chars) {
            if (!INPUT_DEVICES[ch]) valid = false;
          }
          inputGroups.push(chars);
        }
      }
      if (!valid) allValid = false;
      pillars.push({ raw: rawPart, code, tier, assisted, valid, inputGroups });
    } else {
      // L
      let valid = true;
      let langCodes: string[] | undefined;
      let langCount: number | undefined;
      if (rest.length > 0) {
        const countMatch = rest.match(/^\((\d+)\)$/);
        if (countMatch) {
          langCount = Number(countMatch[1]);
          if (!Number.isFinite(langCount) || langCount < 1) valid = false;
        } else if (/^[a-z]{2}(?:\/[a-z]{2})*$/i.test(rest)) {
          langCodes = rest.toLowerCase().split('/');
        } else {
          valid = false;
        }
      }
      if (!valid) allValid = false;
      pillars.push({ raw: rawPart, code, tier, assisted, valid, langCodes, langCount });
    }
  }

  const hasInvalidInputTier = pillars.some(
    (p) => p.code === 'I' && !p.valid && (p.tier === '0' || p.tier === '1')
  );

  return {
    raw: trimmed,
    valid: allValid,
    pillars,
    error: allValid
      ? undefined
      : hasInvalidInputTier
        ? i18n.t('error-invalid-input-tier')
        : i18n.t('error-invalid-syntax')
  };
}

const DEVICE_KEY_MAP: Record<string, string> = {
  m: 'device-m',
  k: 'device-k',
  t: 'device-t',
  p: 'device-p',
  g: 'device-g',
  w: 'device-w-full',
  n: 'device-n',
  b: 'device-b',
  c: 'device-c',
  v: 'device-v',
  s: 'device-s-full',
  o: 'device-o-full'
};

export function getDeviceName(code: string): string {
  const key = DEVICE_KEY_MAP[code];
  return key ? i18n.t(key) : (INPUT_DEVICES[code]?.name ?? code);
}

export function formatInputGroups(groups: string[][]): string {
  return groups
    .map((group) => group.map((code) => getDeviceName(code)).join(' + '))
    .join(` ${i18n.t('extra-or')} `);
}

export function formatLanguageSummary(pillar: ParsedPillar): string | null {
  if (pillar.tier === '0') return i18n.t('extra-no-lang');
  if (pillar.langCount !== undefined) {
    return i18n.t('extra-lang-count', { count: pillar.langCount });
  }
  if (pillar.langCodes && pillar.langCodes.length > 0) {
    const names = pillar.langCodes.map((c) => `${getLanguageName(c)} (${c})`);
    return i18n.t('extra-lang-list', { count: names.length, list: names.join(', ') });
  }
  return null;
}

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function randomVailTag(): string {
  const allTiers = ['0', '1', '-', '', '!'];
  const inputTiers = ['-', '', '!'];
  const devices = Object.keys(INPUT_DEVICES);
  const langs = ['en', 'de', 'es', 'ja', 'fr', 'pt'];
  const star = () => (Math.random() < 0.35 ? '*' : '');

  const v = `V${pick(allTiers)}${star()}`;
  const a = `A${pick(allTiers)}${star()}`;

  const groupCount = Math.random() < 0.5 ? 1 : 2;
  const groups: string[] = [];
  for (let i = 0; i < groupCount; i++) {
    const first = pick(devices);
    const second = Math.random() < 0.25 ? pick(devices.filter((d) => d !== first)) : '';
    const group = `${first}${second}`;
    if (!groups.includes(group)) groups.push(group);
  }
  const iSlot = `I${pick(inputTiers)}${star()}${groups.join('/')}`;

  const lTier = pick(allTiers);
  let lSuffix = '';
  if (lTier !== '0') {
    if (Math.random() < 0.3) {
      lSuffix = `(${4 + Math.floor(Math.random() * 17)})`;
    } else {
      const count = 1 + Math.floor(Math.random() * 3);
      const chosen: string[] = [];
      while (chosen.length < count) {
        const code = pick(langs);
        if (!chosen.includes(code)) chosen.push(code);
      }
      lSuffix = chosen.join('/');
    }
  }
  const l = `L${lTier}${star()}${lSuffix}`;

  return `${v}:${a}:${iSlot}:${l}`;
}

const TIER_KEY_SUFFIX: Record<Tier, string> = {
  '0': '0',
  '1': '1',
  '-': 'low',
  '': 'std',
  '!': 'heavy'
};

export function getTierLabel(tier: Tier): string {
  return i18n.t(`tier-${TIER_KEY_SUFFIX[tier]}-label`);
}

export function getLocalizedCategory(categoryLabel: string): string {
  if (categoryLabel === 'game') return i18n.t('cat-g');
  if (categoryLabel === 'software') return i18n.t('cat-s');
  if (categoryLabel === 'website') return i18n.t('cat-w');
  if (categoryLabel === 'service') return i18n.t('cat-v');
  if (categoryLabel === 'experience') return i18n.t('cat-e');
  if (categoryLabel === 'thing') return i18n.t('cat-t');
  return categoryLabel;
}

export function formatSubject(
  categoryLabel: string,
  categorySlug: CategorySlug = 't',
  position: 'start' | 'mid' = 'start'
): string {
  const key = position === 'mid' && i18n.has('subject-mid') ? 'subject-mid' : 'subject';
  return i18n.t(key, {
    category: getLocalizedCategory(categoryLabel),
    categoryType: categorySlug
  });
}

export function describePillar(
  pillar: ParsedPillar,
  categoryLabel: string,
  categorySlug: CategorySlug = 't'
): {
  title: string;
  tierLabel: string;
  demandText: string;
  assistedText: string | null;
  extraText: string | null;
} {
  const titleKeys: Record<'V' | 'A' | 'I' | 'L', string> = {
    V: 'pillar-vision',
    A: 'pillar-audio',
    I: 'pillar-input',
    L: 'pillar-language'
  };

  const localizedCategory = getLocalizedCategory(categoryLabel);
  const subject = formatSubject(categoryLabel, categorySlug, 'start');
  const tierSuffix = TIER_KEY_SUFFIX[pillar.tier];
  const codeLower = pillar.code.toLowerCase();

  let extraText: string | null = null;
  if (pillar.code === 'I' && pillar.inputGroups && pillar.inputGroups.length > 0) {
    extraText = i18n.t('extra-accepted-input', { methods: formatInputGroups(pillar.inputGroups) });
  } else if (pillar.code === 'L') {
    extraText = formatLanguageSummary(pillar);
  }

  return {
    title: i18n.t(titleKeys[pillar.code]),
    tierLabel: getTierLabel(pillar.tier),
    demandText:
      pillar.code === 'I' && (pillar.tier === '0' || pillar.tier === '1')
        ? i18n.t('error-invalid-input-tier')
        : i18n.t(`desc-${codeLower}-${tierSuffix}`, {
            subject,
            category: localizedCategory,
            categoryType: categorySlug
          }),
    assistedText: pillar.assisted ? i18n.t(`assisted-${codeLower}`) : null,
    extraText
  };
}

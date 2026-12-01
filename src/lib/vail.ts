export type Tier = '0' | '1' | '-' | '' | '!';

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

let displayNames: Intl.DisplayNames | null = null;
function getLanguageName(code: string): string {
  try {
    if (!displayNames && typeof Intl !== 'undefined' && Intl.DisplayNames) {
      displayNames = new Intl.DisplayNames(['en'], { type: 'language' });
    }
    return displayNames?.of(code.toLowerCase()) ?? code.toUpperCase();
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
    return { raw: input, valid: false, pillars: [], error: 'Empty VAIL tag.' };
  }

  const parts = trimmed.split(':');
  if (parts.length !== 4) {
    return {
      raw: trimmed,
      valid: false,
      pillars: [],
      error: `Expected 4 colon-separated slots (V:A:I:L), found ${parts.length}.`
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
        ? 'Input (I) cannot use tier 0 or 1; input is always required.'
        : 'One or more slots do not match the VAIL syntax.'
  };
}

export function formatInputGroups(groups: string[][]): string {
  return groups
    .map((group) =>
      group
        .map((code) => INPUT_DEVICES[code]?.name ?? code)
        .join(' + ')
    )
    .join(' or ');
}

export function formatLanguageSummary(pillar: ParsedPillar): string | null {
  if (pillar.tier === '0') return 'No written or spoken language.';
  if (pillar.langCount !== undefined) {
    return `Supports ${pillar.langCount} languages.`;
  }
  if (pillar.langCodes && pillar.langCodes.length > 0) {
    const names = pillar.langCodes.map((c) => `${getLanguageName(c)} (${c})`);
    return `Supported language${names.length > 1 ? 's' : ''}: ${names.join(', ')}.`;
  }
  return null;
}

export const OTHER_EXAMPLES = [
  'board game',
  'web app',
  'vr experience',
  'ebook',
  'podcast',
  'synthesizer',
  'kiosk',
  'arcade cabinet',
  'interactive fiction',
  'tabletop rpg'
];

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

export function describePillar(pillar: ParsedPillar, categoryLabel: string): {
  title: string;
  tierLabel: string;
  demandText: string;
  assistedText: string | null;
  extraText: string | null;
} {
  const names: Record<'V' | 'A' | 'I' | 'L', string> = {
    V: 'Vision',
    A: 'Audio',
    I: 'Input',
    L: 'Language'
  };

  const c = categoryLabel;
  const tierInfo = TIER_INFO[pillar.tier];

  const sentences: Record<'V' | 'A' | 'I' | 'L', Record<Tier, string>> = {
    V: {
      '0': `This ${c} needs no vision at all. Blind users can experience and discuss everything in it.`,
      '1': `This ${c} has visuals that add atmosphere or feel, but it is fully usable without sight.`,
      '-': `This ${c} only needs basic sight, using large shapes, high contrast, and minimal UI.`,
      '': `This ${c} expects standard vision for typical UI, text, and visual cues.`,
      '!': `This ${c} has high visual demand, such as tiny UI, color-only cues, or visual clutter.`
    },
    A: {
      '0': `This ${c} needs no audio at all. Deaf users can experience and discuss everything in it.`,
      '1': `This ${c} has audio that adds atmosphere or feel, but it is fully usable without sound.`,
      '-': `This ${c} only needs minimal audio awareness.`,
      '': `This ${c} expects standard hearing for typical dialogue and sound cues.`,
      '!': `This ${c} requires audio, such as rhythm timing or directional sound cues.`
    },
    I: {
      '0': `Input is always required to use this ${c}.`,
      '1': `Input is always required to use this ${c}.`,
      '-': `This ${c} uses relaxed, simple actions with low cognitive load.`,
      '': `This ${c} uses standard pacing and typical real-time interaction.`,
      '!': `This ${c} demands strict reflexes, tight timers, or heavy cognitive and motor load.`
    },
    L: {
      '0': `This ${c} is completely language-free with no words anywhere.`,
      '1': `This ${c} includes words, but it is usable through icons and visuals alone.`,
      '-': `This ${c} only uses basic words, short UI labels, and simple prompts.`,
      '': `This ${c} expects standard reading for normal dialogue and menus.`,
      '!': `This ${c} has heavy language demand, such as dense prose, wordplay, or fast reading.`
    }
  };

  let extraText: string | null = null;
  if (pillar.code === 'I' && pillar.inputGroups && pillar.inputGroups.length > 0) {
    extraText = `Accepted input: ${formatInputGroups(pillar.inputGroups)}.`;
  } else if (pillar.code === 'L') {
    extraText = formatLanguageSummary(pillar);
  }

  return {
    title: names[pillar.code],
    tierLabel: tierInfo.label,
    demandText: sentences[pillar.code][pillar.tier],
    assistedText: pillar.assisted ? ASSISTED_DESCRIPTIONS[pillar.code] : null,
    extraText
  };
}

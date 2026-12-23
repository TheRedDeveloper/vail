export const MIN_TRAIT_ITEMS = 10;
export const CATEGORY_SLUGS = ['g', 's', 'w', 'v', 'e', 't'] as const;

export const DEVICE_SLUGS: Record<string, string> = {
  m: 'mouse',
  k: 'keyboard',
  t: 'touch',
  p: 'pen',
  g: 'gamepad',
  w: 'wheel',
  n: 'motion',
  b: 'body',
  c: 'camera',
  v: 'voice',
  s: 'switch',
  o: 'other'
};

const DEVICE_ORDER = Object.keys(DEVICE_SLUGS);
const SLUG_TO_DEVICE = new Map(Object.entries(DEVICE_SLUGS).map(([code, name]) => [name, code]));

const PILLAR_NAMES: Record<string, string> = {
  V: 'vision',
  A: 'audio',
  I: 'input',
  L: 'language'
};

const TIER_NAMES: Record<string, string> = {
  '0': 'no',
  '1': 'optional',
  '-': 'low',
  '!': 'heavy'
};

/** Static pillar/tier/assisted traits (derived compactly, no boilerplate). */
export const STATIC_TRAIT_SLUGS = new Set<string>();
for (const [code, name] of Object.entries(PILLAR_NAMES)) {
  STATIC_TRAIT_SLUGS.add(`assisted-${name}`);
  for (const [tier, prefix] of Object.entries(TIER_NAMES)) {
    if (code === 'I' && (tier === '0' || tier === '1')) continue;
    STATIC_TRAIT_SLUGS.add(`${prefix}-${name}`);
  }
}

export type ParsedTraitSlug =
  | { kind: 'pillar'; labelKey: string }
  | { kind: 'device'; devices: string[] };

/**
 * Parse a trait slug back into structured info for display/translation.
 */
export function parseTraitSlug(slug: string): ParsedTraitSlug | null {
  if (STATIC_TRAIT_SLUGS.has(slug)) {
    return { kind: 'pillar', labelKey: `trait-${slug}` };
  }
  const parts = slug.split('-');
  if (parts.length > 0 && parts.every((p) => SLUG_TO_DEVICE.has(p))) {
    const devices = parts.map((p) => SLUG_TO_DEVICE.get(p) as string);
    return { kind: 'device', devices };
  }
  return null;
}

/**
 * Extract all trait slugs from a VAIL tag.
 * Input OR-groups stay grouped (e.g. `mk/g` -> `mouse-keyboard`, `gamepad`).
 */
export function getItemTraits(vail: string): string[] {
  if (!vail || typeof vail !== 'string') return [];
  const parts = vail.trim().split(':');
  if (parts.length !== 4) return [];

  const codes = ['V', 'A', 'I', 'L'];
  const traits = new Set<string>();

  for (let i = 0; i < 4; i++) {
    const raw = parts[i] ?? '';
    const code = codes[i];
    if (!raw || raw[0].toUpperCase() !== code) continue;

    let rest = raw.slice(1);
    const pillarName = PILLAR_NAMES[code];

    if (rest.length > 0 && rest[0] in TIER_NAMES) {
      const tier = rest[0];
      if (!(code === 'I' && (tier === '0' || tier === '1'))) {
        traits.add(`${TIER_NAMES[tier]}-${pillarName}`);
      }
      rest = rest.slice(1);
    }

    if (rest.startsWith('*')) {
      traits.add(`assisted-${pillarName}`);
      rest = rest.slice(1);
    }

    if (code === 'I' && rest.length > 0) {
      for (const group of rest.split('/')) {
        if (!group) continue;
        const uniqueSorted = [...new Set([...group])]
          .filter((ch) => ch in DEVICE_SLUGS)
          .sort((a, b) => DEVICE_ORDER.indexOf(a) - DEVICE_ORDER.indexOf(b));
        if (uniqueSorted.length > 0) {
          traits.add(uniqueSorted.map((ch) => DEVICE_SLUGS[ch]).join('-'));
        }
      }
    }
  }

  return [...traits];
}

export function slugifyTitle(title: string): string {
  return (
    String(title ?? '')
      .normalize('NFKD')
      .replace(/\p{Diacritic}/gu, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'item'
  );
}

/**
 * Compute qualifying traits (>= MIN_TRAIT_ITEMS) per category and across all categories.
 */
export function computeQualifyingTraits(entries: Array<{ vail: string; category: string }>) {
  const anyCounts = new Map<string, number>();
  const catCounts = new Map<string, Map<string, number>>(
    CATEGORY_SLUGS.map((cat) => [cat, new Map<string, number>()])
  );

  for (const entry of entries) {
    const catMap = catCounts.get(entry.category);
    for (const slug of getItemTraits(entry.vail)) {
      anyCounts.set(slug, (anyCounts.get(slug) ?? 0) + 1);
      if (catMap) catMap.set(slug, (catMap.get(slug) ?? 0) + 1);
    }
  }

  const anyTraits = new Set(
    [...anyCounts.entries()].filter(([, c]) => c >= MIN_TRAIT_ITEMS).map(([s]) => s)
  );
  const categoryTraits = new Map(
    [...catCounts.entries()].map(([cat, map]) => [
      cat,
      new Set([...map.entries()].filter(([, c]) => c >= MIN_TRAIT_ITEMS).map(([s]) => s))
    ])
  );

  return { anyCounts, catCounts, anyTraits, categoryTraits };
}

/**
 * Assign deterministic per-category unique slugs, reserving all qualifying/static trait slugs.
 */
export function assignUniqueSlugs<T extends { title: string; category: string; vail: string }>(
  entries: T[]
): Array<T & { slug: string }> {
  const { anyTraits } = computeQualifyingTraits(entries);
  const reserved = new Set([...STATIC_TRAIT_SLUGS, ...anyTraits]);
  const usedByCategory = new Map<string, Set<string>>(
    CATEGORY_SLUGS.map((cat) => [cat, new Set(reserved)])
  );

  return entries.map((entry) => {
    const cat = usedByCategory.has(entry.category) ? entry.category : 't';
    const used = usedByCategory.get(cat) as Set<string>;
    const base = slugifyTitle(entry.title);
    let candidate = base;
    let counter = 2;
    while (used.has(candidate)) {
      candidate = `${base}-${counter++}`;
    }
    used.add(candidate);
    return { ...entry, slug: candidate };
  });
}

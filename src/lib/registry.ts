import { i18n } from '#lib/i18n/index.svelte';
import { getDeviceName, type CategorySlug } from '#lib/vail';
import {
  CATEGORY_SLUGS,
  MIN_TRAIT_ITEMS,
  assignUniqueSlugs,
  computeQualifyingTraits,
  getItemTraits,
  parseTraitSlug,
  slugifyTitle
} from './registry-meta';

export interface RegistryEntry {
  title: string;
  slug: string;
  vail: string;
  category: CategorySlug;
  url: string;
  image: string | null;
  note?: string;
}

/**
 * Format a trait slug into a localized label using existing `device-*` keys
 * for input device groups (e.g. `mouse-keyboard` -> "Mouse + Keyboard")
 * and `trait-*` keys for pillar tiers/assisted flags.
 */
export function getTraitLabel(slug: string): string {
  const info = parseTraitSlug(slug);
  if (!info) return slug;
  if (info.kind === 'device') {
    return info.devices.map((code) => getDeviceName(code)).join(' + ');
  }
  return i18n.t(info.labelKey);
}

export {
  CATEGORY_SLUGS,
  MIN_TRAIT_ITEMS,
  assignUniqueSlugs,
  computeQualifyingTraits,
  getItemTraits,
  parseTraitSlug,
  slugifyTitle
};

import fs from 'node:fs/promises';
import path from 'node:path';
import { error } from '@sveltejs/kit';
import {
  CATEGORY_SLUGS,
  computeQualifyingTraits,
  getItemTraits,
  parseTraitSlug,
  type RegistryEntry
} from '#lib/registry';
import type { CategorySlug } from '#lib/vail';
import type { EntryGenerator, PageServerLoad } from './$types';

async function readRegistry(): Promise<RegistryEntry[]> {
  const registryPath = path.resolve('static/registry.json');
  const raw = await fs.readFile(registryPath, 'utf8');
  return JSON.parse(raw) as RegistryEntry[];
}

export const entries: EntryGenerator = async () => {
  const all = await readRegistry();
  const { anyTraits } = computeQualifyingTraits(all);
  return [...anyTraits].map((trait) => ({ trait }));
};

export const load: PageServerLoad = async ({ params }) => {
  const slug = params.trait;
  if (!parseTraitSlug(slug)) {
    error(404, 'Trait not found');
  }

  const all = await readRegistry();
  const { anyTraits, catCounts, categoryTraits } = computeQualifyingTraits(all);
  if (!anyTraits.has(slug)) {
    error(404, 'Trait has too few items');
  }

  const items = all.filter((entry) => getItemTraits(entry.vail).includes(slug));
  const qualifyingCategories = (CATEGORY_SLUGS as readonly CategorySlug[])
    .filter((cat) => categoryTraits.get(cat)?.has(slug))
    .map((cat) => ({
      slug: cat,
      count: catCounts.get(cat)?.get(slug) ?? 0
    }));

  return {
    trait: slug,
    items,
    qualifyingCategories
  };
};

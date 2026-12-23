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
  const { categoryTraits } = computeQualifyingTraits(all);
  const out: Array<{ category: CategorySlug; slug: string }> = [];

  for (const item of all) {
    out.push({ category: item.category, slug: item.slug });
  }
  for (const cat of CATEGORY_SLUGS as readonly CategorySlug[]) {
    const traits = categoryTraits.get(cat);
    if (!traits) continue;
    for (const trait of traits) {
      out.push({ category: cat, slug: trait });
    }
  }
  return out;
};

export const load: PageServerLoad = async ({ params }) => {
  const category = params.category as CategorySlug;
  const slug = params.slug;
  const all = await readRegistry();
  const { anyCounts, categoryTraits } = computeQualifyingTraits(all);

  if (parseTraitSlug(slug) && categoryTraits.get(category)?.has(slug)) {
    const items = all.filter(
      (entry) => entry.category === category && getItemTraits(entry.vail).includes(slug)
    );
    return {
      kind: 'trait' as const,
      category,
      trait: slug,
      items,
      anyCount: anyCounts.get(slug) ?? items.length
    };
  }

  const item = all.find((entry) => entry.category === category && entry.slug === slug);
  if (!item) {
    error(404, 'Not found');
  }

  const qualifying = categoryTraits.get(category);
  const itemTraits = getItemTraits(item.vail).filter((t) => qualifying?.has(t));

  return {
    kind: 'item' as const,
    item,
    itemTraits,
    ogImage: item.image ?? undefined,
    ogImageAlt: item.title
  };
};

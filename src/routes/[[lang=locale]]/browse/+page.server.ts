import fs from 'node:fs/promises';
import path from 'node:path';
import { coreLocaleEntries } from '#lib/i18n/entries';
import type { RegistryEntry } from '#lib/registry';

export const entries = coreLocaleEntries;

const PAGE_SIZE = 48;

export async function load() {
  const registryPath = path.resolve('static/registry.json');
  try {
    const raw = await fs.readFile(registryPath, 'utf8');
    const all = JSON.parse(raw) as RegistryEntry[];
    return {
      initialItems: all.slice(0, PAGE_SIZE),
      totalCount: all.length
    };
  } catch {
    return {
      initialItems: [] as RegistryEntry[],
      totalCount: 0
    };
  }
}

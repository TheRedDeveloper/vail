import fs from 'node:fs/promises';
import path from 'node:path';

export interface RegistryEntry {
  title: string;
  vail: string;
  url: string;
  image: string | null;
}

const PAGE_SIZE = 50;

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

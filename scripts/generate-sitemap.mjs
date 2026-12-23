import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATEGORY_SLUGS, computeQualifyingTraits } from '../src/lib/registry-meta.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const REGISTRY_PATH = path.join(ROOT, 'static', 'registry.json');
const LOCALES_DIR = path.join(ROOT, 'src', 'lib', 'i18n', 'locales');
const SITEMAP_PATH = path.join(ROOT, 'static', 'sitemap.xml');
const SITE_URL = 'https://vail.cc.cd';

const CORE_ROUTES = ['', 'quiz', 'search', 'submit', 'g', 's', 'w', 'v', 'e', 't'];

function escapeXml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function getSupportedLocales() {
  const files = await fs.readdir(LOCALES_DIR);
  const codes = files
    .filter((f) => f.endsWith('.ftl'))
    .map((f) => f.slice(0, -4))
    .sort();
  return ['en', ...codes.filter((c) => c !== 'en')];
}

function urlEntry(loc, priority) {
  return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n    <priority>${priority}</priority>\n  </url>`;
}

async function main() {
  const raw = await fs.readFile(REGISTRY_PATH, 'utf8');
  const entries = JSON.parse(raw);
  const locales = await getSupportedLocales();
  const { anyTraits, categoryTraits } = computeQualifyingTraits(entries);

  const lines = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'];

  // 1. Localized core routes
  for (const locale of locales) {
    for (const route of CORE_ROUTES) {
      const suffix = route ? `${route}/` : '';
      const priority = route === '' ? (locale === 'en' ? '1.0' : '0.8') : route === 'quiz' ? '0.8' : '0.6';
      lines.push(urlEntry(`${SITE_URL}/${locale}/${suffix}`, priority));
    }
  }

  // 2. Qualifying /any/<trait>/ and /<category>/<trait>/ hub pages
  for (const trait of anyTraits) {
    lines.push(urlEntry(`${SITE_URL}/any/${trait}/`, '0.6'));
  }
  for (const cat of CATEGORY_SLUGS) {
    const traits = categoryTraits.get(cat);
    if (!traits) continue;
    for (const trait of traits) {
      lines.push(urlEntry(`${SITE_URL}/${cat}/${trait}/`, '0.6'));
    }
  }

  // 3. Individual registry item pages
  for (const entry of entries) {
    lines.push(urlEntry(`${SITE_URL}/${entry.category}/${entry.slug}/`, '0.7'));
  }

  lines.push('</urlset>');
  await fs.writeFile(SITEMAP_PATH, lines.join('\n') + '\n', 'utf8');
  console.log(`[sitemap] wrote ${lines.length - 3} URLs to ${path.relative(ROOT, SITEMAP_PATH)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CSV_PATH = path.join(ROOT, 'registry.csv');
const STATIC_DIR = path.join(ROOT, 'static');
const LOCAL_CACHE_PATH = path.join(ROOT, '.registry-cache.json');
const STATIC_CACHE_PATH = path.join(STATIC_DIR, 'registry-cache.json');
const OUTPUT_PATH = path.join(STATIC_DIR, 'registry.json');
const REMOTE_CACHE_URL = 'https://vail.cc.cd/registry-cache.json';

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;
const FETCH_TIMEOUT_MS = 8000;

/**
 * RFC 4180 CSV parser supporting quoted fields, escaped quotes, and CRLF/LF.
 */
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r') {
      if (text[i + 1] === '\n') i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (ch === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows;
}

function decodeHtmlAttr(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function extractOgImage(html, baseUrl) {
  const metaTags = html.match(/<meta\b[^>]*>/gi) ?? [];
  let fallbackImage = null;

  for (const tag of metaTags) {
    const propMatch = tag.match(/\b(?:property|name)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
    const prop = (propMatch?.[1] ?? propMatch?.[2] ?? propMatch?.[3] ?? '').toLowerCase();
    if (prop !== 'og:image' && prop !== 'og:image:secure_url') continue;

    const contentMatch = tag.match(/\bcontent\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
    const rawContent = contentMatch?.[1] ?? contentMatch?.[2] ?? contentMatch?.[3] ?? '';
    if (!rawContent) continue;

    try {
      const resolved = new URL(decodeHtmlAttr(rawContent.trim()), baseUrl).toString();
      if (prop === 'og:image') return resolved;
      if (!fallbackImage) fallbackImage = resolved;
    } catch {
      // ignore invalid URL
    }
  }

  return fallbackImage;
}

async function resolveImageUrl(imageUrl) {
  if (!imageUrl) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    let res = await fetch(imageUrl, {
      method: 'HEAD',
      signal: controller.signal,
      redirect: 'follow',
      headers: { 'user-agent': 'VAIL-Registry-Bot/1.0 (+https://vail.cc.cd)' }
    });
    if (res.status === 405 || res.status === 501) {
      res = await fetch(imageUrl, {
        method: 'GET',
        signal: controller.signal,
        redirect: 'follow',
        headers: { 'user-agent': 'VAIL-Registry-Bot/1.0 (+https://vail.cc.cd)' }
      });
      await res.body?.cancel();
    }
    const finalUrl = res.ok ? res.url || imageUrl : imageUrl;
    if (finalUrl.startsWith('http://')) {
      const httpsUrl = 'https://' + finalUrl.slice('http://'.length);
      try {
        const httpsRes = await fetch(httpsUrl, {
          method: 'HEAD',
          signal: controller.signal,
          redirect: 'follow',
          headers: { 'user-agent': 'VAIL-Registry-Bot/1.0 (+https://vail.cc.cd)' }
        });
        if (httpsRes.ok) return httpsRes.url || httpsUrl;
      } catch {
        // keep finalUrl if https probe fails
      }
    }
    return finalUrl;
  } catch {
    return imageUrl;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchOgImage(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      redirect: 'follow',
      headers: {
        'user-agent': 'VAIL-Registry-Bot/1.0 (+https://vail.cc.cd)'
      }
    });
    if (!res.ok) return null;
    const contentType = res.headers.get('content-type') ?? '';
    if (!contentType.includes('text/html') && !contentType.includes('application/xhtml')) {
      return null;
    }
    const html = await res.text();
    const rawImage = extractOgImage(html, res.url || url);
    return await resolveImageUrl(rawImage);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function loadCache() {
  try {
    const cacheRaw = await fs.readFile(LOCAL_CACHE_PATH, 'utf8');
    return JSON.parse(cacheRaw);
  } catch {
    // Fallback: seed cache from live gh-pages deployment if available
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    try {
      const res = await fetch(REMOTE_CACHE_URL, { signal: controller.signal });
      if (res.ok) {
        const data = await res.json();
        if (data && typeof data === 'object') return data;
      }
    } catch {
      // ignore offline or first-deploy failure
    } finally {
      clearTimeout(timer);
    }
    return {};
  }
}

async function main() {
  const csvRaw = await fs.readFile(CSV_PATH, 'utf8');
  const rows = parseCsv(csvRaw).filter((r) => r.some((cell) => cell.trim() !== ''));
  if (rows.length === 0) {
    throw new Error('registry.csv is empty');
  }

  const header = rows[0].map((h) => h.trim().toLowerCase());
  const titleIdx = header.indexOf('title');
  const vailIdx = header.indexOf('vail');
  const categoryIdx = header.indexOf('category');
  const urlIdx = header.indexOf('url');

  if (titleIdx === -1 || vailIdx === -1 || categoryIdx === -1 || urlIdx === -1) {
    throw new Error('registry.csv must have title,vail,category,url,note columns');
  }

  const validCategories = new Set(['g', 's', 'w', 'v', 'e', 't']);
  const cache = await loadCache();
  const now = Date.now();
  const entries = [];

  for (const cols of rows.slice(1)) {
    const title = (cols[titleIdx] ?? '').trim();
    const vail = (cols[vailIdx] ?? '').trim();
    const rawCat = (cols[categoryIdx] ?? '').trim().toLowerCase();
    const category = validCategories.has(rawCat) ? rawCat : 't';
    const url = (cols[urlIdx] ?? '').trim();
    if (!title || !vail || !url) continue;

    const cached = cache[url];
    const fetchedAtMs = cached?.fetchedAt ? Date.parse(cached.fetchedAt) : NaN;
    const isFresh =
      Number.isFinite(fetchedAtMs) &&
      now - fetchedAtMs < THIRTY_DAYS_MS &&
      !cached?.image?.startsWith('http://');

    let image = cached?.image ?? null;
    if (!isFresh) {
      image = await fetchOgImage(url);
      cache[url] = {
        image,
        fetchedAt: new Date(now).toISOString()
      };
      console.log(`[registry] fetched og:image for ${title}: ${image ?? 'none'}`);
    } else {
      console.log(`[registry] cached og:image for ${title}`);
    }

    // Intentionally omit `note` so it is never bundled or shown on the website.
    entries.push({ title, vail, category, url, image });
  }

  entries.sort((a, b) => a.title.localeCompare(b.title));

  const cacheJson = JSON.stringify(cache, null, 2) + '\n';
  await fs.mkdir(STATIC_DIR, { recursive: true });
  await fs.writeFile(LOCAL_CACHE_PATH, cacheJson, 'utf8');
  await fs.writeFile(STATIC_CACHE_PATH, cacheJson, 'utf8');
  await fs.writeFile(OUTPUT_PATH, JSON.stringify(entries, null, 2) + '\n', 'utf8');
  console.log(`[registry] wrote ${entries.length} entries to ${path.relative(ROOT, OUTPUT_PATH)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

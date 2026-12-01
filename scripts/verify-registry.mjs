import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CSV_PATH = path.resolve(__dirname, '..', 'registry.csv');

const V_RE = /^V[01!-]?\*?$/;
const A_RE = /^A[01!-]?\*?$/;
const I_RE = /^I[-!]?\*?(?:[mktpgwnbcvso]+(?:\/[mktpgwnbcvso]+)*)?$/;
const L_RE = /^L(?:0\*?|[1!-]?\*?(?:\(\d+\)|[a-z]{2}(?:\/[a-z]{2}){0,2})?)$/;
const VALID_CATEGORIES = new Set(['g', 's', 'w', 'v', 'e', 't']);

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

  if (inQuotes) {
    throw new Error('Unclosed quote in registry.csv');
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows;
}

function isValidVail(tag) {
  const parts = tag.split(':');
  if (parts.length !== 4) return false;
  return V_RE.test(parts[0]) && A_RE.test(parts[1]) && I_RE.test(parts[2]) && L_RE.test(parts[3]);
}

async function main() {
  const raw = await fs.readFile(CSV_PATH, 'utf8');
  const rows = parseCsv(raw).filter((r) => r.some((cell) => cell.trim() !== ''));

  if (rows.length === 0) {
    throw new Error('registry.csv is empty');
  }

  const header = rows[0].map((h) => h.trim().toLowerCase());
  const expected = ['title', 'vail', 'category', 'url', 'note'];
  if (
    header.length !== expected.length ||
    expected.some((col, idx) => header[idx] !== col)
  ) {
    throw new Error(`Invalid header. Expected "${expected.join(',')}", got "${rows[0].join(',')}"`);
  }

  const errors = [];
  for (let i = 1; i < rows.length; i++) {
    const lineNum = i + 1;
    const cols = rows[i];
    if (cols.length !== 5) {
      errors.push(`Row ${lineNum}: expected 5 columns, got ${cols.length}`);
      continue;
    }

    const [title, vail, category, url] = cols.map((c) => c.trim());
    if (!title) errors.push(`Row ${lineNum}: title is empty`);
    if (!isValidVail(vail)) errors.push(`Row ${lineNum}: invalid VAIL tag "${vail}"`);
    if (!VALID_CATEGORIES.has(category)) {
      errors.push(
        `Row ${lineNum}: invalid category "${category}" (expected g, s, w, v, e, or t)`
      );
    }

    try {
      const parsedUrl = new URL(url);
      if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
        errors.push(`Row ${lineNum}: URL must use http or https ("${url}")`);
      }
    } catch {
      errors.push(`Row ${lineNum}: invalid URL "${url}"`);
    }
  }

  if (errors.length > 0) {
    console.error(errors.join('\n'));
    process.exit(1);
  }

  console.log(`Verified ${rows.length - 1} registry entries.`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});

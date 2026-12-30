// Pulls real bottle photos for the non-Naseem perfumes from the Fragella API (one request each).
// Usage: put FRAGELLA_API_KEY=... in .env.local, then `npm run images`.
// The key stays on your computer; only image URLs are written into the site.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const env = join(root, '.env.local');
if (existsSync(env)) process.loadEnvFile(env);
const key = process.env.FRAGELLA_API_KEY;
const base = process.env.FRAGELLA_BASE_URL || 'https://api.fragella.com/api/v1';
if (!key) {
  console.error('Missing FRAGELLA_API_KEY in .env.local');
  process.exit(1);
}

const out = join(root, 'src/data/apiImages.json');
const images = JSON.parse(readFileSync(out, 'utf8'));
// Read brand and name straight from the seed catalog: p('id', 'Brand', 'Name', ...)
const seed = readFileSync(join(root, 'src/data/perfumes.ts'), 'utf8');
const rows = [...seed.matchAll(/p\('([^']+)', '([^']+)', '([^']+)'/g)];
const clean = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');

for (const [, id, brand, name] of rows) {
  if (images[id]) continue; // already fetched: saves quota
  const res = await fetch(`${base}/fragrances?search=${encodeURIComponent(`${brand} ${name}`)}&limit=5`, { headers: { 'x-api-key': key } });
  if (!res.ok) {
    console.error(`${name}: HTTP ${res.status}`);
    if (res.status === 401 || res.status === 429) break;
    continue;
  }
  const body = await res.json();
  const list = Array.isArray(body) ? body : (body.data ?? body.results ?? []);
  // Exact name only, so a flanker's bottle never stands in for the original.
  const hit = list.find((x) => clean(x.Brand).includes(clean(brand)) && [clean(name), clean(brand + name)].includes(clean(x.Name)));
  const url = hit?.['Image URL'];
  if (url?.startsWith('https://')) {
    images[id] = url;
    console.log(`ok  ${brand} ${name}`);
  } else console.log(`--  ${brand} ${name}: no exact match (found: ${list.map((x) => x.Name).join(', ') || 'nothing'})`);
}
writeFileSync(out, JSON.stringify(images, null, 2) + '\n');

import type { Aura, Gender, Perfume } from '../types';
import { seedPerfumes } from '../data/perfumes';
import { catalogPerfumes, slug } from '../data/catalog';
import { media } from '../data/mediaManifest';

export interface Catalog {
  items: Perfume[];
  /** 'live' once the 10ML index has answered. */
  source: 'local' | 'live';
}

// Free, keyless fragrance index. Set VITE_CATALOG_API to "off" to disable.
const API = import.meta.env.VITE_CATALOG_API || 'https://mcp.10ml.com/api/v1';
const MAX_LIVE = 2000;
const KEY = 'naseem.live.v2';
const TTL = 24 * 60 * 60 * 1000;

const keyOf = (p: { brand: string; name: string }) => slug(`${p.brand} ${p.name}`);
const merge = (base: Perfume[], extra: Perfume[]) => {
  const seen = new Set(base.map(keyOf));
  return [...base, ...extra.filter((p) => !seen.has(keyOf(p)) && !!seen.add(keyOf(p)))];
};

export const localCatalog: Catalog = { items: merge(seedPerfumes, catalogPerfumes), source: 'local' };

const strings = (v: unknown): string[] => (Array.isArray(v) ? v.map((x) => String((x as { name?: string })?.name ?? x)) : []);
const auraFor = (text: string): Aura =>
  /amber|oriental|gourmand|spic/i.test(text) ? 'amber' : /flor|rose/i.test(text) ? 'rose' : /wood|leather|oud|chypre/i.test(text) ? 'noir' : 'musk';

/** Maps one 10ML record to our shape. Returns null for unusable rows. */
export function normalize(raw: unknown): Perfume | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, any>;
  const brand = String(r.house?.name ?? r.house ?? r.brand ?? '');
  const name = String(r.name ?? '');
  if (!brand || !name) return null;
  const g = String(r.gender ?? '').toLowerCase();
  const gender: Gender = /^(m|men|male|masculine)$/.test(g) ? 'men' : /^(f|w|women|female|feminine)$/.test(g) ? 'women' : 'unisex';
  const aura = auraFor([r.family, ...strings(r.accords)].join(' '));
  const pyramid = r.pyramid ?? {};
  return {
    id: `live-${slug(`${brand} ${name}`)}`,
    brand,
    name,
    gender,
    aura,
    notes: { top: strings(pyramid.top), heart: strings(pyramid.heart ?? r.key_notes), base: strings(pyramid.base) },
    sizes: [],
    image: media.plain[aura],
  };
}

async function fetchLive(onPage: (all: Perfume[]) => void): Promise<void> {
  try {
    const hit = JSON.parse(localStorage.getItem(KEY) ?? 'null') as { at: number; items: Perfume[] } | null;
    if (hit && Date.now() - hit.at < TTL) return onPage(hit.items);
  } catch {
    /* storage unavailable */
  }
  let live: Perfume[] = [];
  let cursor = '';
  for (let page = 0; page < 40 && live.length < MAX_LIVE; page++) {
    const res = await fetch(`${API}/perfumes?format=detailed&limit=100${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ''}`, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) break;
    const body = (await res.json()) as any;
    const rows: unknown[] = Array.isArray(body) ? body : (body.data ?? body.perfumes ?? body.items ?? body.results ?? []);
    const next = String(body.next_cursor ?? body.nextCursor ?? body.cursor ?? '');
    live = live.concat(rows.map(normalize).filter((x): x is Perfume => x !== null));
    if (live.length) onPage(live);
    if (!rows.length || !next || next === cursor) break;
    cursor = next;
  }
  if (live.length) {
    try {
      localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), items: live }));
    } catch {
      /* over quota: fine */
    }
  }
}

let current = localCatalog;
let started = false;
const listeners = new Set<(c: Catalog) => void>();

/** Local data immediately; live pages are merged in as they arrive. */
export function subscribeCatalog(listener: (c: Catalog) => void): () => void {
  listeners.add(listener);
  listener(current);
  if (!started && API !== 'off') {
    started = true;
    fetchLive((live) => {
      current = { items: merge(localCatalog.items, live), source: 'live' };
      listeners.forEach((l) => l(current));
    }).catch((error) => console.warn('[naseem] live catalog unavailable', error));
  }
  return () => {
    listeners.delete(listener);
  };
}

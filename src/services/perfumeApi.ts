import type { Aura, Gender, Perfume, Size } from '../types';
import { HOUSE, seedPerfumes } from '../data/perfumes';
import { media } from '../data/mediaManifest';

export interface Catalog {
  items: Perfume[];
  source: 'api' | 'seed';
}

const TTL = 10 * 60 * 1000;
const KEY = 'naseem.catalog.v1';
const seed: Catalog = { items: seedPerfumes, source: 'seed' };
let pending: Promise<Catalog> | null = null;

const strings = (v: unknown): string[] => (Array.isArray(v) ? v.map(String) : typeof v === 'string' ? v.split(',').map((s) => s.trim()).filter(Boolean) : []);

/** Adapt this function to your API's field names. Returns null for unusable rows. */
export function normalize(raw: unknown): Perfume | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const notes = (r.notes ?? {}) as Record<string, unknown>;
  const gender: Gender = r.gender === 'men' || r.gender === 'women' ? r.gender : 'unisex';
  const aura: Aura = r.aura === 'noir' || r.aura === 'rose' || r.aura === 'amber' || r.aura === 'musk' ? r.aura : 'musk';
  const sizes: Size[] = (Array.isArray(r.sizes) ? (r.sizes as Record<string, unknown>[]) : [])
    .map((s) => ({ ml: Number(s?.ml), price: Number(s?.price) }))
    .filter((s) => s.ml > 0 && s.price > 0);
  if (!r.id || !r.name || !r.brand || sizes.length === 0) return null;
  return {
    id: String(r.id),
    name: String(r.name),
    brand: String(r.brand),
    gender,
    aura,
    sizes,
    notes: { top: strings(notes.top), heart: strings(notes.heart), base: strings(notes.base) },
    image: typeof r.image === 'string' && r.image ? r.image : media.plain[aura],
  };
}

async function load(): Promise<Catalog> {
  const url = import.meta.env.VITE_PERFUME_API_URL;
  const key = import.meta.env.VITE_PERFUME_API_KEY;
  if (!url || !key) return seed;
  try {
    const hit = JSON.parse(localStorage.getItem(KEY) ?? 'null') as { at: number; url: string; items: Perfume[] } | null;
    if (hit && hit.url === url && Date.now() - hit.at < TTL) return { items: hit.items, source: 'api' };
  } catch {
    /* storage unavailable */
  }
  try {
    const res = await fetch(url, { headers: { Authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(6000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const body = (await res.json()) as unknown;
    const rows = Array.isArray(body) ? body : ((body as { items?: unknown[] })?.items ?? []);
    const remote = rows.map(normalize).filter((x): x is Perfume => x !== null);
    if (remote.length === 0) throw new Error('No valid perfumes in response');
    // House scents always stay available alongside the API's brands.
    const ids = new Set(remote.map((x) => x.id));
    const items = [...seedPerfumes.filter((x) => x.brand === HOUSE && !ids.has(x.id)), ...remote];
    try {
      localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), url, items }));
    } catch {
      /* ignore */
    }
    return { items, source: 'api' };
  } catch (error) {
    console.warn('[naseem] perfume API failed, using seed data', error);
    pending = null; // allow a retry next time
    return seed;
  }
}

export function getCatalog(): Promise<Catalog> {
  pending ??= load();
  return pending;
}

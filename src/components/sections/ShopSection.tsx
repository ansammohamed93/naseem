import { useDeferredValue, useState } from 'react';
import { LuGitCompare, LuHeart } from 'react-icons/lu';
import { siteConfig } from '../../config/site.config';
import { useFavorites } from '../../context/FavoritesContext';
import { useLang } from '../../context/LanguageContext';
import { useModal } from '../../context/ModalContext';
import { familyOf } from '../../data/catalog';
import { usePerfumes } from '../../hooks';
import type { Aura, Gender, Perfume } from '../../types';
import { Dialog } from '../modals/Dialog';
import { SpotlightCard } from '../reactbits';
import { imageFallback } from '../reactbits/imageFallback';
import { SectionHeading } from './SectionHeading';

const PAGE = 12;
const lowest = (p: Perfume) => (p.sizes.length ? Math.min(...p.sizes.map((s) => s.price)) : Infinity);

export function ShopSection() {
  const { t, money } = useLang();
  const { items, source } = usePerfumes();
  const { openScent } = useModal();
  const { ids, toggle } = useFavorites();
  const [query, setQuery] = useState('');
  const [brand, setBrand] = useState('');
  const [gender, setGender] = useState<Gender | ''>('');
  const [family, setFamily] = useState<Aura | ''>('');
  const [sort, setSort] = useState('featured');
  const [onlyFav, setOnlyFav] = useState(false);
  const [limit, setLimit] = useState(PAGE);
  const [picked, setPicked] = useState<Perfume[]>([]);
  const [comparing, setComparing] = useState(false);
  const c = siteConfig.copy;
  const needle = useDeferredValue(query).trim().toLowerCase();

  const brands = [...new Set(items.map((p) => p.brand))].sort();
  const found = items.filter(
    (p) =>
      (!brand || p.brand === brand) &&
      (!gender || p.gender === gender) &&
      (!family || p.aura === family) &&
      (!onlyFav || ids.includes(p.id)) &&
      (!needle || [p.brand, p.name, ...p.notes.top, ...p.notes.heart, ...p.notes.base].join(' ').toLowerCase().includes(needle)),
  );
  if (sort === 'name') found.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === 'brand') found.sort((a, b) => a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name));
  if (sort === 'price') found.sort((a, b) => lowest(a) - lowest(b));

  const reset = () => setLimit(PAGE);
  const compare = (p: Perfume) => setPicked((all) => (all.some((x) => x.id === p.id) ? all.filter((x) => x.id !== p.id) : [...all, p].slice(-3)));

  return (
    <section className="section section--ruled" id="shop">
      <SectionHeading title={t(c.shop)} />
      <div className="shop__bar">
        <input className="field" type="search" value={query} placeholder={t(c.search)} aria-label={t(c.search)} onChange={(e) => { setQuery(e.target.value); reset(); }} />
        <select className="select" aria-label={t(c.brands)} value={brand} onChange={(e) => { setBrand(e.target.value); reset(); }}>
          <option value="">{t(c.brands)} ({brands.length})</option>
          {brands.map((b) => <option key={b} value={b}>{b}</option>)}
        </select>
        <select className="select" aria-label={t(c.family)} value={family} onChange={(e) => { setFamily(e.target.value as Aura | ''); reset(); }}>
          <option value="">{t(c.family)}</option>
          {(['noir', 'rose', 'amber', 'musk'] as Aura[]).map((a) => <option key={a} value={a}>{familyOf(a)}</option>)}
        </select>
        <select className="select" aria-label={t(c.sort)} value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="featured">{t(c.featured)}</option>
          <option value="name">{t(c.byName)}</option>
          <option value="brand">{t(c.byBrand)}</option>
          <option value="price">{t(c.byPrice)}</option>
        </select>
      </div>
      <div className="row row--wrap row--center">
        {(['', 'men', 'women', 'unisex'] as const).map((g) => (
          <button type="button" key={g} className="chip" aria-pressed={gender === g} onClick={() => { setGender(g); reset(); }}>{t(g === 'unisex' ? c.unisex : c.palette[g || 'neutral'])}</button>
        ))}
        <button type="button" className="chip" aria-pressed={onlyFav} onClick={() => { setOnlyFav(!onlyFav); reset(); }}>♥ {t(c.favorites)} ({ids.length})</button>
      </div>
      <p className="shop__count" role="status">
        {found.length} {t(c.perfumes)}
        {source === 'live' && <> · <a className="link" href="https://10ml.com/perfume-api" target="_blank" rel="noreferrer">Data: 10ML Fragrance Index</a></>}
      </p>
      {found.length === 0 && <p className="muted" style={{ textAlign: 'center' }}>{t(c.noResults)}</p>}
      <div className="grid">
        {found.slice(0, limit).map((p) => (
          <SpotlightCard key={p.id} className="product">
            <div className="shop__tools">
              <button type="button" className="icon-btn heart" aria-pressed={ids.includes(p.id)} aria-label={`${t(c.favorites)}: ${p.name}`} onClick={() => toggle(p.id)}><LuHeart /></button>
              <button type="button" className="icon-btn" aria-pressed={picked.some((x) => x.id === p.id)} aria-label={`${t(c.compare)}: ${p.name}`} onClick={() => compare(p)}><LuGitCompare /></button>
            </div>
            <div className="product__image" data-aura={p.aura} style={p.tint ? ({ '--aura': p.tint } as object) : undefined}>
              <div className="aura" />
              <img src={p.image} alt={`${p.brand} ${p.name}`} loading="lazy" onError={imageFallback(p.aura)} />
            </div>
            <small>{p.brand}</small>
            <h3>{p.name}</h3>
            <p className="muted">{p.sizes.length ? `${t(c.from)} ${money(lowest(p))}` : t(c.onRequest)}</p>
            <button type="button" className="pill pill--ghost pill--wide" onClick={() => openScent(p)}>{t(c.quickView)}</button>
          </SpotlightCard>
        ))}
      </div>
      {found.length > limit && (
        <p style={{ textAlign: 'center' }}>
          <button type="button" className="pill" onClick={() => setLimit(limit + PAGE)}>{t(c.more)}</button>
        </p>
      )}
      {picked.length > 0 && !comparing && (
        <div className="compare-bar">
          <span>{picked.length} / 3</span>
          <button type="button" className="pill" disabled={picked.length < 2} onClick={() => setComparing(true)}>{t(c.compare)}</button>
          <button type="button" className="link" onClick={() => setPicked([])}>{t(c.remove)}</button>
        </div>
      )}
      <Dialog open={comparing} onClose={() => setComparing(false)} label={t(c.compare)}>
        <div className="compare">
          {picked.map((p) => (
            <div key={p.id}>
              <img src={p.image} alt="" />
              <strong>{p.name}</strong>
              <div className="muted">{p.brand}</div>
              <h4>{t(c.family)}</h4>{familyOf(p.aura)}
              <h4>{t(c.top)}</h4>{p.notes.top.join(', ') || '—'}
              <h4>{t(c.heart)}</h4>{p.notes.heart.join(', ') || '—'}
              <h4>{t(c.base)}</h4>{p.notes.base.join(', ') || '—'}
              <h4>{t(c.from)}</h4>{p.sizes.length ? money(lowest(p)) : t(c.onRequest)}
            </div>
          ))}
        </div>
      </Dialog>
    </section>
  );
}

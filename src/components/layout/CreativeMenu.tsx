import { goTo } from '../../hooks/scroll';
import { useState } from 'react';
import { siteConfig } from '../../config/site.config';
import { useLang } from '../../context/LanguageContext';
import { useModal } from '../../context/ModalContext';
import { usePalette } from '../../context/GenderPaletteContext';
import { usePerfumes } from '../../hooks';
import type { Palette, Perfume } from '../../types';
import { Dialog } from '../modals/Dialog';
import { imageFallback } from '../reactbits/imageFallback';

type Tab = 'men' | 'women' | 'brands';

export function CreativeMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLang();
  const { items, loading, source } = usePerfumes();
  const { openScent } = useModal();
  const { palette, setPalette } = usePalette();
  const [tab, setTab] = useState<Tab>('men');
  const [hover, setHover] = useState<Perfume | null>(null);
  const [brand, setBrand] = useState<string | null>(null);
  const c = siteConfig.copy;

  const lists = {
    men: items.filter((p) => p.gender !== 'women'),
    women: items.filter((p) => p.gender !== 'men'),
  };
  const brands = [...new Set(items.map((p) => p.brand))];
  const counts: Record<Tab, number> = { men: lists.men.length, women: lists.women.length, brands: brands.length };
  const labels: Record<Tab, string> = { men: t(c.palette.men), women: t(c.palette.women), brands: t(c.brands) };
  const rows = tab === 'brands' ? (brand ? items.filter((p) => p.brand === brand) : []) : lists[tab];
  const preview = hover ?? rows[0] ?? items[0];

  const pick = (p: Perfume) => {
    onClose();
    openScent(p);
  };

  return (
    <Dialog open={open} onClose={onClose} label={t(c.menu)} className="menu">
      <div className="menu__links">
        {siteConfig.nav.map((l, i) => (
          <a key={l.href} href={l.href} onClick={onClose} style={{ animationDelay: `${i * 70}ms` }}>{t(l.label)}</a>
        ))}
      </div>
      <div className="row row--wrap" role="group" aria-label="Palette">
        {(['neutral', 'men', 'women'] as Palette[]).map((p) => (
          <button type="button" key={p} className="chip" aria-pressed={palette === p} onClick={() => setPalette(p)}>
            {p === 'neutral' ? '◐' : p === 'men' ? '♂' : '♀'} {t(c.palette[p])}
          </button>
        ))}
      </div>
      <div className="tabs" role="tablist">
        {(['men', 'women', 'brands'] as Tab[]).map((key) => (
          <button type="button" role="tab" key={key} aria-selected={tab === key} onClick={() => { setTab(key); setBrand(null); setHover(null); }}>
            {labels[key]} <small>{loading ? '…' : counts[key]}</small>
          </button>
        ))}
      </div>
      <div className="menu__body">
        <ul className="menu__list" role="tabpanel" key={tab + brand}>
          {loading && Array.from({ length: 6 }, (_, i) => <li key={i} className="skeleton" />)}
          {tab === 'brands' &&
            !brand &&
            brands.map((b, i) => {
              const first = items.find((p) => p.brand === b)!;
              return (
                <li key={b} style={{ animationDelay: `${Math.min(i, 12) * 35}ms` }}>
                  <button type="button" onClick={() => setBrand(b)} onPointerEnter={() => setHover(first)} onFocus={() => setHover(first)}>
                    <span>{b}</span>
                    <small>{items.filter((p) => p.brand === b).length}</small>
                  </button>
                </li>
              );
            })}
          {brand && (
            <li>
              <button type="button" onClick={() => setBrand(null)}>← {t(c.brands)}</button>
            </li>
          )}
          {rows.slice(0, 40).map((p, i) => (
            <li key={p.id} style={{ animationDelay: `${Math.min(i, 12) * 35}ms` }}>
              <button type="button" onClick={() => pick(p)} onPointerEnter={() => setHover(p)} onFocus={() => setHover(p)}>
                <img className="menu__thumb" src={p.image} alt="" loading="lazy" onError={imageFallback(p.aura)} />
                <span>{p.name}</span>
                <small>{p.brand}</small>
              </button>
            </li>
          ))}
          {rows.length > 40 && (
            <li>
              <button type="button" onClick={() => { onClose(); setTimeout(() => goTo('shop'), 60); }}>{t(c.shopAll)} ({rows.length}) →</button>
            </li>
          )}
        </ul>
        {preview && (
          <button type="button" className="menu__preview card" data-aura={preview.aura} onClick={() => pick(preview)}>
            <div className="aura" />
            <img key={preview.id} src={preview.image} alt="" onError={imageFallback(preview.aura)} />
            <small>{preview.brand}</small>
            <strong>{preview.name}</strong>
            <span>{[...preview.notes.heart, ...preview.notes.base].join(' · ')}</span>
          </button>
        )}
      </div>
      {import.meta.env.DEV && source === 'local' && <p className="dev-flag">● {t(c.devSeed)}</p>}
    </Dialog>
  );
}

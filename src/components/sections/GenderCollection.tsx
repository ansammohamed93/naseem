import { imageFallback } from '../reactbits/imageFallback';
import { useState } from 'react';
import { siteConfig } from '../../config/site.config';
import { useLang } from '../../context/LanguageContext';
import { useModal } from '../../context/ModalContext';
import { usePerfumes } from '../../hooks';
import { Reveal, SpotlightCard } from '../reactbits';
import { SectionHeading } from './SectionHeading';

/** Shared grid behind the men's and women's sections. */
export function GenderCollection({ gender }: { gender: 'men' | 'women' }) {
  const { t, money } = useLang();
  const { items, loading } = usePerfumes();
  const { openScent } = useModal();
  const [brand, setBrand] = useState<string | null>(null);
  const c = siteConfig.copy;
  // Only priced products here; the full range lives in the library above.
  const mine = items.filter((p) => p.gender === gender && p.sizes.length > 0);
  const brands = [...new Set(mine.map((p) => p.brand))];
  const shown = brand ? mine.filter((p) => p.brand === brand) : mine;
  return (
    <section className="section section--gender" id={gender} data-gender={gender}>
      <SectionHeading title={t(c[gender])} />
      <div className="row row--wrap row--center">
        <button type="button" className="chip" aria-pressed={!brand} onClick={() => setBrand(null)}>{t(c.all)}</button>
        {brands.map((b) => (
          <button type="button" key={b} className="chip" aria-pressed={brand === b} onClick={() => setBrand(b)}>{b}</button>
        ))}
      </div>
      <div className="grid">
        {loading && Array.from({ length: 4 }, (_, i) => <div key={i} className="skeleton grid__skeleton" />)}
        {shown.map((p, i) => (
          <Reveal key={p.id} delay={(i % 4) * 90}>
            <SpotlightCard className="product">
              <div className="product__image" data-aura={p.aura} style={p.tint ? ({ '--aura': p.tint } as object) : undefined}>
                <div className="aura" />
                <img src={p.image} alt={`${p.brand} ${p.name}`} loading="lazy" onError={imageFallback(p.aura)} />
              </div>
              <small>{p.brand}</small>
              <h3>{p.name}</h3>
              <ul className="notes">
                {[...p.notes.heart, ...p.notes.base].slice(0, 3).map((n) => <li key={n}>{n}</li>)}
              </ul>
              <p className="muted">{t(c.from)} {money(Math.min(...p.sizes.map((s) => s.price)))}</p>
              <button type="button" className="pill pill--ghost pill--wide" onClick={() => openScent(p, shown)}>{t(c.quickView)}</button>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

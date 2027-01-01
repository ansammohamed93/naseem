import { useState } from 'react';
import { siteConfig } from '../../config/site.config';
import { useCart } from '../../context/CartContext';
import { useLang } from '../../context/LanguageContext';
import { HOUSE, seedPerfumes } from '../../data/perfumes';
import { PillButton } from '../reactbits';
import { SectionHeading } from './SectionHeading';

const house = seedPerfumes.filter((p) => p.brand === HOUSE);
const join = (a: string[], b: string[]) => [...new Set([...a, ...b])].join(' · ');

/** Pick two house scents and preview the combined pyramid. */
export function LayeringLabSection() {
  const { t, money } = useLang();
  const { add, setOpen } = useCart();
  const [ids, setIds] = useState([house[0].id, house[1].id]);
  const c = siteConfig.copy;
  const [a, b] = ids.map((id) => house.find((p) => p.id === id)!);
  const price = a.sizes[0].price + b.sizes[0].price;
  const picker = (i: number) => {
    const p = i ? b : a;
    return (
      <div>
        <img key={p.id} className="fade-in" src={p.image} alt={`${p.brand} ${p.name}`} />
        <select className="select" aria-label={`${t(c.lab)} ${i + 1}`} value={p.id} onChange={(e) => setIds(ids.map((v, j) => (j === i ? e.target.value : v)))}>
          {house.map((x) => <option key={x.id} value={x.id} disabled={x.id === ids[1 - i]}>{x.name}</option>)}
        </select>
      </div>
    );
  };
  return (
    <section className="section section--ruled" id="lab">
      <SectionHeading title={t(c.lab)} />
      <p className="muted" style={{ textAlign: 'center' }}>{t(c.labSub)}</p>
      <div className="lab">
        {picker(0)}
        <span className="lab__plus">+</span>
        {picker(1)}
      </div>
      <div className="card lab__result" aria-live="polite">
        <h3>{a.name} × {b.name}</h3>
        <p><small className="muted">{t(c.top)}</small><br />{join(a.notes.top, b.notes.top)}</p>
        <p><small className="muted">{t(c.heart)}</small><br />{join(a.notes.heart, b.notes.heart)}</p>
        <p><small className="muted">{t(c.base)}</small><br />{join(a.notes.base, b.notes.base)}</p>
        <p className="price">{money(price)}</p>
        <PillButton
          onClick={() => {
            for (const p of [a, b]) add({ key: `${p.id}-30`, name: `${p.brand} ${p.name}`, detail: '30 ml', price: p.sizes[0].price, image: p.image });
            setOpen(true);
          }}
        >
          {t(c.addBoth)}
        </PillButton>
      </div>
    </section>
  );
}

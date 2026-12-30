import { useRef, useState } from 'react';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import { siteConfig } from '../../config/site.config';
import { useCart } from '../../context/CartContext';
import { useLang } from '../../context/LanguageContext';
import { giftSets } from '../../data/giftSets';
import { SpotlightCard } from '../reactbits';
import { SectionHeading } from './SectionHeading';

export function GiftSetsSection() {
  const { t, money, lang } = useLang();
  const { add, setOpen } = useCart();
  const track = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const c = siteConfig.copy;
  const move = (dir: number) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.7, behavior: 'smooth' });
  return (
    <section className="section section--ruled" id="gifts">
      <SectionHeading title={t(c.gifts)} />
      <div className="carousel" dir="ltr">
        <button type="button" className="icon-btn carousel__arrow carousel__arrow--prev" onClick={() => move(-1)} aria-label="Previous"><LuChevronLeft /></button>
        <div
          className="carousel__track"
          ref={track}
          onScroll={(e) => {
            const el = e.currentTarget;
            const max = el.scrollWidth - el.clientWidth;
            setProgress(max > 0 ? el.scrollLeft / max : 0);
          }}
        >
          {giftSets.map((g) => (
            <SpotlightCard key={g.id} className="gift">
              <img src={g.image} alt={t(g.name)} loading="lazy" />
              <div dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                <h3>{t(g.name)}</h3>
                <p className="muted">{t(g.contents)}</p>
                <p className="price">{money(g.price)}</p>
                <button type="button" className="pill pill--ghost pill--wide" onClick={() => { add({ key: g.id, name: t(g.name), detail: t(g.contents), price: g.price, image: g.image }); setOpen(true); }}>{t(c.addToCart)}</button>
              </div>
            </SpotlightCard>
          ))}
        </div>
        <button type="button" className="icon-btn carousel__arrow carousel__arrow--next" onClick={() => move(1)} aria-label="Next"><LuChevronRight /></button>
      </div>
      <div className="carousel__bar"><i style={{ left: `${progress * 75}%` }} /></div>
    </section>
  );
}

import { imageFallback } from '../reactbits/imageFallback';
import { useEffect, useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useLang } from '../../context/LanguageContext';
import { useModal } from '../../context/ModalContext';
import { siteConfig } from '../../config/site.config';
import { PillButton, Plume, Smoke } from '../reactbits';
import { Dialog } from './Dialog';

export function ScentNotesModal() {
  const { scent, openScent, closeScent } = useModal();
  const { add } = useCart();
  const { t, money, lang } = useLang();
  const [ml, setMl] = useState(50);
  const [added, setAdded] = useState(false);
  const c = siteConfig.copy;
  const item = scent?.item;

  useEffect(() => setAdded(false), [item?.id, ml]);

  const size = item?.sizes.find((s) => s.ml === ml) ?? item?.sizes[0];
  const tiers = item ? ([['top', item.notes.top], ['heart', item.notes.heart], ['base', item.notes.base]] as const) : [];

  return (
    <Dialog open={!!scent} onClose={closeScent} label={item ? `${item.brand} ${item.name}` : ''} className="scent">
      {scent && item && (
        <div className="scent__grid" data-aura={item.aura} style={item.tint ? ({ '--aura': item.tint } as object) : undefined}>
          <div className="scent__stage">
            {/* Stacked layers: only the active one is opaque, so bottle and smoke crossfade. */}
            {scent.group.map((g) => (
              <div key={g.id} className={`scent__layer ${g.id === item.id ? 'is-active' : ''}`} data-aura={g.aura} style={g.tint ? ({ '--aura': g.tint } as object) : undefined} aria-hidden={g.id !== item.id}>
                <div className="aura" />
                <Plume />
                {g.id === item.id && <Smoke density={18} />}
                <img src={g.image} alt={`${g.brand} ${g.name}`} onError={imageFallback(g.aura)} />
              </div>
            ))}
            <p className="scent__name">
              <small>{item.brand}</small>
              <span>{item.name}</span>
            </p>
          </div>
          <div className="scent__info">
            <h3>{t(c.scentNotes)}</h3>
            <div className="pyramid" key={item.id}>
              {tiers.map(([tier, notes], i) => (
                <div key={tier} className={`pyramid__tier pyramid__tier--${i}`} style={{ animationDelay: `${0.25 + i * 0.15}s` }}>
                  <strong>{t(c[tier])}</strong>
                  <span>{notes.join(' & ')}</span>
                </div>
              ))}
            </div>
            {size ? (
              <>
            <div className="sizes" role="group" aria-label="Size">
              {item.sizes.map((s) => (
                <button type="button" key={s.ml} className="chip" aria-pressed={s.ml === size.ml} onClick={() => setMl(s.ml)}>
                  <bdi dir="ltr">{s.ml} ml</bdi>
                </button>
              ))}
            </div>
            <p className="price" aria-live="polite">{money(size.price)}</p>
            <PillButton
              ghost={!added}
              className="pill--wide"
              onClick={() => {
                add({ key: `${item.id}-${size.ml}`, name: `${item.brand} ${item.name}`, detail: `${size.ml} ml`, price: size.price, image: item.image });
                setAdded(true);
              }}
            >
              {t(added ? c.added : c.addToCart)}
            </PillButton>
              </>
            ) : (
              <>
                <p className="price">{t(c.onRequest)}</p>
                {siteConfig.whatsappNumber ? (
                  <a className="pill pill--wide" target="_blank" rel="noreferrer" href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(`${c.ask[lang]}: ${item.brand} ${item.name}`)}`}>{t(c.ask)}</a>
                ) : (
                  <a className="pill pill--wide" href={`mailto:${siteConfig.links.email}?subject=${encodeURIComponent(`${item.brand} ${item.name}`)}`}>{t(c.ask)}</a>
                )}
              </>
            )}
          </div>
          {scent.group.length > 1 && (
            <div className="scent__switch">
              {scent.group.map((g) => (
                <button type="button" key={g.id} className="chip" aria-pressed={g.id === item.id} onClick={() => openScent(g, scent.group)}>
                  {g.name}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </Dialog>
  );
}

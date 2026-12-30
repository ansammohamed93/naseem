import { LuMinus, LuPlus } from 'react-icons/lu';
import { siteConfig } from '../../config/site.config';
import { useCart } from '../../context/CartContext';
import { useLang } from '../../context/LanguageContext';
import { Dialog } from '../modals/Dialog';

export function CartDrawer() {
  const { lines, count, subtotal, isOpen, setOpen, setQty } = useCart();
  const { t, money } = useLang();
  const c = siteConfig.copy;
  const order = lines.map((l) => `${l.qty} × ${l.name} (${l.detail})`).join('\n');
  return (
    <Dialog open={isOpen} onClose={() => setOpen(false)} label={t(c.cart)} className="drawer">
      <h3>{t(c.cart)} ({count})</h3>
      {lines.length === 0 && <p className="muted">{t(c.empty)}</p>}
      <ul className="cart">
        {lines.map((l) => (
          <li key={l.key}>
            <img src={l.image} alt="" />
            <div>
              <strong>{l.name}</strong>
              <small>{l.detail} · {money(l.price)}</small>
              <div className="qty">
                <button type="button" className="icon-btn" onClick={() => setQty(l.key, l.qty - 1)} aria-label="−1"><LuMinus /></button>
                <span>{l.qty}</span>
                <button type="button" className="icon-btn" onClick={() => setQty(l.key, l.qty + 1)} aria-label="+1"><LuPlus /></button>
                <button type="button" className="link" onClick={() => setQty(l.key, 0)}>{t(c.remove)}</button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {lines.length > 0 && (
        <>
          <p className="cart__total"><span>{t(c.subtotal)}</span><strong>{money(subtotal)}</strong></p>
          {siteConfig.whatsappNumber ? (
            <a className="pill pill--wide" target="_blank" rel="noreferrer" href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(order)}`}>{t(c.checkout)}</a>
          ) : (
            <>
              <button type="button" className="pill pill--wide" disabled>{t(c.checkout)}</button>
              <small className="muted">{t(c.noCheckout)}</small>
            </>
          )}
        </>
      )}
    </Dialog>
  );
}

import { LuMenu, LuSearch, LuShoppingCart } from 'react-icons/lu';
import { siteConfig } from '../../config/site.config';
import { useCart } from '../../context/CartContext';
import { useLang } from '../../context/LanguageContext';
import { ThemeToggle } from './ThemeToggle';

export function Navbar({ onMenu, onSearch }: { onMenu: () => void; onSearch: () => void }) {
  const { count, setOpen } = useCart();
  const { t, lang, toggleLang } = useLang();
  return (
    <header className="navbar">
      <a href="#top" className="navbar__brand">
        <b lang="ar">{siteConfig.brand.ar}</b> <span>{siteConfig.brand.en}</span>
      </a>
      <nav className="navbar__links">
        {siteConfig.nav.map((l) => (
          <a key={l.href} href={l.href}>{t(l.label)}</a>
        ))}
      </nav>
      <div className="navbar__actions">
        <button type="button" className="icon-btn" onClick={toggleLang} aria-label={lang === 'en' ? 'العربية' : 'English'}>
          {lang === 'en' ? 'ع' : 'EN'}
        </button>
        <button type="button" className="icon-btn" onClick={onSearch} aria-label={t(siteConfig.copy.search)}><LuSearch /></button>
        <button type="button" className="icon-btn" onClick={() => setOpen(true)} aria-label={`${t(siteConfig.copy.cart)} (${count})`}>
          <LuShoppingCart />
          <i className="badge">{count}</i>
        </button>
        <ThemeToggle />
        <button type="button" className="icon-btn" onClick={onMenu} aria-label={t(siteConfig.copy.menu)}><LuMenu /></button>
      </div>
    </header>
  );
}

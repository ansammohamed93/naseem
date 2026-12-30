import { siteConfig } from '../../config/site.config';
import { useLang } from '../../context/LanguageContext';

export function Footer() {
  const { t } = useLang();
  const { brand, copy, nav, links } = siteConfig;
  return (
    <footer className="footer">
      <p className="footer__about">{t(copy.footer)}</p>
      <div className="footer__giant">
        <span lang="ar">{brand.ar}</span>
        <b>{brand.en}</b>
      </div>
      <nav className="footer__links">
        {nav.map((l) => <a key={l.href} href={l.href}>{t(l.label)}</a>)}
        {links.socials.map((s) => <a key={s.label} href={s.href}>{s.label}</a>)}
        <a href={`mailto:${links.email}`}>{links.email}</a>
      </nav>
      <small>{t(copy.trademark)}</small>
      <small>© {new Date().getFullYear()} {brand.en}</small>
    </footer>
  );
}

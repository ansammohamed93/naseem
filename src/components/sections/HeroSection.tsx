import { siteConfig } from '../../config/site.config';
import { useLang } from '../../context/LanguageContext';
import { media } from '../../data/mediaManifest';
import { PillButton } from '../reactbits';
import { SprayBottle } from '../reactbits/SprayBottle';

export function HeroSection() {
  const { t, lang } = useLang();
  const { copy } = siteConfig;
  return (
    <section className="hero" id="top">
      <img className="hero__smoke" src={media.heroSmoke} alt="" />
      <div className="hero__text">
        <h1>
          {copy.heroLines.map((line, i) => (
            <span key={i} style={{ animationDelay: `${i * 140}ms` }}>{t(line)}</span>
          ))}
        </h1>
        <PillButton onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}>{t(copy.heroCta)}</PillButton>
      </div>
      <SprayBottle src={media.hero} label={t(copy.spray)} mirrored={lang === 'ar'} />
    </section>
  );
}

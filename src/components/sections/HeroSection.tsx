import { useEffect, useRef } from 'react';
import { siteConfig } from '../../config/site.config';
import { useLang } from '../../context/LanguageContext';
import { media } from '../../data/mediaManifest';
import { goTo } from '../../hooks/scroll';
import { PillButton } from '../reactbits';

/** The film speaks for itself: no headline over it, only two ways in. */
export function HeroSection() {
  const { t } = useLang();
  const { brand, copy } = siteConfig;
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current;
    if (!v || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    v.muted = true; // required for autoplay
    v.play().catch(() => {});
  }, []);

  return (
    <section className="hero" id="top">
      <h1 className="sr-only">{brand.ar} {brand.en}</h1>
      <video ref={video} src={media.heroVideo} poster={media.heroPoster} muted loop playsInline preload="auto" aria-hidden="true" />
      <div className="hero__actions">
        <PillButton onClick={() => goTo('collection')}>{t(copy.heroCta)}</PillButton>
        <PillButton ghost onClick={() => goTo('shop')}>{t(copy.shopAll)}</PillButton>
      </div>
    </section>
  );
}

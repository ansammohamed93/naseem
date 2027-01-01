import { useEffect, useRef, useState } from 'react';
import { siteConfig } from '../../config/site.config';
import { useLang } from '../../context/LanguageContext';
import { media } from '../../data/mediaManifest';
import { goTo } from '../../hooks/scroll';
import { PillButton } from '../reactbits';

/**
 * Type plate beside the film plate. The clip is 640x360, so it is framed at its
 * own width instead of being stretched behind the headline: the matte around it
 * keeps the footage sharp and reads as a still from a campaign.
 */
export function HeroSection() {
  const { t } = useLang();
  const { brand, copy, metrics } = siteConfig;
  const film = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const v = film.current;
    if (!v) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      v.pause();
      setPlaying(false);
      return;
    }
    v.muted = true; // required for autoplay
    v.play().catch(() => setPlaying(false));
  }, []);

  const toggle = () => {
    const v = film.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <section className="hero" id="top">
      <div className="hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow">{t(copy.heroEyebrow)}</p>

          <h1 className="hero__title">
            <span className="hero__ar" lang="ar">{brand.ar}</span>
            <span className="hero__en">{brand.en}</span>
          </h1>

          <p className="hero__lead">
            {copy.heroLines.slice(1).map((line) => (
              <span key={line.en}>{t(line)}</span>
            ))}
          </p>

          <p className="hero__sub">{t(copy.heroSub)}</p>

          <div className="hero__cta">
            <PillButton onClick={() => goTo('collection')}>{t(copy.heroCta)}</PillButton>
            <button type="button" className="hero__link" onClick={() => goTo('shop')}>
              {t(copy.shopAll)}
              <span aria-hidden="true">&#8594;</span>
            </button>
          </div>

          <ul className="hero__facts">
            {metrics.slice(0, 2).map((m) => (
              <li key={m.label.en}>
                <b>{m.value}{m.suffix}</b> {t(m.label)}
              </li>
            ))}
            <li>{t(copy.heroPlace)}</li>
          </ul>
        </div>

        <figure className="hero__film">
          <div className="hero__plate">
            <video
              ref={film}
              className="hero__video"
              src={media.heroVideo}
              poster={media.heroPoster}
              muted
              loop
              playsInline
              preload="auto"
              autoPlay
              aria-hidden="true"
              tabIndex={-1}
            />
            <span className="hero__tick hero__tick--tl" aria-hidden="true" />
            <span className="hero__tick hero__tick--tr" aria-hidden="true" />
            <span className="hero__tick hero__tick--bl" aria-hidden="true" />
            <span className="hero__tick hero__tick--br" aria-hidden="true" />
          </div>

          <figcaption className="hero__caption">
            <span className="hero__film-name">{t(copy.heroFilm)}</span>
            <span className="hero__film-meta">{t(copy.heroFilmMeta)}</span>
            <button
              type="button"
              className="hero__toggle"
              onClick={toggle}
              aria-label={t(playing ? copy.pause : copy.play)}
            >
              <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true" fill="currentColor">
                {playing ? (
                  <>
                    <rect x="2" y="1.4" width="2.6" height="9.2" />
                    <rect x="7.4" y="1.4" width="2.6" height="9.2" />
                  </>
                ) : (
                  <path d="M2.6 1.2 10.6 6l-8 4.8z" />
                )}
              </svg>
            </button>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

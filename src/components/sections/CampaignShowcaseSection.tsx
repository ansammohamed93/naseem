import { useState } from 'react';
import { siteConfig } from '../../config/site.config';
import { useLang } from '../../context/LanguageContext';
import { media } from '../../data/mediaManifest';
import { works, type Work, type WorkTag } from '../../data/portfolioWorks';
import { Dialog } from '../modals/Dialog';
import { BlurText, Reveal, Smoke, SpotlightCard } from '../reactbits';
import { SectionHeading } from './SectionHeading';

export function CampaignShowcaseSection() {
  const { t } = useLang();
  const [tag, setTag] = useState<WorkTag | null>(null);
  const [active, setActive] = useState<Work | null>(null);
  const c = siteConfig.copy;
  const tags = [...new Set(works.map((w) => w.tag))];
  return (
    <>
      <div className="banner" style={{ backgroundImage: `url(${media.banner})` }}>
        <Smoke density={16} />
        <BlurText text={t(c.bannerTitle)} key={t(c.bannerTitle)} />
      </div>
      <section className="section" id="work">
        <SectionHeading title={t(c.work)} />
        <div className="row row--wrap row--center">
          <button type="button" className="chip" aria-pressed={!tag} onClick={() => setTag(null)}>{t(c.all)}</button>
          {tags.map((x) => <button type="button" key={x} className="chip" aria-pressed={tag === x} onClick={() => setTag(x)}>{x}</button>)}
        </div>
        <div className="works">
          {works.filter((w) => !tag || w.tag === tag).map((w, i) => (
            <Reveal key={w.id} delay={i * 100}>
              <SpotlightCard className="work">
                <button type="button" onClick={() => setActive(w)}>
                  <img src={w.image} alt="" loading="lazy" />
                  <small>{w.tag}</small>
                  <strong>{t(w.title)}</strong>
                  <span className="muted">{t(w.summary)}</span>
                </button>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>
      <Dialog open={!!active} onClose={() => setActive(null)} label={active ? t(active.title) : t(c.viewCase)} className="drawer">
        {active && (
          <div className="case">
            {active.reel ? <video src={active.reel} poster={active.image} controls playsInline /> : <img src={active.image} alt="" />}
            <small>{active.tag}</small>
            <h3>{t(active.title)}</h3>
            <p>{t(active.details)}</p>
            {active.link && <a className="pill" href={active.link} target="_blank" rel="noreferrer">{t(c.viewCase)}</a>}
          </div>
        )}
      </Dialog>
    </>
  );
}

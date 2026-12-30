import { LuBadgeCheck } from 'react-icons/lu';
import { siteConfig } from '../../config/site.config';
import { useLang } from '../../context/LanguageContext';
import { testimonials } from '../../data/testimonials';
import { Reveal, Sparkles, SpotlightCard } from '../reactbits';
import { SectionHeading } from './SectionHeading';

export function TestimonialsSection() {
  const { t } = useLang();
  const c = siteConfig.copy;
  return (
    <section className="section section--ruled">
      <Sparkles />
      <SectionHeading title={t(c.testimonials)} />
      <div className="reviews">
        {testimonials.map((r, i) => (
          <Reveal key={r.author} delay={i * 120}>
            <SpotlightCard className="review">
              <p className="stars" aria-label="5 / 5">★★★★★</p>
              <blockquote>“{t(r.quote)}”</blockquote>
              <p>— {r.author}</p>
              <span className="tag">{r.verified && <LuBadgeCheck />} {t(r.verified ? c.verified : c.sample)}</span>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

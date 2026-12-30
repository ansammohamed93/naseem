import type { CSSProperties } from 'react';
import { siteConfig } from '../../config/site.config';
import { useLang } from '../../context/LanguageContext';
import { useScrollProgress } from '../../hooks';
import { SectionHeading } from './SectionHeading';

const steps = [
  {
    title: { en: '01. DISTILL', ar: '٠١. التقطير' },
    body: { en: 'Raw materials are drawn into oils, patiently and in small batches.', ar: 'نستخلص الزيوت من الخامات بصبر وعلى دفعات صغيرة.' },
    art: <path d="M24 56a14 14 0 1 0 20-13V26h-8v17a14 14 0 0 0-12 13M36 26c0-12 22-14 26 2l6 22M62 52h16v18H62zM18 72h64" />,
  },
  {
    title: { en: '02. AGE', ar: '٠٢. التعتيق' },
    body: { en: 'The blend rests in the dark until every note settles into the next.', ar: 'يستريح المزيج في الظلام حتى تنسجم كل نفحة مع الأخرى.' },
    art: <path d="M32 14h36q18 36 0 72H32q-18-36 0-72M24 32h52M24 68h52M42 14v72M58 14v72" />,
  },
  {
    title: { en: '03. BOTTLE', ar: '٠٣. التعبئة' },
    body: { en: 'Each bottle is filled, sealed and checked by hand.', ar: 'تُملأ كل زجاجة وتُغلق وتُفحص يدويًا.' },
    art: <path d="M40 12h20v14H40zM45 26v10M55 26v10M32 36h36q10 0 10 10v34q0 8-8 8H30q-8 0-8-8V46q0-10 10-10M38 54h24v20H38z" />,
  },
];

export function CraftTimelineSection() {
  const { t } = useLang();
  const { ref, progress } = useScrollProgress<HTMLOListElement>();
  return (
    <section className="section" id="craft">
      <SectionHeading title={t(siteConfig.copy.craft)} />
      <ol className="timeline" ref={ref}>
        <span className="timeline__line" style={{ '--p': progress } as CSSProperties} aria-hidden="true" />
        {steps.map((s, i) => (
          <li key={s.title.en} className={progress >= i / 2.4 ? 'is-lit' : ''}>
            <svg viewBox="0 0 100 100" aria-hidden="true">{s.art}</svg>
            <div>
              <h3>{t(s.title)}</h3>
              <p className="muted">{t(s.body)}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

import { siteConfig } from '../../config/site.config';
import { useLang } from '../../context/LanguageContext';
import { useCountUp, useInView } from '../../hooks';
import { SectionHeading } from './SectionHeading';

function Metric({ value, suffix, decimals, label, run }: { value: number; suffix: string; decimals: number; label: string; run: boolean }) {
  const n = useCountUp(value, run);
  return (
    <div className="metric">
      <strong dir="ltr">{n.toFixed(decimals)}{suffix}</strong>
      <span>{label}</span>
    </div>
  );
}

export function LegacyMetricsSection() {
  const { t } = useLang();
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  return (
    <section className="section section--ruled">
      <SectionHeading title={t(siteConfig.copy.legacy)} />
      <div className="metrics" ref={ref}>
        {siteConfig.metrics.map((m) => <Metric key={m.label.en} {...m} label={t(m.label)} run={inView} />)}
      </div>
      <p className="fineprint">{t(siteConfig.copy.sampleFigures)}</p>
    </section>
  );
}

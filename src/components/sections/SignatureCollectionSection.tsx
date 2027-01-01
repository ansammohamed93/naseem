import { siteConfig } from '../../config/site.config';
import { useLang } from '../../context/LanguageContext';
import { useModal } from '../../context/ModalContext';
import { usePerfumes } from '../../hooks';
import { Reveal, Sparkles, SpotlightCard } from '../reactbits';
import { SectionHeading } from './SectionHeading';

const SIGNATURE_IDS = ['naseem-noir', 'naseem-rose', 'naseem-amber'];

export function SignatureCollectionSection() {
  const { t } = useLang();
  const { items, loading } = usePerfumes();
  const { openScent } = useModal();
  const picks = SIGNATURE_IDS.flatMap((id) => items.filter((p) => p.id === id));
  return (
    <section className="section" id="collection">
      <Sparkles />
      <SectionHeading title={t(siteConfig.copy.collection)} />
      <div className="signature">
        {loading && SIGNATURE_IDS.map((id) => <div key={id} className="skeleton signature__skeleton" />)}
        {picks.map((p, i) => (
          <Reveal key={p.id} delay={i * 120}>
            <SpotlightCard className="signature__card">
              <button type="button" onClick={() => openScent(p, picks)} data-aura={p.aura} style={p.tint ? ({ '--aura': p.tint } as object) : undefined}>
                <div className="aura" />
                <img src={p.image} alt="" />
                <small>{p.brand}</small>
                <strong>{p.name}</strong>
              </button>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

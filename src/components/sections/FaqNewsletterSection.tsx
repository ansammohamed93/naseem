import { useState, type FormEvent } from 'react';
import { LuMinus, LuPlus } from 'react-icons/lu';
import { siteConfig } from '../../config/site.config';
import { useLang } from '../../context/LanguageContext';
import { faq } from '../../data/faq';
import { SectionHeading } from './SectionHeading';

export function FaqNewsletterSection() {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(null);
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'demo' | 'failed'>('idle');
  const c = siteConfig.copy;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const url = import.meta.env.VITE_NEWSLETTER_URL;
    if (!url) {
      window.open(`mailto:${siteConfig.links.email}?subject=${encodeURIComponent('Naseem newsletter')}&body=${encodeURIComponent(`Please subscribe ${email}`)}`, '_blank');
      setState('demo');
      return;
    }
    setState('sending');
    try {
      const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) });
      setState(res.ok ? 'done' : 'failed');
    } catch {
      setState('failed');
    }
  };

  return (
    <>
      <section className="section section--ruled" id="faq">
        <SectionHeading title={t(c.faq)} />
        <div className="faq">
          {faq.map((f, i) => (
            <div key={f.q.en} className={`faq__item ${open === i ? 'is-open' : ''}`}>
              <h3>
                <button type="button" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? null : i)}>
                  {t(f.q)} {open === i ? <LuMinus /> : <LuPlus />}
                </button>
              </h3>
              <div className="faq__answer" id={`faq-${i}`} inert={open !== i}>
                <p>{t(f.a)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="newsletter">
        <SectionHeading title={t(c.join)} />
        <p>{t(c.joinSub)}</p>
        <form onSubmit={submit}>
          <input type="email" required value={email} onChange={(e) => { setEmail(e.target.value); setState('idle'); }} placeholder={t(c.email)} aria-label={t(c.email)} />
          <button type="submit" className="btn-gold" disabled={state === 'sending'}>{t(state === 'done' ? c.subscribed : c.subscribe)}</button>
        </form>
        <p role="status" className="fineprint">{state === 'demo' ? t(c.demoSaved) : state === 'failed' ? t(c.failed) : ''}</p>
      </section>
    </>
  );
}

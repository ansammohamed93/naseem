import { useState } from 'react';
import { siteConfig } from '../../config/site.config';
import { useCart } from '../../context/CartContext';
import { useLang } from '../../context/LanguageContext';
import { useModal } from '../../context/ModalContext';
import { quiz, type QuizOption } from '../../data/quiz';
import { usePerfumes } from '../../hooks';
import type { Perfume } from '../../types';
import { PillButton, Sparkles } from '../reactbits';
import { SectionHeading } from './SectionHeading';

/** The first question (vibe) weighs most; "who for" rules out the wrong gender. */
function recommend(items: Perfume[], answers: QuizOption[]): Perfume | undefined {
  const gender = answers.find((a) => a.gender)?.gender;
  const pool = items.filter((p) => p.sizes.length > 0).filter((p) => !gender || gender === 'unisex' ? true : p.gender === gender || p.gender === 'unisex');
  const score = (p: Perfume) =>
    answers.reduce((s, a, i) => s + (a.aura === p.aura ? (i === 0 ? 3 : 1) : 0), 0) +
    (gender && p.gender === gender ? 1.5 : 0) +
    (p.brand === 'Naseem' ? 0.25 : 0);
  return [...pool].sort((a, b) => score(b) - score(a))[0];
}

export function ScentQuizSection() {
  const { t, money } = useLang();
  const { items } = usePerfumes();
  const { add, setOpen } = useCart();
  const { openScent } = useModal();
  const [answers, setAnswers] = useState<QuizOption[]>([]);
  const c = siteConfig.copy;
  const question = quiz[answers.length];
  const match = question ? undefined : recommend(items, answers);
  const size = match?.sizes[Math.min(1, match.sizes.length - 1)];
  return (
    <section className="section" id="quiz">
      <Sparkles />
      <SectionHeading title={t(c.quiz)} />
      <div className="card quiz" aria-live="polite">
        {question ? (
          <div key={answers.length} className="fade-in">
            <p className="quiz__step">{t(c.question)} {answers.length + 1}:</p>
            <h3>{t(question.title)}</h3>
            <div className="row row--wrap row--center">
              {question.options.map((o) => (
                <button type="button" key={o.label.en} className="chip chip--lg" onClick={() => setAnswers([...answers, o])}>{t(o.label)}</button>
              ))}
            </div>
          </div>
        ) : (
          match && size && (
            <div className="quiz__result fade-in" data-aura={match.aura}>
              <p className="quiz__step">{t(c.match)}</p>
              <div className="quiz__bottle"><div className="aura" /><img src={match.image} alt="" /></div>
              <h3>{match.brand} {match.name}</h3>
              <p className="muted">{size.ml} ml · {money(size.price)}</p>
              <div className="row row--wrap row--center">
                <PillButton onClick={() => { add({ key: `${match.id}-${size.ml}`, name: `${match.brand} ${match.name}`, detail: `${size.ml} ml`, price: size.price, image: match.image }); setOpen(true); }}>{t(c.addToCart)}</PillButton>
                <PillButton ghost onClick={() => openScent(match)}>{t(c.scentNotes)}</PillButton>
              </div>
              <button type="button" className="link" onClick={() => setAnswers([])}>{t(c.restart)}</button>
            </div>
          )
        )}
      </div>
    </section>
  );
}

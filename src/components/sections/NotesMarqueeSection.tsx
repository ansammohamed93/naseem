import { siteConfig } from '../../config/site.config';

export function NotesMarqueeSection() {
  const words = siteConfig.marquee;
  const strip = (hidden: boolean) => (
    <div className="marquee__strip" aria-hidden={hidden}>
      {[...words, ...words].map((w, i) => (
        <span key={i}>{w}<i aria-hidden="true">★</i></span>
      ))}
    </div>
  );
  return (
    <section className="marquee" dir="ltr" aria-label={words.join(', ')}>
      <div className="marquee__track">{strip(false)}{strip(true)}</div>
    </section>
  );
}

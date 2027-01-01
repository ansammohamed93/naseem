/**
 * Hand-written equivalents of the React Bits patterns (no React Bits source is copied).
 * Swap any of these for the official component without touching the sections.
 */
import { useEffect, useRef, type ButtonHTMLAttributes, type PointerEvent, type ReactNode } from 'react';
import { media } from '../../data/mediaManifest';
import { useInView, useScrollProgress } from '../../hooks';

export function BlurText({ text, as: Tag = 'h2', className = '' }: { text: string; as?: 'h1' | 'h2' | 'p'; className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.1);
  // Split by word, not by letter, so Arabic letters stay joined.
  return (
    <div ref={ref}>
      <Tag className={`blur-text ${inView ? 'is-in' : ''} ${className}`}>
        {text.split(' ').map((word, i) => (
          <span key={`${text}-${i}`} style={{ transitionDelay: `${i * 70}ms` }}>
            {word}{' '}
          </span>
        ))}
      </Tag>
    </div>
  );
}

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.1);
  return (
    <div ref={ref} className={`reveal ${inView ? 'is-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function SpotlightCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    if (e.pointerType === 'mouse') el.style.transform = `perspective(800px) rotateX(${(0.5 - y / r.height) * 5}deg) rotateY(${(x / r.width - 0.5) * 5}deg)`;
  };
  return (
    <div className={`card spotlight ${className}`} onPointerMove={move} onPointerLeave={(e) => (e.currentTarget.style.transform = '')}>
      {children}
    </div>
  );
}

export function PillButton({ children, className = '', ghost, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { ghost?: boolean }) {
  const move = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.12}px ${(e.clientY - r.top - r.height / 2) * 0.2}px`;
  };
  return (
    <button type="button" className={`pill ${ghost ? 'pill--ghost' : ''} ${className}`} onPointerMove={move} onPointerLeave={(e) => (e.currentTarget.style.translate = '')} {...props}>
      {children}
    </button>
  );
}

/** Soft drifting smoke drawn on a canvas, tinted by the CSS variable --aura. */
export function Smoke({ className = '', density = 26 }: { className?: string; density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const puffs = Array.from({ length: density }, () => ({ x: Math.random(), y: Math.random(), r: 0.12 + Math.random() * 0.22, s: 0.3 + Math.random() }));
    let frame = 0;
    let visible = true;
    let color = '';
    let ticks = 0;
    const draw = (time: number) => {
      const w = (canvas.width = canvas.clientWidth / 2);
      const h = (canvas.height = canvas.clientHeight / 2);
      if (ticks++ % 30 === 0) color = getComputedStyle(canvas).getPropertyValue('--aura').trim() || '#c49a5a';
      for (const p of puffs) {
        const x = (p.x + Math.sin(time / 7000 + p.y * 9) * 0.07) * w;
        const y = ((p.y - (time / 90000) * p.s) % 1 + 1) % 1 * h;
        const r = p.r * Math.max(w, h) * 0.6;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, color);
        g.addColorStop(1, 'transparent');
        ctx.globalAlpha = 0.11 * Math.sin((y / h) * Math.PI);
        ctx.fillStyle = g;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
      }
      if (!still && visible) frame = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [density]);
  return <canvas ref={ref} className={`smoke ${className}`} aria-hidden="true" />;
}

/** Textured smoke plume in the current --aura colour. */
export function Plume({ className = '' }: { className?: string }) {
  const mask = `url("${media.smoke}")`;
  return <div className={`plume ${className}`} style={{ maskImage: mask, WebkitMaskImage: mask }} aria-hidden="true" />;
}

/** Slow volumetric beams from above (CSS only). */
export function LightRays() {
  return <div className="rays" aria-hidden="true" />;
}

export function Sparkles() {
  return (
    <div className="sparkles" aria-hidden="true">
      {[[6, 18], [11, 72], [88, 12], [93, 55], [80, 84], [22, 40]].map(([x, y], i) => (
        <span key={i} style={{ insetInlineStart: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.7}s` }}>✦</span>
      ))}
    </div>
  );
}

export function ScrollProgress() {
  const { progress } = useScrollProgress(true);
  return <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />;
}

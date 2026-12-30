import { useCallback, useEffect, useRef } from 'react';

interface Drop {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  age: number;
  size: number;
}

/**
 * Perfume bottle that sprays on a timer and on tap. The canvas fills the parent section,
 * and the mist starts at the nozzle marker, so it follows the bottle's position and tilt.
 */
export function SprayBottle({ src, label, mirrored }: { src: string; label: string; mirrored: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const nozzle = useRef<HTMLSpanElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const until = useRef(0);
  const wake = useRef<() => void>(() => {});

  const press = useCallback(() => {
    until.current = performance.now() + 650;
    const b = button.current;
    b?.classList.remove('is-pressed');
    void b?.offsetWidth; // restart the press animation
    b?.classList.add('is-pressed');
    wake.current();
  }, []);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    // One soft dot, drawn many times.
    const dot = document.createElement('canvas');
    dot.width = dot.height = 64;
    const d = dot.getContext('2d')!;
    const g = d.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,240,205,1)');
    g.addColorStop(0.35, 'rgba(236,205,140,0.55)');
    g.addColorStop(1, 'rgba(220,180,110,0)');
    d.fillStyle = g;
    d.fillRect(0, 0, 64, 64);

    let drops: Drop[] = [];
    let frame = 0;
    let last = 0;
    const draw = (now: number) => {
      const dt = Math.min(0.033, (now - (last || now)) / 1000);
      last = now;
      const ratio = Math.min(2, devicePixelRatio || 1);
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (el.width !== Math.round(w * ratio)) el.width = Math.round(w * ratio);
      if (el.height !== Math.round(h * ratio)) el.height = Math.round(h * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);

      if (now < until.current && nozzle.current) {
        const n = nozzle.current.getBoundingClientRect();
        const box = el.getBoundingClientRect();
        const aim = mirrored ? -0.22 : Math.PI + 0.22; // sideways and slightly up
        const reach = Math.max(260, Math.min(w, 900) * 0.75);
        for (let i = 0; i < 16; i++) {
          const a = aim + (Math.random() - 0.5) * 0.55;
          const v = reach * (0.35 + Math.random());
          const mist = i < 4;
          drops.push({ x: n.left - box.left, y: n.top - box.top, vx: Math.cos(a) * v, vy: Math.sin(a) * v, age: 0, life: mist ? 1.6 + Math.random() : 0.7 + Math.random() * 0.7, size: mist ? 10 + Math.random() * 10 : 1.5 + Math.random() * 3 });
        }
      }

      ctx.globalCompositeOperation = document.documentElement.dataset.theme === 'light' ? 'source-over' : 'lighter';
      drops = drops.filter((p) => (p.age += dt) < p.life);
      for (const p of drops) {
        const drag = Math.exp(-2.4 * dt);
        p.vx *= drag;
        p.vy = p.vy * drag + 22 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const t = p.age / p.life;
        const mist = p.size > 9;
        const s = p.size * (1 + t * (mist ? 7 : 1.5));
        ctx.globalAlpha = (1 - t) * (mist ? 0.07 : 0.6);
        ctx.drawImage(dot, p.x - s, p.y - s, s * 2, s * 2);
      }
      if (drops.length || now < until.current) frame = requestAnimationFrame(draw);
      else {
        last = 0;
        frame = 0;
      }
    };
    wake.current = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    const first = still ? 0 : window.setTimeout(press, 900);
    const timer = still ? 0 : window.setInterval(() => visible && !document.hidden && press(), 4200);
    return () => {
      io.disconnect();
      clearTimeout(first);
      clearInterval(timer);
      cancelAnimationFrame(frame);
    };
  }, [mirrored, press]);

  return (
    <>
      <canvas ref={canvas} className="spray" aria-hidden="true" />
      <button type="button" ref={button} className="hero__bottle" onClick={press} aria-label={label}>
        <img src={src} alt="" />
        <span ref={nozzle} className="hero__nozzle" />
      </button>
    </>
  );
}

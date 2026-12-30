import { useEffect, useRef, useState } from 'react';
import { getCatalog, type Catalog } from '../services/perfumeApi';

export function usePerfumes() {
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  useEffect(() => {
    let alive = true;
    void getCatalog().then((c) => alive && setCatalog(c));
    return () => {
      alive = false;
    };
  }, []);
  return { items: catalog?.items ?? [], source: catalog?.source, loading: catalog === null };
}

export function useInView<T extends Element>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/** 0 → 1 as the referenced element travels up through the viewport; whole page if no element. */
export function useScrollProgress<T extends HTMLElement>(wholePage = false) {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      let v = 0;
      if (wholePage) {
        const max = document.documentElement.scrollHeight - innerHeight;
        v = max > 0 ? scrollY / max : 0;
      } else if (ref.current) {
        v = (innerHeight * 0.9 - ref.current.getBoundingClientRect().top) / (innerHeight * 0.6);
      }
      setProgress(Math.min(1, Math.max(0, v)));
    };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => {
      removeEventListener('scroll', update);
      removeEventListener('resize', update);
    };
  }, [wholePage]);
  return { ref, progress };
}

export function useCountUp(target: number, run: boolean, ms = 1400) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / ms);
      setValue(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, run, ms]);
  return value;
}

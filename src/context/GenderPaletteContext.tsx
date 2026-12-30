import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Palette } from '../types';

const Ctx = createContext<{ palette: Palette; setPalette: (p: Palette) => void } | null>(null);

export function GenderPaletteProvider({ children }: { children: ReactNode }) {
  const [palette, setPalette] = useState<Palette>('neutral');
  useEffect(() => {
    document.documentElement.dataset.gender = palette;
  }, [palette]);
  return <Ctx.Provider value={{ palette, setPalette }}>{children}</Ctx.Provider>;
}

export function usePalette() {
  const c = useContext(Ctx);
  if (!c) throw new Error('usePalette outside GenderPaletteProvider');
  return c;
}

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type Theme = 'dark' | 'light';
const Ctx = createContext<{ theme: Theme; toggle: () => void } | null>(null);

const initial = (): Theme => {
  try {
    const saved = localStorage.getItem('naseem.theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    /* ignore */
  }
  return 'dark';
};

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(initial);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('naseem.theme', theme);
    } catch {
      /* ignore */
    }
  }, [theme]);
  return <Ctx.Provider value={{ theme, toggle: () => setTheme((v) => (v === 'dark' ? 'light' : 'dark')) }}>{children}</Ctx.Provider>;
}

export function useTheme() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useTheme outside ThemeProvider');
  return c;
}

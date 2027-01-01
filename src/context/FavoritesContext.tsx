import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

const Ctx = createContext<{ ids: string[]; toggle: (id: string) => void } | null>(null);
const KEY = 'naseem.favorites.v1';

const initial = (): string[] => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
};

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(initial);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(ids));
    } catch {
      /* ignore */
    }
  }, [ids]);
  const toggle = (id: string) => setIds((all) => (all.includes(id) ? all.filter((x) => x !== id) : [...all, id]));
  return <Ctx.Provider value={{ ids, toggle }}>{children}</Ctx.Provider>;
}

export function useFavorites() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useFavorites outside FavoritesProvider');
  return c;
}

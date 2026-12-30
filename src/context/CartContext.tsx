import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export interface CartLine {
  key: string;
  name: string;
  detail: string;
  price: number;
  image: string;
  qty: number;
}

interface Value {
  lines: CartLine[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  setOpen: (v: boolean) => void;
  add: (line: Omit<CartLine, 'qty'>) => void;
  setQty: (key: string, qty: number) => void;
}
const Ctx = createContext<Value | null>(null);
const KEY = 'naseem.cart.v1';

const initial = (): CartLine[] => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(initial);
  const [isOpen, setOpen] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {
      /* ignore */
    }
  }, [lines]);
  const value: Value = {
    lines,
    isOpen,
    setOpen,
    count: lines.reduce((n, l) => n + l.qty, 0),
    subtotal: lines.reduce((n, l) => n + l.qty * l.price, 0),
    add: (line) =>
      setLines((all) =>
        all.some((l) => l.key === line.key)
          ? all.map((l) => (l.key === line.key ? { ...l, qty: l.qty + 1 } : l))
          : [...all, { ...line, qty: 1 }],
      ),
    setQty: (key, qty) => setLines((all) => (qty < 1 ? all.filter((l) => l.key !== key) : all.map((l) => (l.key === key ? { ...l, qty } : l)))),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useCart outside CartProvider');
  return c;
}

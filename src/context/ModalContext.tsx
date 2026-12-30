import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Perfume } from '../types';

interface Value {
  /** The perfume shown in the scent modal, plus the siblings you can flip between. */
  scent: { item: Perfume; group: Perfume[] } | null;
  openScent: (item: Perfume, group?: Perfume[]) => void;
  closeScent: () => void;
}
const Ctx = createContext<Value | null>(null);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [scent, setScent] = useState<Value['scent']>(null);
  return (
    <Ctx.Provider value={{ scent, openScent: (item, group = [item]) => setScent({ item, group }), closeScent: () => setScent(null) }}>
      {children}
    </Ctx.Provider>
  );
}

export function useModal() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useModal outside ModalProvider');
  return c;
}

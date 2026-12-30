import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { siteConfig } from '../config/site.config';
import type { Lang, Text } from '../types';

interface Value {
  lang: Lang;
  toggleLang: () => void;
  t: (text: Text) => string;
  money: (n: number) => string;
}
const Ctx = createContext<Value | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(siteConfig.defaultLang);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);
  const value: Value = {
    lang,
    toggleLang: () => setLang((l) => (l === 'en' ? 'ar' : 'en')),
    t: (text) => text[lang],
    // Isolated left-to-right so the currency sign stays in place inside Arabic text.
    money: (n) => `\u2066${new Intl.NumberFormat('en-US', { style: 'currency', currency: siteConfig.currency, maximumFractionDigits: 0 }).format(n)}\u2069`,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useLang outside LanguageProvider');
  return c;
}

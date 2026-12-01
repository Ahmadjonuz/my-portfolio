'use client';

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { messages, type Lang, type Messages } from './messages';

export type Theme = 'dark' | 'light';

interface Ctx {
  lang: Lang;
  setLang: (l: Lang) => void;
  m: Messages;
  theme: Theme;
  setTheme: (t: Theme) => void;
}

const AppContext = createContext<Ctx | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');
  const [theme, setThemeState] = useState<Theme>('dark');
  const [ready, setReady] = useState(false);

  // Restore saved choices after hydration (avoids server/client mismatch).
  useEffect(() => {
    try {
      const l = localStorage.getItem('lang');
      if (l && l in messages) setLangState(l as Lang);
      const t = localStorage.getItem('theme');
      if (t === 'light' || t === 'dark') setThemeState(t);
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', theme === 'light' ? '#F7F9FA' : '#090C0F');
  }, [theme, ready]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem('lang', l); } catch {}
  }, []);
  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    try { localStorage.setItem('theme', t); } catch {}
  }, []);

  return <AppContext.Provider value={{ lang, setLang, m: messages[lang], theme, setTheme }}>{children}</AppContext.Provider>;
}

export function useApp() {
  const c = useContext(AppContext);
  if (!c) throw new Error('useApp must be used inside <AppProvider>');
  return c;
}

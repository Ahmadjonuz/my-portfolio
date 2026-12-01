'use client';

import { useApp } from '@/lib/app-context';
import { LANGS } from '@/lib/messages';

export default function SiteHeader() {
  const { lang, setLang, theme, setTheme } = useApp();
  return (
    <header className="top">
      <div className="top-in">
      <a className="mark" href="#" aria-label="Ahmadjon Karimov">
        <span className="full">Ahmadjon Karimov</span>
        <span className="ini">AK</span>
      </a>
      <div className="tools">
        <div className="seg" role="group" aria-label="Language">
          {LANGS.map((l) => (
            <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
          ))}
        </div>
        <div className="seg" role="group" aria-label="Color mode">
          {(['dark', 'light'] as const).map((t) => (
            <button key={t} aria-pressed={theme === t} onClick={() => setTheme(t)}>{t === 'dark' ? 'Dark' : 'Light'}</button>
          ))}
        </div>
      </div>
      </div>
    </header>
  );
}

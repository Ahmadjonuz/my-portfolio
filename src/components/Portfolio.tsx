'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useApp } from '@/lib/app-context';
import { ANSWER_KEYS, type AnswerKey } from '@/lib/content';
import Answer from './Answers';
import Hero from './Hero';

interface Entry {
  id: number;
  k: AnswerKey;
  kind: 'q' | 'a';
  animate: boolean;
}

export default function Portfolio() {
  const { m, lang } = useApp();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [typing, setTyping] = useState(false);
  const [asked, setAsked] = useState<Set<AnswerKey>>(new Set());
  const [open, setOpen] = useState(false);
  const [nudge, setNudge] = useState(false);
  const busy = useRef(false);
  const idc = useRef(0);
  const typingRef = useRef<HTMLDivElement>(null);
  const lastRef = useRef<HTMLDivElement>(null);

  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ask = useCallback((k: AnswerKey) => {
    if (busy.current) return;
    busy.current = true;
    setNudge(false);
    setOpen(false);
    setAsked((s) => new Set(s).add(k));
    setEntries((p) => [...p, { id: ++idc.current, k, kind: 'q', animate: true }]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setEntries((p) => [...p, { id: ++idc.current, k, kind: 'a', animate: true }]);
      busy.current = false;
    }, reduced() ? 0 : 700);
  }, []);

  // Changing the language re-renders answers in place without replaying their animation.
  useEffect(() => {
    setEntries((p) => (p.some((e) => e.animate) ? p.map((e) => ({ ...e, animate: false })) : p));
  }, [lang]);

  // Gentle nudge if the visitor has not asked anything yet.
  useEffect(() => {
    const id = setTimeout(() => setNudge(true), 6000);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (typing) typingRef.current?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'center' });
  }, [typing]);

  const lastKind = entries[entries.length - 1]?.kind;
  useEffect(() => {
    if (lastKind === 'a') lastRef.current?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
  }, [entries.length, lastKind]);

  const hasAsked = entries.length > 0;

  return (
    <>
      <main id="thread">
        <Hero onAsk={ask} />
        <div className="thread">
        {entries.map((e, i) => {
          const isLast = i === entries.length - 1;
          return e.kind === 'q' ? (
            <div key={e.id} className="q">{m.chips[e.k][0]}</div>
          ) : (
            <div key={e.id} ref={isLast ? lastRef : undefined} className={`blk${e.animate ? '' : ' static'}`}>
              <Answer k={e.k} />
            </div>
          );
        })}
        {typing && (
          <div className="typing" ref={typingRef} aria-label="…">
            <i /><i /><i />
          </div>
        )}
        </div>
      </main>

      <div className={`dock${open ? ' open' : ''}`}>
        <button
          className={`ask${nudge && !hasAsked ? ' nudge' : ''}`}
          aria-expanded={open}
          aria-controls="chips"
          onClick={() => { setOpen((o) => !o); setNudge(false); }}
        >
          <span>{m.ui.ask}</span>
        </button>
        <div className="chips" id="chips">
          {ANSWER_KEYS.map((k, i) => (
            <button
              key={k}
              className={`chip${asked.has(k) ? ' done' : ''}${nudge && !hasAsked && i === 0 ? ' nudge' : ''}`}
              onClick={() => ask(k)}
            >
              <span className="f">{m.chips[k][0]}</span>
              <span className="s">{m.chips[k][1]}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

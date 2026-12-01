'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import { useApp } from '@/lib/app-context';
import { installPointer, pointer } from '@/lib/pointer';
import type { AnswerKey } from '@/lib/content';
import GemCanvas from './GemCanvas';
import PhotoCard from './PhotoCard';

const fd = (s: number) => ({ '--fd': `${s}s` }) as CSSProperties;

export default function Hero({ onAsk }: { onAsk: (k: AnswerKey) => void }) {
  const { m } = useApp();
  const tilt = useRef<HTMLDivElement>(null);

  // 3D tilt that follows the pointer
  useEffect(() => {
    installPointer();
    const el = tilt.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let rx = 0, ry = 0, raf = 0, visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);
    const loop = () => {
      if (visible) {
        const mx = pointer.x < 0 ? 0.5 : pointer.x / innerWidth;
        const my = pointer.y < 0 ? 0.5 : pointer.y / innerHeight;
        rx += (-(my - 0.5) * 18 - rx) * 0.08;
        ry += ((mx - 0.5) * 24 - ry) * 0.08;
        el.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);

  return (
    <section className="hero">
      <div>
        <p className="nm fade" style={fd(0.2)}>Ahmadjon Karimov</p>
        <p className="tl fade" style={fd(0.3)}>{m.hero.title}</p>
        <h1 className="hi">
          <span className="fade" style={fd(0.4)}>{m.hero.h[0]}</span>
          <span className="fade m" style={fd(0.6)}>{m.hero.h[1]}</span>
          <span className="fade m" style={fd(0.8)}>{m.hero.h[2]}</span>
        </h1>
        <p className="sub fade" style={fd(1)}>{m.hero.d}</p>
        <p className="stmt fade" style={fd(1.1)}>{m.hero.s}</p>
        <div className="row fade" style={fd(1.2)}>
          <button className="chip p" onClick={() => onAsk('proj')}>{m.hero.c1}</button>
          <button className="chip" onClick={() => onAsk('contact')}>{m.hero.c2}</button>
        </div>
      </div>
      <div className="vis fade" style={fd(0.3)}>
        <GemCanvas />
        <div className="tilt" ref={tilt}>
          <div className="plate" />
          <PhotoCard />
          <span className="fb fb1">{m.hero.b[0]}</span>
          <span className="fb fb2">{m.hero.b[1]}</span>
          <span className="fb fb3">{m.hero.b[2]}</span>
        </div>
      </div>
    </section>
  );
}

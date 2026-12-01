'use client';

import { useEffect, useRef } from 'react';
import { installPointer, pointer } from '@/lib/pointer';

/** Soft ring + dot that follow the mouse. Only on devices with a precise pointer and when motion is allowed. */
export default function CursorFollower() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    installPointer();
    const fine = matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const r = ring.current, d = dot.current;
    if (!fine || !r || !d) return;
    let cx = 0, cy = 0, shown = false, raf = 0;

    const over = (e: PointerEvent) => r.classList.toggle('big', !!(e.target as Element).closest?.('a,button,summary,.pj'));
    const leave = () => { r.classList.remove('on'); d.classList.remove('on'); shown = false; };
    const loop = () => {
      if (pointer.seen) {
        if (!shown) { cx = pointer.x; cy = pointer.y; shown = true; r.classList.add('on'); d.classList.add('on'); }
        cx += (pointer.x - cx) * 0.16;
        cy += (pointer.y - cy) * 0.16;
        r.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
        d.style.transform = `translate(${pointer.x}px,${pointer.y}px) translate(-50%,-50%)`;
      }
      raf = requestAnimationFrame(loop);
    };
    document.addEventListener('pointerover', over);
    document.addEventListener('mouseleave', leave);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); document.removeEventListener('pointerover', over); document.removeEventListener('mouseleave', leave); };
  }, []);

  return (
    <>
      <div className="ring" ref={ring} aria-hidden="true" />
      <div className="dot" ref={dot} aria-hidden="true" />
    </>
  );
}

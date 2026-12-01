'use client';

import { useEffect, useRef } from 'react';
import { installPointer, pointer } from '@/lib/pointer';
import { useApp } from '@/lib/app-context';

// A rotating wireframe icosahedron (two nested layers) drawn with plain canvas 2D math.
const PHI = (1 + Math.sqrt(5)) / 2;
const V: [number, number, number][] = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0], [0, -1, PHI], [0, 1, PHI],
  [0, -1, -PHI], [0, 1, -PHI], [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
];
const EDGES: [number, number][] = [];
for (let i = 0; i < V.length; i++) {
  for (let j = i + 1; j < V.length; j++) {
    const d = (V[i][0] - V[j][0]) ** 2 + (V[i][1] - V[j][1]) ** 2 + (V[i][2] - V[j][2]) ** 2;
    if (Math.abs(d - 4) < 0.01) EDGES.push([i, j]);
  }
}

export default function GemCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const redraw = useRef<() => void>(() => {});
  const { theme } = useApp();

  useEffect(() => {
    installPointer();
    const cv = ref.current;
    const g = cv?.getContext('2d');
    if (!cv || !g) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 1, H = 1, D = 1, ay = 0, ax = 0.5, raf = 0, visible = true;

    const draw = () => {
      const ac = getComputedStyle(document.documentElement).getPropertyValue('--ac').trim() || '#8BB8E8';
      g.clearRect(0, 0, W, H);
      g.strokeStyle = ac;
      g.fillStyle = ac;
      g.lineWidth = 1.4 * D;
      ([[1, 1], [0.52, -1.4]] as const).forEach(([scale, dir]) => {
        const cy = Math.cos(ay * dir), sy = Math.sin(ay * dir), cx = Math.cos(ax), sx = Math.sin(ax);
        const P = V.map(([x, y, z]) => {
          const X = x * cy + z * sy;
          let Z = -x * sy + z * cy;
          const Y = y * cx - Z * sx;
          Z = y * sx + Z * cx;
          const p = 7 / (7 + Z), k = Math.min(W, H) * 0.192 * scale;
          return [W / 2 + X * p * k, H / 2 + Y * p * k, Z] as const;
        });
        EDGES.forEach(([a, b]) => {
          const z = (P[a][2] + P[b][2]) / 2;
          g.globalAlpha = 0.2 + 0.6 * (1 - (z + 1.9) / 3.8);
          g.beginPath(); g.moveTo(P[a][0], P[a][1]); g.lineTo(P[b][0], P[b][1]); g.stroke();
        });
        P.forEach((q) => {
          g.globalAlpha = 0.35 + 0.6 * (1 - (q[2] + 1.9) / 3.8);
          g.beginPath(); g.arc(q[0], q[1], 2.4 * D, 0, Math.PI * 2); g.fill();
        });
      });
      g.globalAlpha = 1;
    };
    redraw.current = draw;

    const size = () => {
      D = Math.min(2, devicePixelRatio || 1);
      const r = cv.getBoundingClientRect();
      W = cv.width = Math.max(1, Math.round(r.width * D));
      H = cv.height = Math.max(1, Math.round(r.height * D));
      draw();
    };
    const loop = () => {
      if (visible) {
        const mx = pointer.x < 0 ? 0.5 : pointer.x / innerWidth;
        const my = pointer.y < 0 ? 0.5 : pointer.y / innerHeight;
        ay += 0.006 + (mx - 0.5) * 0.012;
        ax += (0.4 + (my - 0.5) * 0.9 - ax) * 0.05;
        draw();
      }
      raf = requestAnimationFrame(loop);
    };

    size();
    addEventListener('resize', size);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(cv);
    if (!reduce) raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); io.disconnect(); };
  }, []);

  // Repaint after a theme change (needed when animations are reduced).
  useEffect(() => {
    const id = setTimeout(() => redraw.current(), 80);
    return () => clearTimeout(id);
  }, [theme]);

  return <canvas ref={ref} className="gem" aria-hidden="true" />;
}

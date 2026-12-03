"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useReduced } from "@/components/motion/MotionProvider";
import { fitCanvas, useInView, useRaf } from "@/lib/hooks";
import { mulberry32 } from "@/lib/noise";

const ULTRA = "#6f6dff";
const NIGHT_INK = "#ece9f7";

/* 1 · Endless stair: an isometric Penrose-style staircase; the walker never arrives. */
export function EndlessStair() {
  const reduced = useReduced();
  const [ref, inView] = useInView<HTMLDivElement>();
  const [step, setStep] = useState(0);
  useRaf((t) => setStep(Math.floor(t * 2.5) % 16), inView && !reduced);
  // The hero's trick again: each lap drifts toward the viewer by exactly as much as it climbs,
  // so in isometric projection step 16 lands on step 0. Up forever, never higher.
  const A = 10; // screen-y per unit of (x + z)
  const B = 14; // screen-y per unit of height
  const pts = useMemo(() => {
    const out: { x: number; z: number; h: number; i: number }[] = [];
    const flights: [number, number, number][] = [[1, 0, 6], [0, 1, 6], [-1, 0, 2], [0, -1, 2]];
    const rise = A / (2 * B);
    let x = 0;
    let z = 0;
    let i = 0;
    for (const [dx, dz, n] of flights) {
      for (let s = 0; s < n; s++) {
        out.push({ x, z, h: i * rise, i });
        x += dx;
        z += dz;
        i++;
      }
    }
    return out.sort((p, q) => p.x + p.z - (q.x + q.z) || p.i - q.i);
  }, []);
  const iso = (x: number, z: number, h: number) => [100 + (x - z) * 16, 22 + (x + z) * A - h * B] as const;
  return (
    <div ref={ref} className="h-full w-full">
      <svg viewBox="0 0 200 160" className="h-full w-full" aria-hidden>
        {pts.map(({ x, z, h, i }) => {
          const [cx, cy] = iso(x, z, h);
          return (
            <g key={i}>
              <polygon points={`${cx},${cy} ${cx + 16},${cy + 10} ${cx},${cy + 20} ${cx - 16},${cy + 10}`} fill={i === step ? ULTRA : "#26243a"} stroke={NIGHT_INK} strokeOpacity="0.5" strokeWidth="0.6" />
              <polygon points={`${cx - 16},${cy + 10} ${cx},${cy + 20} ${cx},${cy + 30} ${cx - 16},${cy + 20}`} fill="#15141f" stroke={NIGHT_INK} strokeOpacity="0.3" strokeWidth="0.5" />
              <polygon points={`${cx},${cy + 20} ${cx + 16},${cy + 10} ${cx + 16},${cy + 20} ${cx},${cy + 30}`} fill="#1d1c2c" stroke={NIGHT_INK} strokeOpacity="0.3" strokeWidth="0.5" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* 2 · Type gravity: letters fall, collide with the floor and each other, and pile up. */
export function TypeGravity() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const bodies = useRef<{ ch: string; x: number; y: number; vx: number; vy: number; r: number; a: number; va: number }[]>([]);
  const [ref, inView] = useInView<HTMLDivElement>();
  const reduced = useReduced();
  const drop = (x?: number) => {
    const c = canvas.current;
    if (!c) return;
    const word = "IMPOSSIBLE";
    const rand = mulberry32(bodies.current.length + 1);
    for (const ch of word) {
      bodies.current.push({ ch, x: x ?? 20 + rand() * (c.clientWidth - 40), y: -20 - rand() * 120, vx: (rand() - 0.5) * 60, vy: 0, r: 15, a: 0, va: (rand() - 0.5) * 4 });
    }
    if (bodies.current.length > 90) bodies.current.splice(0, bodies.current.length - 90);
  };
  useEffect(() => {
    drop();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const paint = (dt: number) => {
    const c = canvas.current;
    if (!c) return;
    const [w, h, dpr] = fitCanvas(c);
    const ctx = c.getContext("2d")!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const B = bodies.current;
    for (const b of B) {
      b.vy += 900 * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.a += b.va * dt;
      if (b.y > h - b.r) {
        b.y = h - b.r;
        b.vy *= -0.3;
        b.vx *= 0.8;
        b.va *= 0.6;
      }
      if (b.x < b.r || b.x > w - b.r) b.vx *= -0.6;
      b.x = Math.max(b.r, Math.min(w - b.r, b.x));
    }
    for (let i = 0; i < B.length; i++)
      for (let j = i + 1; j < B.length; j++) {
        const a = B[i];
        const b = B[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.hypot(dx, dy) || 1;
        const o = a.r + b.r - d;
        if (o > 0) {
          const nx = dx / d;
          const ny = dy / d;
          a.x -= (nx * o) / 2;
          a.y -= (ny * o) / 2;
          b.x += (nx * o) / 2;
          b.y += (ny * o) / 2;
          const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (rv < 0) {
            a.vx += nx * rv * 0.5;
            a.vy += ny * rv * 0.5;
            b.vx -= nx * rv * 0.5;
            b.vy -= ny * rv * 0.5;
          }
        }
      }
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `800 30px ${getComputedStyle(document.documentElement).getPropertyValue("--font-anybody") || "sans-serif"}`;
    B.forEach((b, i) => {
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.a);
      ctx.fillStyle = i % 10 === 0 ? ULTRA : NIGHT_INK;
      ctx.fillText(b.ch, 0, 2);
      ctx.restore();
    });
  };
  useRaf((_, dt) => paint(dt), inView);
  useEffect(() => {
    if (reduced) for (let k = 0; k < 240; k++) paint(1 / 60);
  }, [reduced]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div ref={ref} className="h-full w-full">
      <canvas
        ref={canvas}
        className="h-full w-full cursor-pointer"
        onClick={(e) => drop(e.clientX - e.currentTarget.getBoundingClientRect().left)}
        aria-label="Click to drop more letters"
        role="img"
      />
    </div>
  );
}

/* 3 · Moiré field: two line grids; the top one follows the pointer. */
export function Moire() {
  const [a, setA] = useState(4);
  return (
    <div
      className="h-full w-full"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setA(((e.clientX - r.left) / r.width - 0.5) * 16);
      }}
    >
      <svg viewBox="0 0 200 160" className="h-full w-full" aria-hidden>
        <defs>
          <pattern id="mo" width="4" height="4" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="4" stroke={NIGHT_INK} strokeWidth="1.6" />
          </pattern>
        </defs>
        <rect x="-50" y="-50" width="300" height="260" fill="url(#mo)" />
        <rect x="-50" y="-50" width="300" height="260" fill="url(#mo)" transform={`rotate(${a} 100 80)`} opacity="0.9" />
        <circle cx="100" cy="80" r="30" fill="none" stroke={ULTRA} strokeWidth="2" />
      </svg>
    </div>
  );
}

/* 4 · Sightlines: every point on a grid turns to look at you. */
export function Sightlines() {
  const [p, setP] = useState({ x: 140, y: 40 });
  const grid = useMemo(() => {
    const g: [number, number][] = [];
    for (let y = 10; y < 160; y += 16) for (let x = 10; x < 200; x += 16) g.push([x, y]);
    return g;
  }, []);
  return (
    <div
      className="h-full w-full"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setP({ x: ((e.clientX - r.left) / r.width) * 200, y: ((e.clientY - r.top) / r.height) * 160 });
      }}
    >
      <svg viewBox="0 0 200 160" className="h-full w-full" aria-hidden>
        {grid.map(([x, y]) => {
          const a = Math.atan2(p.y - y, p.x - x);
          const d = Math.hypot(p.x - x, p.y - y);
          const L = Math.min(7, 2 + d * 0.05);
          return <line key={`${x}${y}`} x1={x} y1={y} x2={x + Math.cos(a) * L} y2={y + Math.sin(a) * L} stroke={d < 30 ? ULTRA : NIGHT_INK} strokeWidth="1.2" strokeLinecap="round" />;
        })}
        <circle cx={p.x} cy={p.y} r="3" fill={ULTRA} />
      </svg>
    </div>
  );
}

/* 5 · Isometric city generator. */
export function IsoCity() {
  const [seed, setSeed] = useState(7);
  const blocks = useMemo(() => {
    const r = mulberry32(seed);
    const out: { x: number; z: number; h: number; c: string }[] = [];
    for (let x = 0; x < 6; x++) for (let z = 0; z < 6; z++) if (r() > 0.22) out.push({ x, z, h: 1 + Math.floor(r() * r() * 7), c: r() > 0.9 ? ULTRA : "#2a2840" });
    return out.sort((a, b) => a.x + a.z - (b.x + b.z));
  }, [seed]);
  const iso = (x: number, z: number, h: number) => [100 + (x - z) * 14, 40 + (x + z) * 8 - h * 9];
  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 200 160" className="h-full w-full" aria-hidden>
        {blocks.map((b, i) => {
          const [tx, ty] = iso(b.x, b.z, b.h);
          const [bx, by] = iso(b.x, b.z, 0);
          return (
            <g key={i} stroke={NIGHT_INK} strokeOpacity="0.45" strokeWidth="0.5">
              <polygon points={`${tx - 12},${ty + 7} ${tx},${ty + 14} ${bx},${by + 14} ${bx - 12},${by + 7}`} fill="#1b1a2b" />
              <polygon points={`${tx},${ty + 14} ${tx + 12},${ty + 7} ${bx + 12},${by + 7} ${bx},${by + 14}`} fill="#121120" />
              <polygon points={`${tx},${ty} ${tx + 12},${ty + 7} ${tx},${ty + 14} ${tx - 12},${ty + 7}`} fill={b.c} />
            </g>
          );
        })}
      </svg>
      <button type="button" onClick={() => setSeed((s) => s + 1)} className="label absolute bottom-2 right-2 border border-night-ink/50 px-2 py-1 hover:bg-night-ink hover:text-night">
        New city ({seed})
      </button>
    </div>
  );
}

/* 6 · Unfinished: colour that sounds. Each swatch plays its hue as a pitch (only when clicked). */
export function ColourSound() {
  const ctx = useRef<AudioContext | null>(null);
  const hues = [0, 30, 55, 120, 190, 230, 275, 320];
  const play = (h: number) => {
    try {
      ctx.current ??= new AudioContext();
      const a = ctx.current;
      const o = a.createOscillator();
      const g = a.createGain();
      o.type = "sine";
      o.frequency.value = 220 * Math.pow(2, h / 360 * 2);
      g.gain.setValueAtTime(0.0001, a.currentTime);
      g.gain.exponentialRampToValueAtTime(0.18, a.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + 0.9);
      o.connect(g).connect(a.destination);
      o.start();
      o.stop(a.currentTime + 1);
    } catch {}
  };
  return (
    <div className="grid h-full w-full grid-cols-4 gap-1.5 p-2">
      {hues.map((h) => (
        <button key={h} type="button" onClick={() => play(h)} aria-label={`Play hue ${h} degrees`} className="rounded-sm transition-transform hover:-translate-y-1 active:scale-95" style={{ background: `hsl(${h} 70% 55%)` }} />
      ))}
    </div>
  );
}

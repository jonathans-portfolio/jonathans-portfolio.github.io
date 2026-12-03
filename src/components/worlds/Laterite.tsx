"use client";

import { useEffect, useRef, useState } from "react";
import { useReduced } from "@/components/motion/MotionProvider";
import { PlayToggle } from "@/components/motion/PlayToggle";
import { fitCanvas, useInView, useRaf } from "@/lib/hooks";
import { createNoise2D, mulberry32 } from "@/lib/noise";

const LOOP = 24;
const PHASES = [
  { name: "Drift", until: 7 },
  { name: "Gather", until: 13 },
  { name: "Hold", until: 17 },
  { name: "Erode", until: 24 },
];
const COLORS = ["#c4572e", "#d9733f", "#f0b48a", "#8e3a1c", "#e89a63"];

/** Red laterite dust in a curl-noise flow field: drifts, gathers into a sun, holds, erodes. */
export default function Laterite() {
  const reduced = useReduced();
  const [playing, setPlaying] = useState(!reduced);
  const canvas = useRef<HTMLCanvasElement>(null);
  const sim = useRef<{ x: Float32Array; y: Float32Array; vx: Float32Array; vy: Float32Array; tx: Float32Array; ty: Float32Array; c: Uint8Array; n: number } | null>(null);
  const clock = useRef(0);
  const pointer = useRef({ x: -9999, y: -9999 });
  const [phase, setPhase] = useState("Drift");
  const bar = useRef<HTMLSpanElement>(null);
  const [wrap, inView] = useInView<HTMLDivElement>();
  const noise = useRef(createNoise2D(11));

  useEffect(() => setPlaying(!reduced), [reduced]);

  const init = (w: number, h: number) => {
    const n = w < 700 ? 3200 : 6000;
    const rand = mulberry32(5);
    const s = { x: new Float32Array(n), y: new Float32Array(n), vx: new Float32Array(n), vy: new Float32Array(n), tx: new Float32Array(n), ty: new Float32Array(n), c: new Uint8Array(n), n };
    const R = Math.min(w, h) * 0.26;
    for (let i = 0; i < n; i++) {
      s.x[i] = rand() * w;
      s.y[i] = rand() * h;
      // targets: a filled sun disc, denser at the rim
      const a = rand() * Math.PI * 2;
      const r = R * Math.sqrt(rand()) * (rand() < 0.35 ? 1 : 0.98 + rand() * 0.04);
      s.tx[i] = w * 0.5 + Math.cos(a) * r;
      s.ty[i] = h * 0.48 + Math.sin(a) * r;
      s.c[i] = Math.floor(rand() * COLORS.length);
    }
    sim.current = s;
  };

  const step = (ctx: CanvasRenderingContext2D, w: number, h: number, dt: number) => {
    const s = sim.current!;
    const t = clock.current % LOOP;
    const nz = noise.current;
    const gather = t > 7 && t < 17 ? Math.min(1, (t - 7) / 4) : 0;
    const erode = t >= 17 ? (t - 17) / 7 : 0;
    ctx.fillStyle = `rgba(20,12,8,${erode > 0 ? 0.12 : 0.09})`;
    ctx.fillRect(0, 0, w, h);
    const eps = 0.0025;
    const sc = 0.0022;
    const tt = clock.current * 0.05;
    for (let k = 0; k < COLORS.length; k++) {
      ctx.fillStyle = COLORS[k];
      for (let i = k; i < s.n; i += COLORS.length) {
        const x = s.x[i];
        const y = s.y[i];
        // curl of a noise potential
        const n1 = nz(x * sc, (y + eps / sc) * sc + tt);
        const n2 = nz(x * sc, (y - eps / sc) * sc + tt);
        const n3 = nz((x + eps / sc) * sc, y * sc + tt);
        const n4 = nz((x - eps / sc) * sc, y * sc + tt);
        let fx = (n1 - n2) * 60;
        let fy = -(n3 - n4) * 60;
        if (gather > 0) {
          fx = fx * (1 - gather) + (s.tx[i] - x) * 2.2 * gather;
          fy = fy * (1 - gather) + (s.ty[i] - y) * 2.2 * gather;
        }
        if (erode > 0) {
          fx += 60 + erode * 120 * (0.5 + nz(y * 0.01, tt));
          fy += -10 * erode;
        }
        const dx = x - pointer.current.x;
        const dy = y - pointer.current.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 9000) {
          const f = (9000 - d2) / 9000;
          fx += (dx / Math.sqrt(d2 + 1)) * 400 * f;
          fy += (dy / Math.sqrt(d2 + 1)) * 400 * f;
        }
        s.vx[i] = s.vx[i] * 0.86 + fx * dt;
        s.vy[i] = s.vy[i] * 0.86 + fy * dt;
        s.x[i] += s.vx[i] * dt * 6;
        s.y[i] += s.vy[i] * dt * 6;
        if (s.x[i] > w + 4) s.x[i] = -4;
        if (s.x[i] < -4) s.x[i] = w + 4;
        if (s.y[i] > h + 4) s.y[i] = -4;
        if (s.y[i] < -4) s.y[i] = h + 4;
        ctx.fillRect(s.x[i], s.y[i], 1.4, 1.4);
      }
    }
    if (bar.current) bar.current.style.transform = `scaleX(${t / LOOP})`;
    const ph = PHASES.find((p) => t < p.until)!.name;
    setPhase((old) => (old === ph ? old : ph));
  };

  // first frame / still frame: simulate to the Hold phase so the still is the sun
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    const [w, h, dpr] = fitCanvas(c);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    init(w, h);
    ctx.fillStyle = "#140c08";
    ctx.fillRect(0, 0, w, h);
    clock.current = reduced ? 9 : 6.2;
    for (let k = 0; k < (reduced ? 220 : 40); k++) {
      clock.current += 1 / 30;
      step(ctx, w, h, 1 / 30);
    }
  }, [reduced]); // eslint-disable-line react-hooks/exhaustive-deps

  useRaf((_, dt) => {
    const c = canvas.current;
    if (!c || !sim.current) return;
    const ctx = c.getContext("2d")!;
    const [w, h, dpr] = fitCanvas(c);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    clock.current += dt;
    step(ctx, w, h, dt);
  }, playing && inView);

  return (
    <div className="bg-[#140c08] text-[#f0b48a]">
      <section
        ref={wrap}
        aria-labelledby="work-title"
        className="relative h-[100svh] min-h-[560px] overflow-hidden"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          pointer.current = { x: e.clientX - r.left, y: e.clientY - r.top };
        }}
        onPointerLeave={() => (pointer.current = { x: -9999, y: -9999 })}
      >
        <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden />
        <div className="shell absolute inset-x-0 top-8 flex items-start justify-between">
          <div>
            <p aria-hidden="true" className="label mt-2 text-[length:var(--step-1)] tracking-[0.3em] text-[#f0b48a]">LATERITE</p>
          </div>
          <PlayToggle playing={playing} onToggle={() => setPlaying((p) => !p)} label="dust" />
        </div>
        <div className="shell absolute inset-x-0 bottom-6">
          <div className="flex items-end justify-between gap-4">
            <p className="label" aria-live="polite">
              Phase: <span className="text-[#f3efe6]">{phase}</span>
            </p>
            <p className="label tabular-nums text-[#f0b48a]/60">{sim.current?.n ?? 6000} particles · loop {LOOP}s · move your pointer through the dust</p>
          </div>
          <div className="mt-2 grid grid-cols-[7fr_6fr_4fr_7fr] gap-1" aria-hidden>
            {PHASES.map((p) => (
              <span key={p.name} className={`label border-t pt-1 text-[10px] ${phase === p.name ? "border-[#f3efe6] text-[#f3efe6]" : "border-[#f0b48a]/30 text-[#f0b48a]/50"}`}>{p.name}</span>
            ))}
          </div>
          <span className="mt-1 block h-px w-full bg-[#f0b48a]/20">
            <span ref={bar} className="block h-px origin-left bg-[#f3efe6]" style={{ transform: "scaleX(0)" }} />
          </span>
        </div>
      </section>
      <section className="shell grid-12 gap-y-8 py-[var(--s-9)]">
        <h2 className="col-span-12 font-serif text-[length:var(--step-3)] italic leading-tight text-[#f3efe6] md:col-span-6">
          Earth buildings are made by weather as much as by hands.
        </h2>
        <div className="col-span-12 space-y-4 text-[1.02rem] leading-relaxed text-[#f0b48a]/80 md:col-span-5 md:col-start-8">
          <p>Laterite is the red earth of tropical roads, and a building material across the tropics. This loop is an ident for a fictional architecture biennale about building with earth.</p>
          <p>Every grain follows the curl of a noise field, so the dust never clumps the same way twice. For a few seconds it agrees to be a sun, and then the wind takes it apart again.</p>
        </div>
      </section>
    </div>
  );
}

"use client";

import { archivo } from "@/fonts/archivo";
import { useEffect, useMemo, useRef, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { useReduced } from "@/components/motion/MotionProvider";
import { createNoise2D, isolines } from "@/lib/noise";
import { shake } from "@/components/motion/effects";

const BLACK = "#0f0e0c";
const ORANGE = "#ff6a1a";
const PAPER = "#f3efe6";

// seven hills (normalised x, y, height, spread), an invented city of seven hills
const HILLS = [
  { n: "North Hill", x: 0.1, y: 0.42, h: 0.8, s: 0.11 },
  { n: "Mill Hill", x: 0.24, y: 0.62, h: 0.9, s: 0.1 },
  { n: "Church Hill", x: 0.36, y: 0.34, h: 1.0, s: 0.12 },
  { n: "Tower Hill", x: 0.5, y: 0.56, h: 1.15, s: 0.11 },
  { n: "Mosque Hill", x: 0.64, y: 0.38, h: 0.85, s: 0.1 },
  { n: "Old Town", x: 0.77, y: 0.6, h: 0.95, s: 0.09 },
  { n: "Signal Hill", x: 0.9, y: 0.4, h: 1.05, s: 0.1 },
];

const SHOTS = [
  { tc: "05:40:00", place: "North Hill", line: "The city is still asleep." },
  { tc: "05:52:14", place: "Church Hill", line: "Every hill is a question." },
  { tc: "06:03:40", place: "Tower Hill", line: "Your stride is the answer." },
  { tc: "06:15:02", place: "Old Town", line: "Seven hills." },
  { tc: "06:21:37", place: "Signal Hill", line: "One stride." },
];

function useTerrain() {
  return useMemo(() => {
    const cols = 120;
    const rows = 72;
    const noise = createNoise2D(7);
    const field = new Float32Array(cols * rows);
    const height = (u: number, v: number) => {
      let z = 0;
      for (const h of HILLS) {
        const dx = (u - h.x) * 1.6;
        const dy = v - h.y;
        z += h.h * Math.exp(-(dx * dx + dy * dy) / (h.s * h.s));
      }
      return z + 0.09 * noise(u * 6, v * 6) + 0.04 * noise(u * 17, v * 17);
    };
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) field[y * cols + x] = height(x / (cols - 1), y / (rows - 1));
    const levels: { d: string; lv: number }[] = [];
    for (let lv = 0.08; lv < 1.25; lv += 0.075) {
      const s = isolines(field, cols, rows, lv);
      let d = "";
      for (let i = 0; i < s.length; i += 4) d += `M${(s[i] * 10).toFixed(1)} ${(s[i + 1] * 10).toFixed(1)}L${(s[i + 2] * 10).toFixed(1)} ${(s[i + 3] * 10).toFixed(1)}`;
      levels.push({ d, lv });
    }
    // elevation profile along the dawn route
    const profile: number[] = [];
    for (let i = 0; i <= 200; i++) {
      const u = i / 200;
      const v = 0.48 + 0.12 * Math.sin(u * Math.PI * 7);
      profile.push(height(u, v));
    }
    return { levels, profile, w: (cols - 1) * 10, h: (rows - 1) * 10 };
  }, []);
}

function ContourFrame({ p, terrain, still = false }: { p: number; terrain: ReturnType<typeof useTerrain>; still?: boolean }) {
  const scale = 1.05 + p * 0.9;
  const tx = -p * 0.42 * terrain.w;
  const summit = p > 0.42 && p < 0.62;
  return (
    <svg viewBox={`0 0 ${terrain.w} ${terrain.h}`} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <g style={{ transform: `translate(${tx * 0.6}px, 0) scale(${scale})`, transformOrigin: "20% 50%", transition: still ? "none" : undefined }}>
        {terrain.levels.map((l, i) => (
          <path
            key={i}
            d={l.d}
            fill="none"
            stroke={summit && l.lv > 0.9 ? ORANGE : i % 4 === 0 ? ORANGE : PAPER}
            strokeOpacity={i % 4 === 0 ? 0.95 : 0.32}
            strokeWidth={i % 4 === 0 ? 1.4 : 0.8}
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={still ? 0 : Math.max(0, 1 - Math.min(1, p * 4.5 - i * 0.04))}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>
    </svg>
  );
}

export default function SevenHills() {
  const reduced = useReduced();
  const terrain = useTerrain();
  const film = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const lastShot = useRef(0);

  useEffect(() => {
    if (reduced || !film.current) return;
    const st = ScrollTrigger.create({
      trigger: film.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (s) => setP(s.progress),
    });
    return () => st.kill();
  }, [reduced]);

  const shot = Math.min(4, Math.floor(p * 5));
  useEffect(() => {
    if (shot !== lastShot.current) shake(frame.current, 7);
    lastShot.current = shot;
  }, [shot]);
  const km = (p * 10.4).toFixed(2);
  const prof = terrain.profile;
  const idx = Math.round(p * (prof.length - 1));
  const slope = (prof[Math.min(prof.length - 1, idx + 2)] - prof[Math.max(0, idx - 2)]) * 40;
  const paceS = Math.round(300 + slope * 45);
  const pace = `${Math.floor(paceS / 60)}:${String(Math.abs(paceS % 60)).padStart(2, "0")}`;
  const profD = prof.map((z, i) => `${i === 0 ? "M" : "L"}${(i / (prof.length - 1)) * 1000} ${110 - z * 80}`).join("");

  return (
    <div className={`${archivo.className} bg-[#0f0e0c] text-[#f3efe6]`}>
      {/* Title card */}

      {/* The film */}
      {reduced ? (
        <section aria-label="Film, as five stills" className="shell grid gap-6 pb-20">
          {SHOTS.map((s, i) => (
            <figure key={s.tc} className="relative aspect-[21/9] overflow-hidden border border-[#f3efe6]/15">
              <ContourFrame p={(i + 0.5) / 5} terrain={terrain} still />
              <figcaption className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <span className="text-[length:clamp(1.6rem,4.6vw,4.6rem)] font-black italic uppercase leading-[0.9]" style={{ fontVariationSettings: '"wdth" 112' }}>{s.line}</span>
                <span className="label shrink-0 text-[#ff6a1a]">Shot {i + 1} · {s.place}</span>
              </figcaption>
            </figure>
          ))}
        </section>
      ) : (
        <section ref={film} aria-label="Film: scroll to play" className="relative h-[520vh]">
          <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
            <div className="h-[9svh] shrink-0 bg-black" aria-hidden />
            <div ref={frame} className="relative flex-1 overflow-hidden">
              <ContourFrame p={p} terrain={terrain} />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.65))]" aria-hidden />
              <div className="shell absolute inset-x-0 bottom-6 sm:bottom-10">
                <p key={shot} className="animate-[shotIn_700ms_cubic-bezier(0.2,0.8,0.2,1)] text-[length:clamp(2.2rem,7.4vw,8rem)] font-black italic uppercase leading-[0.85] tracking-[-0.02em]" style={{ fontVariationSettings: '"wdth" 118' }}>
                  {SHOTS[shot].line}
                </p>
              </div>
              <div className="label absolute left-[var(--margin)] top-4 flex gap-5 text-[#f3efe6]/70">
                <span className="text-[#ff6a1a]">● REC</span>
                <span className="tabular-nums">TC {SHOTS[shot].tc}</span>
                <span>Shot {shot + 1}/5 · {SHOTS[shot].place}</span>
              </div>
              <div className="absolute right-[var(--margin)] top-4 text-right">
                <p className="label text-[#f3efe6]/60">Pace</p>
                <p className="text-[length:clamp(2rem,4vw,3.6rem)] font-black italic tabular-nums leading-none" style={{ fontVariationSettings: '"wdth" 100' }}>
                  {pace}
                  <span className="text-[0.4em] not-italic"> /km</span>
                </p>
                <p className="label mt-1 tabular-nums text-[#f3efe6]/60">{km} km</p>
              </div>
            </div>
            {/* elevation profile = the timeline */}
            <div className="relative h-[14svh] min-h-[90px] shrink-0 bg-black">
              <svg viewBox="0 0 1000 120" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
                <path d={`${profD}L1000 120L0 120Z`} fill="#ff6a1a" fillOpacity="0.12" />
                <path d={profD} fill="none" stroke="#f3efe6" strokeOpacity="0.5" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
                <clipPath id="sh-clip">
                  <rect x="0" y="0" width={p * 1000} height="120" />
                </clipPath>
                <path d={profD} fill="none" stroke="#ff6a1a" strokeWidth="2.4" clipPath="url(#sh-clip)" vectorEffect="non-scaling-stroke" />
                <line x1={p * 1000} x2={p * 1000} y1="0" y2="120" stroke="#ff6a1a" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              </svg>
              <p className="label absolute bottom-2 left-[var(--margin)] text-[#f3efe6]/60">Elevation profile · the film&rsquo;s timeline</p>
              <p className="label absolute bottom-2 right-[var(--margin)] text-[#f3efe6]/60">1,190 → 1,310 m</p>
            </div>
          </div>
        </section>
      )}

      {/* OOH + social */}
      <section aria-labelledby="sh-ooh" className="shell py-[var(--s-10)]">
        <div className="grid-12 items-end">
          <h2 id="sh-ooh" className="col-span-12 text-[length:clamp(2rem,5vw,4.5rem)] font-black italic uppercase leading-[0.9] md:col-span-6" style={{ fontVariationSettings: '"wdth" 110' }}>
            Out of home: <span className="text-[#ff6a1a]">a billboard for each hill</span>
          </h2>
          <p className="col-span-12 mt-4 max-w-[46ch] text-[#f3efe6]/70 md:col-span-5 md:col-start-8">
            Each hill gets its own board, placed at its own foot and printed with its own contours and gradient. The copy states the climb, so every board is a dare.
          </p>
        </div>
        <Billboard terrain={terrain} />
        <div className="mt-[var(--s-9)]">
          <p className="label mb-4 text-[#f3efe6]/60">Social · 9:16 · three frames posted at 05:40, 06:03 and 06:21</p>
          <div className="grid grid-cols-3 gap-3 sm:gap-6">
            {[
              { k: "05:40", l: "Still asleep?", s: 0.1 },
              { k: "06:03", l: "Tower Hill. 9%.", s: 0.5 },
              { k: "06:21", l: "Seven down.", s: 0.92 },
            ].map((f) => (
              <figure key={f.k} className="relative aspect-[9/16] overflow-hidden rounded-[14px] border border-[#f3efe6]/15 bg-black">
                <ContourFrame p={f.s} terrain={terrain} still />
                <figcaption className="absolute inset-x-3 bottom-4">
                  <span className="label block text-[#ff6a1a]">{f.k}</span>
                  <span className="block text-[length:clamp(1rem,3.4vw,2.4rem)] font-black italic uppercase leading-[0.9]" style={{ fontVariationSettings: '"wdth" 105' }}>{f.l}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <style>{`@keyframes shotIn{from{opacity:0;transform:translateY(24px) skewX(-8deg)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}

function Billboard({ terrain }: { terrain: ReturnType<typeof useTerrain> }) {
  return (
    <figure className="mt-[var(--s-8)]">
      <div className="relative mx-auto aspect-[16/9] w-full overflow-hidden bg-[linear-gradient(180deg,#1b1a18_0%,#2a1d14_62%,#0f0e0c_62%)]">
        {/* dawn street: horizon, poles, board in one-point perspective */}
        <svg viewBox="0 0 1600 900" className="absolute inset-0 h-full w-full" aria-hidden>
          <path d="M0 640 L1600 560 L1600 900 L0 900 Z" fill="#0f0e0c" />
          <path d="M700 900 L860 580 L900 580 L1300 900 Z" fill="#191816" />
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={i} x1={880 + i * 0} y1={600 + i * 60} x2={880} y2={630 + i * 60} stroke="#f3efe6" strokeOpacity="0.3" strokeWidth={2 + i * 2} />
          ))}
          <rect x="310" y="430" width="14" height="330" fill="#25231f" />
          <rect x="700" y="400" width="14" height="350" fill="#25231f" />
          <g transform="translate(220 140) skewY(-3)">
            <rect width="600" height="300" fill="#0f0e0c" stroke="#3a3833" strokeWidth="6" />
          </g>
        </svg>
        <div className="absolute left-[13.75%] top-[15.5%] h-[33.4%] w-[37.5%] overflow-hidden [transform:skewY(-3deg)]">
          <ContourFrame p={0.55} terrain={terrain} still />
          <p className="absolute bottom-[8%] left-[5%] text-[length:clamp(0.9rem,2.6vw,2.6rem)] font-black italic uppercase leading-[0.85]" style={{ fontVariationSettings: '"wdth" 120' }}>
            Tower Hill
            <br />
            <span className="text-[#ff6a1a]">9% · go on.</span>
          </p>
        </div>
        <div className="absolute right-[6%] top-[12%] h-[34%] w-[28%] rounded-full bg-[radial-gradient(circle,#ff6a1a_0%,rgba(255,106,26,0.25)_38%,transparent_70%)] opacity-70" aria-hidden />
      </div>
      <figcaption className="label mt-3 flex justify-between text-[#f3efe6]/60">
        <span>OOH · 48-sheet at the foot of Tower Hill</span>
        <span>Rendered in code</span>
      </figcaption>
    </figure>
  );
}

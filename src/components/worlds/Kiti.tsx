"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { useReduced } from "@/components/motion/MotionProvider";
import { Blueprint } from "@/components/motion/effects";

type V3 = [number, number, number];
type PartDef = { id: string; name: string; min: V3; max: V3; from: V3; sheet: [number, number, number, number] };

// dimensions in decimetres; sheet coordinates in mm on a 1220 × 1220 board
const PARTS: PartDef[] = [
  { id: "A", name: "Side panel, left", min: [0, 0, 0], max: [0.18, 8, 5], from: [-6, 0, 0], sheet: [40, 40, 500, 800] },
  { id: "B", name: "Side panel, right", min: [4.2, 0, 0], max: [4.38, 8, 5], from: [6, 0, 0], sheet: [580, 40, 500, 800] },
  { id: "C", name: "Seat", min: [0.18, 4, 0], max: [4.2, 4.18, 4.8], from: [0, 6, 0], sheet: [40, 880, 480, 300] },
  { id: "D", name: "Back", min: [0.18, 4.6, 4.55], max: [4.2, 7.6, 4.73], from: [0, 0, 6], sheet: [560, 880, 420, 300] },
  { id: "E", name: "Front stretcher", min: [0.18, 1, 0.25], max: [4.2, 1.6, 0.43], from: [0, 0, -6], sheet: [1100, 40, 80, 420] },
  { id: "F", name: "Wedge, left", min: [-0.32, 1, 0.2], max: [0, 1.6, 0.5], from: [-3, 0, 0], sheet: [1100, 500, 80, 60] },
  { id: "G", name: "Wedge, right", min: [4.38, 1, 0.2], max: [4.7, 1.6, 0.5], from: [3, 0, 0], sheet: [1100, 600, 80, 60] },
];

const C30 = Math.cos(Math.PI / 6);
const S30 = 0.5;
const proj = ([x, y, z]: V3) => [(x - z) * C30 * 40, (x + z) * S30 * 40 - y * 40] as const;
const ease = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : 1 - Math.pow(1 - t, 3));

function boxFaces(min: V3, max: V3) {
  const [x0, y0, z0] = min;
  const [x1, y1, z1] = max;
  const poly = (pts: V3[]) => pts.map((p) => proj(p).join(",")).join(" ");
  return {
    top: poly([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]),
    right: poly([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]]),
    front: poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]),
  };
}

export default function Kiti() {
  const reduced = useReduced();
  const wrap = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(reduced ? 1 : 0);

  useEffect(() => {
    if (reduced) {
      setP(1);
      return;
    }
    if (!wrap.current) return;
    const st = ScrollTrigger.create({ trigger: wrap.current, start: "top top", end: "bottom bottom", onUpdate: (s) => setP(s.progress) });
    return () => st.kill();
  }, [reduced]);

  // 0 → 0.3: parts lift from the sheet · 0.3 → 1: they slot in one by one
  const lift = ease(p / 0.3);
  const per = 0.7 / PARTS.length;
  const placed = PARTS.map((_, i) => ease((p - 0.3 - i * per) / per));
  const current = placed.findIndex((v) => v < 1);

  const order = [...PARTS.keys()].sort((a, b) => {
    const ca = PARTS[a].min[0] + PARTS[a].min[2] + PARTS[a].max[1] * 0.2;
    const cb = PARTS[b].min[0] + PARTS[b].min[2] + PARTS[b].max[1] * 0.2;
    return ca - cb;
  });

  return (
    <div className="bg-[#e9dcc3] text-[#3b2f25]">

      <section ref={wrap} aria-label="Assembly sequence, scroll to build" className={reduced ? "" : "relative h-[360vh]"}>
        <div className={`${reduced ? "" : "sticky top-0 h-[100svh]"} grid overflow-hidden lg:grid-cols-[1fr_1.4fr]`}>
          {/* nesting sheet */}
          <div className="relative flex flex-col justify-center border-[#3b2f25]/30 p-[var(--margin)] lg:border-r">
            <p className="label mb-3 text-[#3b2f25]/60">Sheet 1 of 1 · 18 mm birch ply · nesting diagram</p>
            <Blueprint>
            <svg viewBox="0 0 1220 1220" className="max-h-[40vh] w-full lg:max-h-[70vh]" role="img" aria-label="Nesting diagram: seven parts on one plywood sheet">
              <rect x="0" y="0" width="1220" height="1220" fill="#f1e5cc" stroke="#3b2f25" strokeWidth="3" />
              {PARTS.map((pt, i) => {
                const [x, y, w, h] = pt.sheet;
                const gone = lift > 0 && placed[i] > 0;
                return (
                  <g key={pt.id} opacity={gone ? 0.18 : 1} style={{ transition: "opacity 300ms" }}>
                    <rect x={x} y={y} width={w} height={h} fill={i === current ? "#2d2be6" : "#e2cfa9"} fillOpacity={i === current ? 0.18 : 1} stroke="#3b2f25" strokeWidth="2.4" strokeDasharray={gone ? "10 8" : undefined} />
                    <text x={x + w / 2} y={y + h / 2} textAnchor="middle" dominantBaseline="middle" fontSize={Math.min(w, h) > 100 ? 64 : 34} className="f-mono" fill="#3b2f25">
                      {pt.id}
                    </text>
                  </g>
                );
              })}
            </svg>
            </Blueprint>
            <p className="label mt-3 tabular-nums text-[#3b2f25]/60">Yield {Math.round((PARTS.reduce((a, pt) => a + pt.sheet[2] * pt.sheet[3], 0) / (1220 * 1220)) * 100)}% of the sheet</p>
          </div>

          {/* isometric assembly */}
          <div className="relative flex flex-col justify-center p-[var(--margin)]">
            <svg viewBox="-260 -380 560 520" className="max-h-[54vh] w-full lg:max-h-[78vh]" role="img" aria-label="Isometric drawing of the chair assembling">
              {order.map((i) => {
                const pt = PARTS[i];
                const t = placed[i];
                const off: V3 = [pt.from[0] * (1 - t), pt.from[1] * (1 - t) - (1 - lift) * 2, pt.from[2] * (1 - t)];
                const mn: V3 = [pt.min[0] + off[0], pt.min[1] + off[1], pt.min[2] + off[2]];
                const mx: V3 = [pt.max[0] + off[0], pt.max[1] + off[1], pt.max[2] + off[2]];
                const f = boxFaces(mn, mx);
                const active = i === current;
                const visible = lift > 0.02 || t > 0;
                return (
                  <g key={pt.id} opacity={visible ? Math.max(0.15, Math.min(1, t * 2 + 0.25)) : 0} stroke={active ? "#2d2be6" : "#3b2f25"} strokeWidth={active ? 1.6 : 1} strokeLinejoin="round">
                    <polygon points={f.front} fill="#c7ae86" />
                    <polygon points={f.right} fill="#d8c19b" />
                    <polygon points={f.top} fill="#efe2c6" />
                  </g>
                );
              })}
              <line x1={-240} y1={120} x2={280} y2={120} stroke="#3b2f25" strokeOpacity="0.2" />
            </svg>
            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3">
              <p className="label" aria-live="polite">
                {p < 0.3 ? "Step 0 · lift the parts from the sheet" : current === -1 ? "Done · seven parts, zero screws" : `Step ${current + 1} · ${PARTS[current].name} (${PARTS[current].id})`}
              </p>
              <ol className="label flex gap-1.5" aria-hidden>
                {PARTS.map((pt, i) => (
                  <li key={pt.id} className={`grid h-6 w-6 place-items-center border ${placed[i] >= 1 ? "border-[#3b2f25] bg-[#3b2f25] text-[#e9dcc3]" : i === current ? "border-[#2d2be6] text-[#2d2be6]" : "border-[#3b2f25]/40"}`}>
                    {pt.id}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="shell grid gap-6 py-[var(--s-9)] md:grid-cols-3">
        {[
          ["Wedge joinery", "The stretcher passes through both sides; two wedges tighten it. Knock them out and the chair is flat again."],
          ["One sheet, no waste plan", "Offcuts become the wedges. The nesting is published with the drawing so any shop can reproduce it."],
          ["Ships as a file", "No warehouse, no box. A carpenter downloads the drawing, cuts it locally and keeps the margin."],
        ].map(([k, v]) => (
          <div key={k} className="border-t-2 border-[#3b2f25] pt-3">
            <p className="display text-[length:var(--step-2)]" style={{ ["--wdth" as string]: 120 }}>{k}</p>
            <p className="mt-2 text-[1rem] leading-relaxed text-[#3b2f25]/80">{v}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

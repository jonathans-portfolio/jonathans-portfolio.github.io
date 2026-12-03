"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useReduced } from "@/components/motion/MotionProvider";

const Scene = dynamic(() => import("./AuralOneScene"), { ssr: false, loading: () => <div className="absolute inset-0 animate-pulse bg-[#e4dfd5]" /> });

export const COLOURWAYS = [
  { id: "bone", name: "Bone", shell: "#d8d3c9", band: "#c9c3b7", soft: "#efe9de", pivot: "#c9542e" },
  { id: "graphite", name: "Graphite", shell: "#3a3936", band: "#2b2a28", soft: "#4a4844", pivot: "#d8d3c9" },
  { id: "laterite", name: "Laterite", shell: "#b9532f", band: "#8e3f24", soft: "#e8cbb4", pivot: "#2b2a28" },
] as const;

export const ANGLES = [
  { id: "three-quarter", name: "¾", rot: [0.18, -0.65] },
  { id: "front", name: "Front", rot: [0, 0] },
  { id: "side", name: "Side", rot: [0, -Math.PI / 2] },
  { id: "top", name: "Top", rot: [Math.PI / 2.2, 0] },
] as const;

export default function AuralOne() {
  const reduced = useReduced();
  const [cw, setCw] = useState(0);
  const [angle, setAngle] = useState(0);
  const [exploded, setExploded] = useState(false);
  const [collar, setCollar] = useState(false);
  const c = COLOURWAYS[cw];

  const chip = (on: boolean) =>
    `pill px-4 py-2 text-[0.9rem] font-medium transition ${on ? "bg-ink text-white" : "bg-white/70 text-ink hover:bg-white"}`;

  return (
    <div className="studio text-ink">
      {/* the stage: the product, lit like a hero shot, with a floating control dock */}
      <section aria-label="Aural One, interactive 3D" className="relative min-h-[100svh]">
        <div className="absolute inset-0">
          <Scene colour={c} angle={ANGLES[angle].rot as unknown as [number, number]} exploded={exploded} collar={collar} still={reduced} />
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-6 flex justify-center">
          <p className="pill glass px-4 py-2 text-[0.85rem] font-medium">
            {c.name} · {exploded ? "exploded, 7 parts" : collar ? "collar mode" : "assembled"} · drag to turn
          </p>
        </div>
        <div className="absolute inset-x-0 bottom-5 flex justify-center px-3">
          <div className="glass flex max-w-full flex-wrap items-center justify-center gap-2 rounded-[28px] p-2.5">
            <div className="flex gap-1" role="group" aria-label="Angle">
              {ANGLES.map((a, i) => (
                <button key={a.id} type="button" aria-pressed={angle === i} onClick={() => setAngle(i)} className={chip(angle === i)}>
                  {a.name}
                </button>
              ))}
            </div>
            <span aria-hidden className="mx-1 hidden h-6 w-px bg-ink/15 sm:block" />
            <div className="flex gap-1.5" role="group" aria-label="Colourway">
              {COLOURWAYS.map((k, i) => (
                <button
                  key={k.id}
                  type="button"
                  aria-pressed={cw === i}
                  aria-label={k.name}
                  title={k.name}
                  onClick={() => setCw(i)}
                  className={`grid h-10 w-10 place-items-center rounded-full transition ${cw === i ? "ring-2 ring-ink ring-offset-2 ring-offset-white" : "hover:scale-110"}`}
                >
                  <span aria-hidden className="h-8 w-8 rounded-full shadow-inner" style={{ background: `linear-gradient(135deg, ${k.shell} 55%, ${k.pivot} 55%)` }} />
                </button>
              ))}
            </div>
            <span aria-hidden className="mx-1 hidden h-6 w-px bg-ink/15 sm:block" />
            <div className="flex gap-1" role="group" aria-label="View">
              <button type="button" aria-pressed={exploded} onClick={() => setExploded((e) => !e)} className={chip(exploded)}>
                Exploded
              </button>
              <button type="button" aria-pressed={collar} onClick={() => setCollar((e) => !e)} className={chip(collar)}>
                Collar mode
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* colourways */}
      <section aria-labelledby="ao-cmf" className="shell py-[var(--s-10)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="ao-cmf" className="headline text-[length:clamp(2.2rem,4.6vw,4rem)]">Colours &amp; materials</h2>
          <p className="max-w-[48ch] text-[1.02rem] leading-relaxed text-graphite">
            Three materials and one rule: anything that moves is colour-coded. The pivot is the only coloured part on every colourway, so the folding gesture is taught by colour.
          </p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {COLOURWAYS.map((k, idx) => (
            <button
              key={k.id}
              type="button"
              onClick={() => setCw(idx)}
              aria-pressed={cw === idx}
              className={`brut brut-press rounded-[28px] bg-white p-5 text-left ${cw === idx ? "ring-2 ring-ultra" : ""}`}
            >
              <div className="flex items-center justify-between">
                <p className="headline text-[1.6rem]">{k.name}</p>
                <span aria-hidden className="h-4 w-4 rounded-full" style={{ background: k.pivot }} />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {[
                  ["Shell", k.shell, "Anodised aluminium"],
                  ["Band", k.band, "Soft-touch PA"],
                  ["Cushion", k.soft, "Felted wool"],
                ].map(([n, col, d]) => (
                  <figure key={n}>
                    <div className="aspect-square rounded-2xl" style={{ background: `radial-gradient(circle at 30% 25%, #ffffff88, transparent 45%), ${col}` }} />
                    <figcaption className="mt-2 text-[0.8rem] leading-tight">
                      <span className="block font-semibold">{n}</span>
                      <span className="text-graphite">{d}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </button>
          ))}
        </div>
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {["Headband, single tube", "Yoke ×2, turned aluminium", "Pivot ×2, the colour-coded joint", "Cup ×2, lathe-turned shell", "Cushion ×2, felted wool", "Driver ×2, 40 mm", "Cable-free: USB-C in the left cup"].map((p, i) => (
            <li key={p} className="flex items-center gap-3 rounded-2xl bg-white/70 px-4 py-3">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink text-[0.75rem] font-semibold text-white">{i + 1}</span>
              <span className="text-[0.95rem]">{p}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

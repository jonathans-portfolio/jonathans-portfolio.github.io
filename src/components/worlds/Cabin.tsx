"use client";

import { useState } from "react";
import { interTight } from "@/fonts/interTight";
import { useReduced } from "@/components/motion/MotionProvider";
import { useInView, useRaf } from "@/lib/hooks";

type Mode = "route" | "calm" | "stop";
const MODES: { id: Mode; name: string; note: string; accent: string; bg: string }[] = [
  { id: "route", name: "Route", note: "Driving between stops: speed, range and the next three stops.", accent: "#36d6c3", bg: "#0a0a0c" },
  { id: "calm", name: "Calm", note: "Night driving: everything dims to amber except speed.", accent: "#ffb05c", bg: "#060505" },
  { id: "stop", name: "Stop", note: "Passengers boarding: doors and seats take over; speed disappears.", accent: "#36d6c3", bg: "#0d1413" },
];
const STOPS = ["Central Station", "University Gate", "Market Square", "Hill Road", "Lakeside"];

export default function Cabin() {
  const reduced = useReduced();
  const [mode, setMode] = useState<Mode>("route");
  const [speed, setSpeed] = useState(42);
  const [offset, setOffset] = useState(0);
  const [doors, setDoors] = useState<[boolean, boolean]>([true, false]);
  const [wrap, inView] = useInView<HTMLDivElement>();
  const m = MODES.find((x) => x.id === mode)!;
  const calm = mode === "calm";
  const stop = mode === "stop";

  useRaf((t, dt) => {
    if (stop) return;
    const target = calm ? 38 : 46 + Math.sin(t * 0.4) * 9;
    setSpeed((s) => s + (target - s) * Math.min(1, dt * 1.5));
    setOffset((o) => (o + dt * speed * 0.6) % 160);
  }, inView && !reduced);

  return (
    <div ref={wrap} className={`${interTight.className} bg-[#141416] text-[#e9e9ea]`}>

      <section aria-label="Interactive cabin interface" className="shell">
        {/* windscreen frame */}
        <div className="relative overflow-hidden rounded-t-[48%_60px] rounded-b-[28px] p-3 transition-colors duration-700 sm:p-5" style={{ background: m.bg, boxShadow: "inset 0 0 0 2px #2a2a2e" }}>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[38%] bg-[linear-gradient(180deg,#1d2a33_0%,transparent_100%)] opacity-60" aria-hidden />
          <div className="relative grid gap-3 pt-[12%] transition-all duration-700 md:grid-cols-[1.1fr_1fr]">
            {/* cluster */}
            <div className="relative flex min-h-[280px] flex-col justify-between rounded-[22px] p-5 ring-1 ring-white/10 transition-all duration-700" style={{ background: "#ffffff06" }}>
              <div className="flex items-center justify-between">
                <span className="label" style={{ color: m.accent }}>{m.name} mode</span>
                <span className={`label transition-opacity duration-500 ${calm ? "opacity-30" : "text-[#e9e9ea]/60"}`}>Range 214 km</span>
              </div>
              <div className={`transition-all duration-700 ${stop ? "scale-75 opacity-0" : "opacity-100"}`}>
                <p className="font-semibold tabular-nums leading-[0.8] tracking-[-0.06em]" style={{ fontSize: calm ? "clamp(5rem,13vw,10rem)" : "clamp(4.4rem,11vw,8.6rem)", color: calm ? m.accent : "#e9e9ea" }}>
                  {Math.round(speed)}
                </p>
                <p className="label mt-1 text-[#e9e9ea]/50">km/h</p>
              </div>
              {stop ? (
                <div className="absolute inset-5 top-14 flex flex-col justify-center">
                  <p className="text-[length:clamp(2.4rem,6vw,4.4rem)] font-semibold leading-none tracking-[-0.04em]" style={{ color: m.accent }}>Doors open</p>
                  <p className="mt-2 text-[#e9e9ea]/60">Market Square · 9 boarding · 3 alighting</p>
                </div>
              ) : null}
              {/* route ribbon */}
              <div className={`relative h-10 overflow-hidden transition-opacity duration-500 ${calm || stop ? "opacity-0" : "opacity-100"}`} aria-hidden>
                <div className="absolute left-0 right-0 top-1/2 h-[3px] -translate-y-1/2 rounded bg-white/15" />
                {Array.from({ length: 8 }, (_, i) => (
                  <span key={i} className="absolute top-1/2 h-[3px] w-10 -translate-y-1/2 rounded" style={{ left: `${((i * 160 - offset * 4) % 1280 + 1280) % 1280 / 12.8}%`, background: m.accent }} />
                ))}
              </div>
            </div>

            {/* centre display */}
            <div className="min-h-[280px] rounded-[22px] p-5 ring-1 ring-white/10 transition-all duration-700" style={{ background: "#ffffff08", opacity: calm ? 0.35 : 1 }}>
              {stop ? (
                <div>
                  <p className="label text-[#e9e9ea]/60">Doors · tap to toggle</p>
                  <svg viewBox="0 0 300 120" className="mt-3 w-full" role="img" aria-label="Plan of the minibus with doors">
                    <rect x="10" y="20" width="280" height="80" rx="18" fill="none" stroke="#e9e9ea" strokeOpacity="0.4" strokeWidth="2" />
                    {Array.from({ length: 14 }, (_, i) => (
                      <rect key={i} x={60 + (i % 7) * 30} y={i < 7 ? 32 : 70} width="20" height="18" rx="4" fill={i % 3 ? "#e9e9ea33" : m.accent} />
                    ))}
                    {[0, 1].map((d) => (
                      <rect key={d} x={d ? 220 : 24} y="96" width="34" height="8" rx="3" fill={doors[d] ? m.accent : "#e9e9ea55"} />
                    ))}
                  </svg>
                  <div className="mt-3 flex gap-2">
                    {["Front", "Rear"].map((n, d) => (
                      <button key={n} type="button" aria-pressed={doors[d]} onClick={() => setDoors((x) => (d ? [x[0], !x[1]] : [!x[0], x[1]]))} className="label flex-1 rounded-xl border border-white/20 py-3" style={doors[d] ? { background: m.accent, color: "#0a0a0c", borderColor: m.accent } : undefined}>
                        {n} door {doors[d] ? "open" : "closed"}
                      </button>
                    ))}
                  </div>
                  <p className="mt-3 text-[#e9e9ea]/60">Seats: 5 of 14 free</p>
                </div>
              ) : (
                <div>
                  <p className="label text-[#e9e9ea]/60">Next stops</p>
                  <ol className="mt-3 space-y-2">
                    {STOPS.slice(0, 3).map((s, i) => (
                      <li key={s} className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-2">
                        <span className={i === 0 ? "text-[1.6rem] font-semibold tracking-[-0.02em]" : "text-[1.1rem] text-[#e9e9ea]/70"} style={i === 0 ? { color: m.accent } : undefined}>{s}</span>
                        <span className="label tabular-nums text-[#e9e9ea]/55">{[1, 4, 7][i]} min</span>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-4 flex gap-3">
                    <span className="label rounded-full border border-white/20 px-3 py-1.5">Cabin 23 °C</span>
                    <span className="label rounded-full border border-white/20 px-3 py-1.5">Battery 71%</span>
                  </div>
                </div>
              )}
            </div>
          </div>
          {/* dashboard edge */}
          <div className="mt-4 h-3 rounded-full bg-white/5" aria-hidden />
        </div>

        <div role="radiogroup" aria-label="Drive mode" className="mt-5 grid grid-cols-3 gap-2">
          {MODES.map((x) => (
            <button
              key={x.id}
              type="button"
              role="radio"
              aria-checked={mode === x.id}
              onClick={() => setMode(x.id)}
              className="rounded-2xl border p-4 text-left transition-colors"
              style={mode === x.id ? { borderColor: x.accent, background: `${x.accent}1a` } : { borderColor: "#ffffff22" }}
            >
              <span className="block text-[1.3rem] font-semibold" style={mode === x.id ? { color: x.accent } : undefined}>{x.name}</span>
              <span className="mt-1 block text-[0.9rem] leading-snug text-[#e9e9ea]/60">{x.note}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="shell grid gap-6 py-[var(--s-9)] md:grid-cols-3">
        {[
          ["Read in under 300 ms", "Speed is the only number that is ever this large. Everything else is at least four times smaller."],
          ["Hierarchy follows the situation", "At a stop, speed is irrelevant, so it disappears and the doors take its place."],
          ["Calm is a mode, not a brightness slider", "At night the whole cabin turns amber and drops to one number, so the driver's eyes stay adapted to the road."],
        ].map(([k, v]) => (
          <div key={k} className="border-t border-white/20 pt-3">
            <p className="text-[1.3rem] font-semibold tracking-[-0.02em] text-[#36d6c3]">{k}</p>
            <p className="mt-2 text-[#e9e9ea]/70">{v}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

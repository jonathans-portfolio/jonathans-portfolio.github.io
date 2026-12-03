"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useReduced } from "@/components/motion/MotionProvider";
import { useInView, useRaf } from "@/lib/hooks";
import { createNoise2D } from "@/lib/noise";
import { CountUp } from "@/components/motion/effects";

const BG = "#0d1411";
const GREEN = "#9eff6e";
const AMBER = "#ffb547";
const DIM = "#9fb3a8";

const HOMES = 24;
const noise = createNoise2D(21);

// A fictional co-op's simulated day. Every number here is generated.
function sun(t: number) {
  const s = Math.max(0, Math.sin((Math.PI * (t - 6.2)) / 12.4));
  const cloud = 0.82 + 0.18 * noise(t * 0.9, 1.3);
  return 42 * s * cloud;
}
function load(t: number) {
  const evening = Math.exp(-Math.pow((t - 20) / 1.8, 2)) * 22;
  const morning = Math.exp(-Math.pow((t - 6.8) / 1.1, 2)) * 9;
  return 9 + evening + morning; // includes 6 kW of fish freezers
}
function homeUse(i: number, t: number) {
  return Math.max(0.05, 0.25 + 0.9 * Math.exp(-Math.pow((t - 19.5 - (i % 5) * 0.3) / 2, 2)) * (0.6 + ((i * 37) % 11) / 18) + 0.08 * noise(i, t));
}
function battery(t: number) {
  // integrate from midnight at 52%
  let soc = 0.52;
  for (let x = 0; x < t; x += 0.1) soc += ((sun(x) - load(x)) * 0.1) / 260;
  return Math.max(0.08, Math.min(1, soc));
}

const hhmm = (t: number) => `${String(Math.floor(t) % 24).padStart(2, "0")}:${String(Math.floor((t % 1) * 60)).padStart(2, "0")}`;

export default function Gridpulse() {
  const reduced = useReduced();
  const [t, setT] = useState(13.25); // open at midday, when the sun is doing the work
  const [replay, setReplay] = useState(false);
  const [wrap, inView] = useInView<HTMLDivElement>();
  const tRef = useRef(t);

  useRaf((_, dt) => {
    tRef.current = (tRef.current + dt * 2) % 24; // 24 h in 12 s
    setT(tRef.current);
  }, replay && inView && !reduced);

  useEffect(() => {
    tRef.current = t;
  }, [t]);

  const s = sun(t);
  const l = load(t);
  const soc = useMemo(() => battery(t), [t]);
  const net = s - l;
  const budget = Math.max(0.6, (soc * 260 * 0.7) / HOMES / 3.2);
  const curve = useMemo(() => Array.from({ length: 97 }, (_, i) => i / 4), []);
  const sunPath = curve.map((x, i) => `${i ? "L" : "M"}${(x / 24) * 1000} ${200 - sun(x) * 4}`).join("");
  const loadPath = curve.map((x, i) => `${i ? "L" : "M"}${(x / 24) * 1000} ${200 - load(x) * 4}`).join("");
  const homes = Array.from({ length: HOMES }, (_, i) => homeUse(i, t));
  const fair = 1 - (Math.max(...homes) - Math.min(...homes)) / (Math.max(...homes) + 0.5);

  return (
    <div className="text-[#e8f2ec]" style={{ background: BG }}>
      <div ref={wrap} className="shell pb-[var(--s-9)] pt-12">
        <header className="flex flex-wrap items-end justify-between gap-6 border-b border-[#9fb3a8]/25 pb-5">
          <div>
            <p aria-hidden="true" className="display mt-2 text-[length:clamp(2.6rem,7vw,6rem)]" style={{ ["--wdth" as string]: 150 }}>
              Gridpulse
            </p>
            <p className="label mt-1" style={{ color: DIM }}>Lakeside landing solar co-op · 24 homes · 6 freezers · 42 kW array</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="label flex items-center gap-2" style={{ color: replay ? AMBER : GREEN }}>
              <span className="inline-block h-2 w-2 rounded-full" style={{ background: replay ? AMBER : GREEN }} />
              {replay ? "Replaying the day" : "Simulated live"}
            </span>
            <button type="button" onClick={() => setReplay((r) => !r)} disabled={reduced} className="label border border-[#9fb3a8]/50 px-3 py-2 hover:border-white disabled:opacity-40" aria-pressed={replay}>
              {replay ? "❚❚ Stop replay" : "▶ Replay 24 h in 12 s"}
            </button>
          </div>
        </header>

        {/* the four numbers you can read from the back of the room */}
        <div className="grid grid-cols-2 gap-px bg-[#9fb3a8]/20 lg:grid-cols-4">
          {[
            { k: "Sun right now", v: s.toFixed(1), u: "kW", c: AMBER },
            { k: "Battery", v: Math.round(soc * 100).toString(), u: "%", c: GREEN },
            { k: "Tonight, per home", v: budget.toFixed(1), u: "kWh", c: "#e8f2ec" },
            { k: net >= 0 ? "Charging by" : "Drawing", v: Math.abs(net).toFixed(1), u: "kW", c: net >= 0 ? GREEN : AMBER },
          ].map((n) => (
            <div key={n.k} className="p-5" style={{ background: BG }}>
              <p className="label" style={{ color: DIM }}>{n.k}</p>
              <p className="display mt-2 tabular-nums leading-none" style={{ color: n.c, fontSize: "clamp(3rem,7vw,6.4rem)", ["--wdth" as string]: 130 }}>
                <CountUp value={parseFloat(n.v)} decimals={n.v.includes(".") ? 1 : 0} locale={false} />
                <span className="label ml-2 align-top text-[0.9rem]" style={{ color: DIM }}>{n.u}</span>
              </p>
            </div>
          ))}
        </div>

        <div className="mt-px grid gap-px bg-[#9fb3a8]/20 lg:grid-cols-[2fr_1fr]">
          {/* day chart */}
          <figure className="p-5" style={{ background: BG }}>
            <figcaption className="label flex justify-between" style={{ color: DIM }}>
              <span>Sun (amber) and demand (white) across the day</span>
              <span className="tabular-nums">{hhmm(t)}</span>
            </figcaption>
            <svg viewBox="0 0 1000 220" className="mt-3 w-full" role="img" aria-label={`Chart: at ${hhmm(t)} the sun gives ${s.toFixed(1)} kilowatts and demand is ${l.toFixed(1)} kilowatts`}>
              {[0, 6, 12, 18, 24].map((h) => (
                <g key={h}>
                  <line x1={(h / 24) * 1000} y1="0" x2={(h / 24) * 1000} y2="200" stroke={DIM} strokeOpacity="0.15" />
                  <text x={(h / 24) * 1000 + 4} y="216" className="f-mono" fontSize="12" fill={DIM}>{String(h % 24).padStart(2, "0")}:00</text>
                </g>
              ))}
              <path d={`${sunPath}L1000 200L0 200Z`} fill={AMBER} fillOpacity="0.12" />
              <path d={sunPath} fill="none" stroke={AMBER} strokeWidth="2.5" />
              <path d={loadPath} fill="none" stroke="#e8f2ec" strokeWidth="1.5" strokeDasharray="5 4" />
              <line x1={(t / 24) * 1000} y1="0" x2={(t / 24) * 1000} y2="200" stroke={GREEN} strokeWidth="2" />
              <circle cx={(t / 24) * 1000} cy={200 - s * 4} r="6" fill={AMBER} />
            </svg>
            <label className="label mt-3 flex items-center gap-3" style={{ color: DIM }}>
              Scrub the day
              <input type="range" min={0} max={23.99} step={0.05} value={t} onChange={(e) => { setReplay(false); setT(+e.target.value); }} className="w-full accent-[#9eff6e]" />
            </label>
          </figure>

          {/* battery tank */}
          <figure className="flex gap-5 p-5" style={{ background: BG }}>
            <div className="relative w-24 shrink-0 overflow-hidden rounded-md border-2" style={{ borderColor: GREEN }}>
              <div className="absolute inset-x-0 bottom-0 transition-[height] duration-300" style={{ height: `${soc * 100}%`, background: `linear-gradient(180deg, ${GREEN}, #4caf50)` }} />
              {[25, 50, 75].map((m) => (
                <span key={m} className="absolute inset-x-0 border-t border-dashed" style={{ bottom: `${m}%`, borderColor: "#0d141199" }} />
              ))}
            </div>
            <figcaption className="flex flex-col justify-between">
              <span>
                <span className="label" style={{ color: DIM }}>Battery bank</span>
                <span className="mt-1 block text-[1.05rem] leading-snug">{Math.round(soc * 260)} of 260 kWh stored.</span>
              </span>
              <span className="text-[1.05rem] leading-snug">
                Freezers are safe until <span className="tabular-nums" style={{ color: GREEN }}>{hhmm((t + soc * 30) % 24)}</span> even if the sun never returns.
              </span>
            </figcaption>
          </figure>
        </div>

        {/* homes + fairness */}
        <div className="mt-px grid gap-px bg-[#9fb3a8]/20 lg:grid-cols-[2fr_1fr]">
          <figure className="p-5" style={{ background: BG }}>
            <figcaption className="label" style={{ color: DIM }}>24 homes · use right now (kW)</figcaption>
            <div className="mt-4 flex h-40 items-end gap-1" role="img" aria-label="Bar chart of each home's current use">
              {homes.map((h, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-1">
                  <div className="w-full rounded-t-sm transition-[height] duration-300" style={{ height: `${Math.min(100, h * 62)}%`, background: h > 1.2 ? AMBER : "#e8f2ec" }} />
                  <span className="label text-[9px]" style={{ color: DIM }}>{i + 1}</span>
                </div>
              ))}
            </div>
          </figure>
          <figure className="p-5" style={{ background: BG }}>
            <figcaption className="label" style={{ color: DIM }}>Fairness tonight</figcaption>
            <svg viewBox="0 0 200 110" className="mt-3 w-full max-w-[280px]" role="img" aria-label={`Fairness meter at ${Math.round(fair * 100)} percent`}>
              <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke={DIM} strokeOpacity="0.25" strokeWidth="14" />
              <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke={GREEN} strokeWidth="14" strokeDasharray={`${fair * 251} 300`} />
              <text x="100" y="96" textAnchor="middle" className="f-display" fontSize="34" fontWeight="700" fill="#e8f2ec">{Math.round(fair * 100)}</text>
            </svg>
            <p className="mt-2 text-[0.98rem] leading-snug" style={{ color: DIM }}>How evenly tonight&rsquo;s energy is shared. Below 60, the co-op meeting gets a heads-up.</p>
          </figure>
        </div>

        <div className="mt-[var(--s-8)] grid gap-6 md:grid-cols-3">
          {[
            ["Four numbers, not forty", "The meeting reads four values from the back of the room. Everything else is detail for the engineer."],
            ["Time is the main control", "Scrub or replay the day: every chart moves together, so cause and effect are visible."],
            ["Fairness is a first-class metric", "Shared energy is a social contract. The dashboard measures it as seriously as voltage."],
          ].map(([k, v]) => (
            <div key={k} className="border-t border-[#9fb3a8]/30 pt-3">
              <p className="display text-[length:var(--step-2)]" style={{ ["--wdth" as string]: 120, color: GREEN }}>{k}</p>
              <p className="mt-2" style={{ color: DIM }}>{v}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

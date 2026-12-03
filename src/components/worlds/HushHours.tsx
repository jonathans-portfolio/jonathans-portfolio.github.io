"use client";

import { useEffect, useRef, useState } from "react";
import { bodoni } from "@/fonts/bodoni";
import { ScrollTrigger } from "@/lib/gsap";

const NIGHT = "#14121f";
const PAPER = "#efe6d2";
const LAMP = "#d4a24c";
const HOURS = [18, 19, 20, 21, 22, 23, 0, 1, 2];

/** Moon-phase mark: phase 0 (new) → 1 (full). */
function Moon({ phase, size = 64, bg = NIGHT, fg = LAMP }: { phase: number; size?: number; bg?: string; fg?: string }) {
  const off = (1 - phase) * 2.1 * 24;
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden>
      <circle cx="32" cy="32" r="24" fill={fg} />
      {phase < 1 ? <circle cx={32 + off} cy="32" r="24" fill={bg} /> : null}
      <circle cx="32" cy="32" r="24" fill="none" stroke={fg} strokeWidth="1" />
    </svg>
  );
}

const hourLabel = (h: number) => `${((h + 11) % 12) + 1}${h >= 12 && h < 24 ? " pm" : " am"}`;

export default function HushHours() {
  const root = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (!root.current) return;
    const st = ScrollTrigger.create({
      trigger: root.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (s) => setIdx(Math.min(HOURS.length - 1, Math.floor(s.progress * HOURS.length))),
    });
    return () => st.kill();
  }, []);

  const phase = idx / (HOURS.length - 1);
  const glow = 0.18 + phase * 0.25;

  return (
    <div ref={root} className={`${bodoni.className} relative`} style={{ background: NIGHT, color: PAPER }}>
      <div aria-hidden className="pointer-events-none sticky top-0 -mb-[100svh] h-[100svh] transition-opacity duration-700" style={{ background: `radial-gradient(60% 50% at 78% 18%, rgba(212,162,76,${glow}) 0%, transparent 70%)` }} />

      {/* the night clock */}
      <div className="pointer-events-none sticky top-0 z-10 h-0">
        <div className="absolute right-[var(--margin)] top-[92px] flex items-center gap-3 text-right">
          <div>
            <p className="label opacity-60">Open until 2 am</p>
            <p className="text-[length:clamp(1.6rem,3vw,2.4rem)] italic leading-none" aria-live="polite">{hourLabel(HOURS[idx])}</p>
          </div>
          <Moon phase={phase} size={52} />
        </div>
      </div>

      <header className="shell relative flex min-h-[94svh] flex-col justify-end pb-14 pt-12">
        <div className="mt-6 flex items-end gap-6">
          <Moon phase={phase} size={120} />
          <p aria-hidden="true" className="text-[length:clamp(4rem,13vw,12rem)] italic leading-[0.8] tracking-[-0.03em]">
            hush
            <span className="block not-italic text-[0.32em] tracking-[0.3em]" style={{ fontFamily: "var(--font-mono)" }}>HOURS</span>
          </p>
        </div>
        <p className="mt-8 max-w-[50ch] font-serif text-[1.15rem] leading-relaxed text-[#efe6d2]/85" style={{ fontFamily: "var(--font-serif)" }}>
          A bookshop by day and a listening bar after dark. The mark is a moon that waxes through the night, a new logo for every hour the doors are open. Scroll from 6 pm to 2 am.
        </p>
      </header>

      <Hour h="7 pm" title="A mark for every hour">
        <div className="grid grid-cols-3 gap-4 sm:grid-cols-9">
          {HOURS.map((h, i) => (
            <figure key={h} className={`flex flex-col items-center gap-2 transition-opacity ${i === idx ? "opacity-100" : "opacity-60"}`}>
              <Moon phase={i / (HOURS.length - 1)} size={60} />
              <figcaption className="label">{hourLabel(h)}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-6 max-w-[56ch] text-[#efe6d2]/80" style={{ fontFamily: "var(--font-serif)" }}>Receipts, the door sign and the website all show the phase for the current hour. Regulars learn to tell the time by the logo.</p>
      </Hour>

      <Hour h="9 pm" title="The menu, set like a record sleeve">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="border border-[#efe6d2]/30 p-6">
            <p className="label text-[#d4a24c]">Side A · To drink</p>
            <ul className="mt-4 space-y-3" style={{ fontFamily: "var(--font-serif)" }}>
              {[
                ["Low Light", "hibiscus, ginger, soda", "12,000"],
                ["Margin Notes", "cold brew, tonic, orange peel", "14,000"],
                ["Last Chapter", "warm milk, cardamom, honey", "10,000"],
                ["Dog-eared", "passion fruit, lime, black tea", "12,000"],
              ].map(([n, d, p]) => (
                <li key={n} className="flex items-baseline gap-3">
                  <span className="text-[1.25rem] italic" style={{ fontFamily: "inherit" }}>{n}</span>
                  <span className="flex-1 border-b border-dotted border-[#efe6d2]/30" />
                  <span className="label tabular-nums">UGX {p}</span>
                  <span className="sr-only">{d}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-[#efe6d2]/30 p-6">
            <p className="label text-[#d4a24c]">Side B · Tonight&rsquo;s listening</p>
            <ol className="mt-4 space-y-3" style={{ fontFamily: "var(--font-serif)" }}>
              {["9 pm · Strings for the rain", "10 pm · Afro-jazz, 1970s pressings", "11 pm · Ambient, lights at 20%", "12 am · Requests, whispered"].map((t) => (
                <li key={t} className="text-[1.1rem]">{t}</li>
              ))}
            </ol>
          </div>
        </div>
      </Hour>

      <Hour h="11 pm" title="Things people take home">
        <div className="grid gap-6 sm:grid-cols-3">
          <figure className="border border-[#efe6d2]/20 p-4">
            <svg viewBox="0 0 200 220" className="w-full" role="img" aria-label="Tote bag with moon phases">
              <path d="M70 40 Q100 0 130 40" fill="none" stroke={PAPER} strokeWidth="4" />
              <rect x="40" y="40" width="120" height="160" fill={PAPER} />
              {[0, 0.25, 0.5, 0.75, 1].map((p, i) => (
                <g key={p} transform={`translate(${56 + i * 18} 80) scale(0.25)`}>
                  <circle cx="32" cy="32" r="24" fill={NIGHT} />
                  {p < 1 ? <circle cx={32 + (1 - p) * 50} cy="32" r="24" fill={PAPER} /> : null}
                </g>
              ))}
              <text x="100" y="150" textAnchor="middle" fontSize="30" fontStyle="italic" fill={NIGHT} style={{ fontFamily: "inherit" }}>hush</text>
              <text x="100" y="172" textAnchor="middle" className="f-mono" fontSize="8" letterSpacing="3" fill={NIGHT}>READ SLOWLY</text>
            </svg>
            <figcaption className="label mt-2 opacity-70">Tote</figcaption>
          </figure>
          {["Vinyl Night · Thursdays", "Silent Reading Party · Sundays"].map((t, i) => (
            <figure key={t} className="relative flex aspect-[3/4] flex-col justify-between overflow-hidden p-5" style={{ background: i ? LAMP : "#2a2440", color: i ? NIGHT : PAPER }}>
              <Moon phase={i ? 0.3 : 0.85} size={90} bg={i ? LAMP : "#2a2440"} fg={i ? NIGHT : LAMP} />
              <p className="text-[length:clamp(1.6rem,2.6vw,2.4rem)] italic leading-[0.95]">{t.split(" · ")[0]}</p>
              <p className="label">{t.split(" · ")[1]} · 8 pm til late</p>
            </figure>
          ))}
        </div>
      </Hour>

      <Hour h="12 am" title="Social, quietly">
        <div className="grid grid-cols-3 gap-3">
          {["New arrivals", "Tonight: low lights", "Sold out: last chapter"].map((t, i) => (
            <div key={t} className="flex aspect-square flex-col justify-between border border-[#efe6d2]/25 p-3" style={{ background: i === 1 ? "#221d36" : "transparent" }}>
              <Moon phase={(i + 2) / 5} size={36} bg={i === 1 ? "#221d36" : NIGHT} />
              <p className="text-[length:clamp(0.95rem,2vw,1.6rem)] italic leading-tight">{t}</p>
            </div>
          ))}
        </div>
      </Hour>

      <Hour h="2 am" title="House rules">
        <div className="mx-auto max-w-[520px] rotate-1 bg-[#efe6d2] p-8 text-[#14121f] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)]">
          <div className="flex items-center justify-between">
            <Moon phase={1} size={40} bg={PAPER} fg={NIGHT} />
            <p className="label">House rules</p>
          </div>
          <ol className="mt-6 space-y-3 text-[1.25rem] italic leading-snug">
            <li>1. Speak at the volume of a turning page.</li>
            <li>2. Any book may be read; any record may be requested.</li>
            <li>3. Phones face down after ten.</li>
            <li>4. Last orders when the moon is full.</li>
          </ol>
        </div>
      </Hour>
    </div>
  );
}

function Hour({ h, title, children }: { h: string; title: string; children: React.ReactNode }) {
  return (
    <section className="shell relative grid-12 min-h-[84svh] content-center gap-y-8 border-t border-[#efe6d2]/15 py-[var(--s-9)]">
      <div className="col-span-12 md:col-span-3">
        <p className="label opacity-60">{h}</p>
        <h2 className="mt-2 text-[length:var(--step-3)] italic leading-[1.02]">{title}</h2>
      </div>
      <div className="col-span-12 md:col-span-9">{children}</div>
    </section>
  );
}

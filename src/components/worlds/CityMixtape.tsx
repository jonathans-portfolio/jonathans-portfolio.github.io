"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { bricolage } from "@/fonts/bricolage";
import { useReduced } from "@/components/motion/MotionProvider";
import { gsap } from "@/lib/gsap";

type Shape = { lobes: number; amp: number; rot: number; r: number; squash: number };
type Card = { bg: string; fg: string; big: string; small: string; caption: string; shape: Shape; track: string };

// All data is fictional and labelled as such on the card and in the wall label.
const CARDS: Card[] = [
  { bg: "#ff4fa3", fg: "#1a1a1a", big: "2.1B", small: "minutes", caption: "The city pressed play for 2.1 billion minutes this year.", shape: { lobes: 8, amp: 0.14, rot: 0, r: 0.34, squash: 1 }, track: "Intro: The City Wakes" },
  { bg: "#b7f0a1", fg: "#1a1a1a", big: "05:30", small: "loudest hour", caption: "The taxi park's loudest hour. Everyone had their own soundtrack.", shape: { lobes: 3, amp: 0.32, rot: 0.6, r: 0.3, squash: 1.2 }, track: "Rush Hour (Taxi Park Mix)" },
  { bg: "#2f4bff", fg: "#f4f1ea", big: "41", small: "afternoons", caption: "Rain won 41 afternoons. The city answered with slow songs.", shape: { lobes: 14, amp: 0.05, rot: 0, r: 0.38, squash: 0.55 }, track: "Forty-One Afternoons" },
  { bg: "#ffb347", fg: "#1a1a1a", big: "18:42", small: "golden replay", caption: "Most replayed at sunset: songs about leaving and coming back.", shape: { lobes: 2, amp: 0.22, rot: 1.57, r: 0.33, squash: 1 }, track: "Sunset, Replayed" },
  { bg: "#1a1a1a", fg: "#ff4fa3", big: "9/10", small: "boda rides", caption: "Nine in ten boda rides had a song playing. The tenth was a phone call.", shape: { lobes: 5, amp: 0.25, rot: 0.3, r: 0.3, squash: 1 }, track: "Two Wheels, One Speaker" },
  { bg: "#f4f1ea", fg: "#2f4bff", big: "3×", small: "genre changes", caption: "The city's top genre changed three times. Nobody agreed on why.", shape: { lobes: 6, amp: 0.3, rot: 0.9, r: 0.26, squash: 1.1 }, track: "Interlude: Arguments" },
  { bg: "#0f2b1f", fg: "#b7f0a1", big: "03:14", small: "quietest minute", caption: "The quietest minute: 03:14, the first night of the year.", shape: { lobes: 1, amp: 0.0, rot: 0, r: 0.2, squash: 1 }, track: "Silence (Hidden Track)" },
  { bg: "#ff4fa3", fg: "#1a1a1a", big: "Thanks", small: "for the mix", caption: "Thanks for the mix, city. See you next year.", shape: { lobes: 12, amp: 0.1, rot: 0.2, r: 0.4, squash: 1 }, track: "Outro: Same Time Next Year" },
];

const DURATION = 5;

function blobPath(s: Shape, t: number) {
  const pts: string[] = [];
  const N = 120;
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2;
    const r = s.r * (1 + s.amp * Math.sin(a * s.lobes + s.rot + t * 0.6));
    const x = 0.5 + Math.cos(a) * r;
    const y = 0.5 + Math.sin(a) * r * s.squash;
    pts.push(`${(x * 100).toFixed(2)},${(y * 100).toFixed(2)}`);
  }
  return `M${pts.join("L")}Z`;
}

export default function CityMixtape() {
  const reduced = useReduced();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const progress = useRef(0);
  const bars = useRef<HTMLSpanElement[]>([]);
  const path = useRef<SVGPathElement>(null);
  const shape = useRef<Shape>({ ...CARDS[0].shape });
  const card = CARDS[i];

  const go = useCallback((n: number) => {
    setI(() => (n + CARDS.length) % CARDS.length);
    progress.current = 0;
  }, []);

  // morph the shape from the previous card's shape
  useEffect(() => {
    gsap.to(shape.current, { ...CARDS[i].shape, duration: reduced ? 0 : 0.9, ease: "expo.out", overwrite: true });
  }, [i, reduced]);

  // story clock + shape drawing
  useEffect(() => {
    let id = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (!paused && !reduced) {
        progress.current += dt / DURATION;
        if (progress.current >= 1) {
          go(i + 1);
          return;
        }
      }
      bars.current.forEach((b, k) => {
        if (!b) return;
        b.style.transform = `scaleX(${k < i ? 1 : k > i ? 0 : reduced ? 1 : progress.current})`;
      });
      if (path.current) path.current.setAttribute("d", blobPath(shape.current, reduced ? 0 : now / 1000));
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, [i, paused, reduced, go]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(i + 1);
    if (e.key === "ArrowLeft") go(i - 1);
    if (e.key === " ") {
      e.preventDefault();
      setPaused((p) => !p);
    }
  };

  const initial = useMemo(() => blobPath(CARDS[0].shape, 0), []);

  return (
    <div className={`${bricolage.className} min-h-screen bg-[#151515] text-[#f4f1ea]`}>
      <div className="shell grid-12 gap-y-10 pb-[var(--s-10)] pt-12">
        <header className="col-span-12 lg:col-span-4">
          <p className="mt-6 max-w-[40ch] text-[1.05rem] leading-relaxed text-[#f4f1ea]/75">
            A year-end story that celebrates a <em>city&rsquo;s</em> listening instead of a person&rsquo;s. Each card&rsquo;s shape behaves like its data: the rush hour jams, the rain pools, the quietest minute shrinks to a dot.
          </p>
          <p className="label mt-6 text-[#f4f1ea]/50">Tap the sides · hold to pause · arrow keys work too</p>
          <p className="label mt-2 text-[#f4f1ea]/50">All figures are fictional.</p>
        </header>

        {/* the phone */}
        <div className="col-span-12 flex justify-center lg:col-span-4">
          <div
            role="region"
            aria-roledescription="story"
            aria-label={`Story card ${i + 1} of ${CARDS.length}`}
            tabIndex={0}
            onKeyDown={onKey}
            className="relative aspect-[9/16] w-[min(340px,86vw)] select-none overflow-hidden rounded-[28px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] transition-colors duration-700"
            style={{ background: card.bg, color: card.fg }}
            onPointerDown={() => setPaused(true)}
            onPointerUp={() => setPaused(false)}
            onPointerLeave={() => setPaused(false)}
          >
            <div className="absolute inset-x-3 top-3 z-10 flex gap-1" aria-hidden>
              {CARDS.map((_, k) => (
                <span key={k} className="h-[3px] flex-1 overflow-hidden rounded-full" style={{ background: `${card.fg}33` }}>
                  <span ref={(el) => { if (el) bars.current[k] = el; }} className="block h-full origin-left" style={{ background: card.fg, transform: "scaleX(0)" }} />
                </span>
              ))}
            </div>
            <p className="label absolute left-4 top-7 z-10 opacity-70">The city · Year in sound</p>
            <svg viewBox="0 0 100 100" className="absolute left-1/2 top-[16%] w-[110%] -translate-x-1/2" aria-hidden>
              <path ref={path} d={initial} fill={card.fg} opacity="0.92" />
            </svg>
            <div className="absolute inset-x-5 bottom-6">
              <p key={`b${i}`} className="pop-in origin-bottom-left text-[length:clamp(3.4rem,15vw,5.2rem)] font-extrabold leading-[0.85] tracking-[-0.04em]" style={{ fontVariationSettings: '"wdth" 75' }}>
                {card.big}
              </p>
              <p className="label mt-1 opacity-80">{card.small}</p>
              <p key={`c${i}`} className="mt-3 animate-[mixIn_700ms_cubic-bezier(0.2,0.8,0.2,1)] text-[1.02rem] font-medium leading-snug">{card.caption}</p>
            </div>
            <button type="button" aria-label="Previous card" className="absolute inset-y-0 left-0 z-20 w-1/3" onClick={() => go(i - 1)} />
            <button type="button" aria-label="Next card" className="absolute inset-y-0 right-0 z-20 w-1/3" onClick={() => go(i + 1)} />
          </div>
        </div>

        {/* tracklist */}
        <div className="col-span-12 lg:col-span-4">
          <p className="label mb-4 text-[#f4f1ea]/50">Side A · the tracklist</p>
          <ol className="border-t border-[#f4f1ea]/20">
            {CARDS.map((c, k) => (
              <li key={c.track}>
                <button
                  type="button"
                  onClick={() => go(k)}
                  aria-current={k === i ? "true" : undefined}
                  className="flex w-full items-baseline gap-4 border-b border-[#f4f1ea]/20 py-3 text-left transition-colors hover:text-[#ff4fa3]"
                >
                  <span className="label w-6 shrink-0 opacity-60">{String(k + 1).padStart(2, "0")}</span>
                  <span className={`flex-1 text-[1.05rem] ${k === i ? "font-bold text-[#ff4fa3]" : ""}`}>{c.track}</span>
                  <span aria-hidden className="h-3 w-3 shrink-0 rounded-full" style={{ background: c.bg }} />
                </button>
              </li>
            ))}
          </ol>
          <button type="button" onClick={() => setPaused((p) => !p)} className="label mt-5 border border-[#f4f1ea]/50 px-3 py-2 hover:bg-[#f4f1ea] hover:text-[#151515]" aria-pressed={paused}>
            {reduced ? "Auto-advance off (reduced motion)" : paused ? "▶ Resume" : "❚❚ Pause"}
          </button>
        </div>
      </div>
      <style>{`@keyframes mixIn{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { posters, accession } from "@/content/projects";
import { useMotion } from "@/components/motion/MotionProvider";
import { gsap } from "@/lib/gsap";
import { POSTER_ART } from "./PosterArt";
import { PosterSpiral } from "./PosterSpiral";

/** Salon hang: sizes, heights and a slight tilt per poster. Each straightens when you look at it. */
const HANG: Record<string, { span: string; tilt: number; drop: string }> = {
  "lakeside-bass-assembly": { span: "md:col-span-5", tilt: -1.2, drop: "md:mt-0" },
  "boda-grand-prix": { span: "md:col-span-4", tilt: 1.4, drop: "md:mt-24" },
  "equatorial-noon": { span: "md:col-span-3", tilt: -0.6, drop: "md:mt-10" },
  "soft-armour": { span: "md:col-span-4", tilt: 0.8, drop: "md:-mt-10" },
  "the-last-ferry": { span: "md:col-span-5", tilt: -1, drop: "md:mt-6" },
  tension: { span: "md:col-span-3", tilt: 1.8, drop: "md:mt-28" },
  "grid-fever": { span: "md:col-span-3", tilt: -1.6, drop: "md:-mt-4" },
  "notes-on-rain": { span: "md:col-span-4", tilt: 0.6, drop: "md:mt-16" },
  salt: { span: "md:col-span-3", tilt: -0.8, drop: "md:mt-2" },
  "orbit-market-2081": { span: "md:col-span-4", tilt: 1.1, drop: "md:mt-8" },
  "taxi-park-dream": { span: "md:col-span-5", tilt: -1.3, drop: "md:-mt-6" },
};

export function PosterHall() {
  const [open, setOpen] = useState<number | null>(null);
  const [view, setView] = useState<"salon" | "stair">("salon");
  const { lenis, reduced } = useMotion();
  const plate = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const show = useCallback((i: number | null) => {
    setOpen(i);
    const hash = i === null ? "" : `#${posters[i].slug}`;
    window.history.replaceState(null, "", `${window.location.pathname}${hash}`);
  }, []);

  // deep links: /posters#tension
  useEffect(() => {
    const fromHash = () => {
      const i = posters.findIndex((p) => `#${p.slug}` === window.location.hash);
      if (i >= 0) setOpen(i);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  useEffect(() => {
    if (open === null) {
      lenis.current?.start();
      document.body.style.overflow = "";
      lastFocus.current?.focus();
      return;
    }
    lenis.current?.stop();
    document.body.style.overflow = "hidden";
    const el = plate.current;
    if (el) {
      el.querySelector<HTMLElement>("[data-close]")?.focus();
      if (!reduced) gsap.fromTo(el.querySelector("[data-poster]"), { rotate: HANG[posters[open].slug].tilt * 3, scale: 0.94, opacity: 0 }, { rotate: 0, scale: 1, opacity: 1, duration: 0.6, ease: "expo.out" });
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") show(null);
      if (e.key === "ArrowRight") show((open + 1) % posters.length);
      if (e.key === "ArrowLeft") show((open - 1 + posters.length) % posters.length);
      if (e.key === "Tab" && el) {
        const f = [...el.querySelectorAll<HTMLElement>("button")];
        const i = f.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          f[f.length - 1].focus();
        } else if (!e.shiftKey && i === f.length - 1) {
          e.preventDefault();
          f[0].focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis, reduced, show]);

  return (
    <>
      <div role="radiogroup" aria-label="How the posters are hung" className="mb-10 flex flex-wrap items-center gap-2">
        <span className="label mr-2 text-graphite">Hang</span>
        {([
          ["salon", "Salon wall"],
          ["stair", "Stairwell spiral"],
        ] as const).map(([k, n]) => (
          <button key={k} type="button" role="radio" aria-checked={view === k} onClick={() => setView(k)} className={`label border px-3 py-2 ${view === k ? "border-ink bg-ink text-plaster" : "border-ink/40 hover:border-ink"}`}>
            {n}
          </button>
        ))}
      </div>
      {view === "stair" ? (
        <PosterSpiral
          onOpen={(i) => {
            lastFocus.current = document.activeElement as HTMLElement;
            show(i);
          }}
        />
      ) : (
      <ul className="grid-12 items-start gap-y-14">
        {posters.map((p, i) => {
          const Art = POSTER_ART[p.slug];
          const h = HANG[p.slug];
          return (
            <li key={p.slug} id={p.slug} className={`col-span-12 sm:col-span-6 ${h.span} ${h.drop} scroll-mt-28`}>
              <button
                type="button"
                onClick={(e) => {
                  lastFocus.current = e.currentTarget;
                  show(i);
                }}
                className="group block w-full text-left"
                aria-label={`Open plate: ${p.title}, ${p.kind}`}
              >
                {/* the hanging wire */}
                <svg aria-hidden viewBox="0 0 100 14" preserveAspectRatio="none" className="mx-auto block h-6 w-1/2 opacity-60">
                  <path d="M0 14 L50 0 L100 14" fill="none" stroke="#141310" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
                </svg>
                <span
                  className="swing block bg-[#141310] p-[7px] shadow-[8px_14px_24px_-14px_rgba(20,19,16,0.55)] transition-[rotate] duration-700 ease-[var(--ease-settle)] group-hover:!rotate-0 group-focus-visible:!rotate-0"
                  style={{ ["--tilt" as string]: `${h.tilt}deg` }}
                >
                  <span className="block bg-[#f6f2ea] p-[6%]">
                    <span className="block aspect-[5/7]">
                      <Art />
                    </span>
                  </span>
                </span>
                <span className="mt-3 flex items-baseline justify-between gap-3">
                  <span>
                    <span className="label block text-graphite">{accession(p)}</span>
                    <span className="headline block text-[length:var(--step-1)] [--wdth:72] transition-[font-variation-settings] duration-500 group-hover:[--wdth:118]">{p.title}</span>
                  </span>
                  <span className="label shrink-0 text-graphite">{p.kind.replace(" poster", "")}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      )}

      {open !== null ? (
        <div ref={plate} role="dialog" aria-modal="true" aria-labelledby="plate-title" className="fixed inset-0 z-[85] overflow-y-auto bg-plaster/97 backdrop-blur-sm" data-lenis-prevent>
          <div className="shell grid min-h-full gap-8 py-20 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center">
            <div data-poster className="mx-auto w-full max-w-[min(560px,72svh)]">
              <div className="bg-[#141310] p-2 shadow-[18px_28px_50px_-24px_rgba(20,19,16,0.6)]">
                <div className="aspect-[5/7] bg-[#f6f2ea]">{(() => { const Art = POSTER_ART[posters[open].slug]; return <Art />; })()}</div>
              </div>
            </div>
            <div>
              <p className="label text-graphite">{accession(posters[open])} · Room 02 · Plate {open + 1} of {posters.length}</p>
              <h2 id="plate-title" className="headline mt-2 text-[length:var(--step-4)]" style={{ ["--wdth" as string]: 96 }}>{posters[open].title}</h2>
              <p className="label mt-2">{posters[open].kind} · {posters[open].medium}</p>
              <dl className="mt-6 space-y-4">
                {([
                  ["Concept", posters[open].concept],
                  ["Brief", posters[open].brief],
                  ["Visual direction", posters[open].direction],
                  ["Imagery", posters[open].imagery],
                  ["Typography", posters[open].typography],
                  ["Presentation", posters[open].presentation],
                  ["Motion", posters[open].motion],
                  ["Creative thinking", posters[open].thinking],
                ] as const).map(([k, v]) => (
                  <div key={k} className="border-t border-ink/25 pt-2">
                    <dt className="label text-graphite">{k}</dt>
                    <dd className="mt-1 text-[0.98rem] leading-relaxed">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="label mt-5 border border-ultra px-3 py-2 normal-case tracking-normal text-ultra">Independent conceptual project. All events, films, products and names are fictional.</p>
              <div className="mt-6 flex flex-wrap gap-2">
                <button type="button" onClick={() => show((open - 1 + posters.length) % posters.length)} className="label border border-ink px-3 py-2 hover:bg-plaster-deep">← Previous</button>
                <button type="button" onClick={() => show((open + 1) % posters.length)} className="label border border-ink px-3 py-2 hover:bg-plaster-deep">Next →</button>
                <button type="button" data-close onClick={() => show(null)} className="label ml-auto bg-ink px-3 py-2 text-plaster hover:bg-ultra">Back to the hall ✕</button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

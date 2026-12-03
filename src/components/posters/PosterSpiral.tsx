"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { useReduced } from "@/components/motion/MotionProvider";
import { posters, accession } from "@/content/projects";
import { POSTER_ART } from "./PosterArt";

const STEP_ANGLE = 38; // degrees between posters
const STEP_RISE = 120; // px between posters

/**
 * The stairwell: the hall's posters hung up a spiral stair, like the Night Room's
 * endless staircase. Scroll climbs it; the poster facing you is the one you can open.
 */
export function PosterSpiral({ onOpen }: { onOpen: (i: number) => void }) {
  const reduced = useReduced();
  const section = useRef<HTMLDivElement>(null);
  const helix = useRef<HTMLDivElement>(null);
  const [front, setFront] = useState(0);
  const [radius, setRadius] = useState(560);

  useEffect(() => {
    const fit = () => setRadius(Math.max(230, Math.min(600, window.innerWidth * 0.38)));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  useEffect(() => {
    const set = (p: number) => {
      const pos = p * (posters.length - 1);
      if (helix.current) helix.current.style.transform = `translateZ(${-radius}px) translateY(${pos * STEP_RISE}px) rotateY(${-pos * STEP_ANGLE}deg)`;
      setFront(Math.round(pos));
    };
    if (reduced || !section.current) {
      set(0);
      return;
    }
    const st = ScrollTrigger.create({ trigger: section.current, start: "top top", end: "bottom bottom", scrub: 0.5, onUpdate: (s) => set(s.progress) });
    set(0);
    return () => st.kill();
  }, [reduced, radius]);

  return (
    <div ref={section} className={reduced ? "" : "relative h-[480vh]"}>
      <div className={`${reduced ? "" : "sticky top-0"} h-[100svh] overflow-hidden [perspective:1400px]`}>
        <div ref={helix} className="absolute left-1/2 top-1/2 [transform-style:preserve-3d]" style={{ willChange: "transform" }}>
          {/* the stair's central column */}
          <div aria-hidden className="absolute left-[-3px] w-[6px] bg-ink/25" style={{ top: -posters.length * STEP_RISE - 400, height: posters.length * STEP_RISE + 1200 }} />
          {posters.map((p, i) => {
            const Art = POSTER_ART[p.slug];
            const on = i === front;
            return (
              <button
                key={p.slug}
                type="button"
                onClick={() => onOpen(i)}
                tabIndex={on || reduced ? 0 : -1}
                aria-label={`Open plate: ${p.title}`}
                className="absolute block w-[min(240px,42vw)] text-left transition-opacity duration-500"
                style={{
                  left: "min(-120px, -21vw)",
                  top: -170,
                  transform: `rotateY(${i * STEP_ANGLE}deg) translateZ(${radius}px) translateY(${-i * STEP_RISE}px)`,
                  opacity: Math.abs(i - front) > 3 ? 0.15 : 1,
                }}
              >
                <span className={`block bg-[#141310] p-[5px] ${on ? "shadow-[0_30px_40px_-20px_rgba(20,19,16,0.7)]" : ""}`}>
                  <span className="block aspect-[5/7] bg-[#f6f2ea]">
                    <Art />
                  </span>
                </span>
                <span className="label mt-2 block text-[10px]">{accession(p)} · {p.title}</span>
              </button>
            );
          })}
        </div>
        <p className="label pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-graphite" aria-live="polite">
          Step {front + 1} of {posters.length}: {posters[front].title} · click it to open its plate
        </p>
      </div>
    </div>
  );
}

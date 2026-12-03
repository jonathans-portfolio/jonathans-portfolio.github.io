"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useReduced } from "@/components/motion/MotionProvider";
import { TLink } from "@/components/transition/TLink";
import { Monogram } from "@/components/marks/Monogram";

const WORDS = "This page doesn't exist. Even the letters gave up.".split(" ");

/**
 * Gravity page: a room that isn't on the plan has no floor. After a beat, the heading's
 * letters and the sentence's words fall and pile at the bottom. The way out never falls.
 */
export function GravityNotFound() {
  const reduced = useReduced();
  const root = useRef<HTMLElement>(null);
  const [fallen, setFallen] = useState(false);

  const fall = () => {
    const el = root.current;
    if (!el) return;
    const bits = [...el.querySelectorAll<HTMLElement>("[data-fall]")];
    const floor = el.getBoundingClientRect().bottom - 8;
    bits.forEach((b, i) => {
      const r = b.getBoundingClientRect();
      const drop = floor - r.bottom - (i % 4) * 14;
      gsap.to(b, { y: drop, rotation: ((i * 47) % 70) - 35, x: ((i * 31) % 40) - 20, duration: 1 + (i % 5) * 0.12, delay: (i % 7) * 0.05, ease: "bounce.out" });
    });
    setFallen(true);
  };
  const restore = () => {
    const bits = root.current?.querySelectorAll<HTMLElement>("[data-fall]");
    if (bits) gsap.to(bits, { x: 0, y: 0, rotation: 0, duration: 0.8, ease: "expo.out", stagger: 0.01 });
    setFallen(false);
  };

  useEffect(() => {
    if (reduced) return;
    const id = window.setTimeout(fall, 1800);
    return () => window.clearTimeout(id);
  }, [reduced]);

  return (
    <section ref={root} className="shell relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-10 pt-24">
      <Monogram size={72} title={null} />
      <p className="label mt-8 text-graphite">404 · Off the map</p>
      <h1 className="headline mt-3 text-[length:clamp(3rem,10vw,9rem)]" style={{ ["--wdth" as string]: 60 }} aria-label="Nothing here">
        {"Nothing here".split("").map((ch, i) => (
          <span key={i} data-fall aria-hidden className="inline-block whitespace-pre">
            {ch}
          </span>
        ))}
      </h1>
      <p className="mt-4 max-w-[44ch] text-graphite" aria-label={WORDS.join(" ")}>
        {WORDS.map((w, i) => (
          <span key={i} data-fall aria-hidden className="mr-[0.3em] inline-block">
            {w}
          </span>
        ))}
      </p>
      <div className="relative z-10 mt-8 flex flex-wrap gap-3">
        <TLink href="/" className="label bg-ink px-5 py-4 text-plaster hover:bg-ultra">Back home</TLink>
        <TLink href="/work" className="label border border-ink bg-plaster px-5 py-4 hover:bg-plaster-deep">See all work</TLink>
        {!reduced ? (
          <button type="button" onClick={fallen ? restore : fall} className="label px-3 py-4 underline underline-offset-4 hover:text-ultra">
            {fallen ? "Put the words back" : "Drop the floor"}
          </button>
        ) : null}
      </div>
    </section>
  );
}

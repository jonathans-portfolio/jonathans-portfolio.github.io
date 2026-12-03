"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { interTight } from "@/fonts/interTight";
import { useReduced } from "@/components/motion/MotionProvider";
import { ScrollTrigger } from "@/lib/gsap";

const GlassScene = dynamic(() => import("./HourOfGlassScene"), { ssr: false, loading: () => <div className="absolute inset-0 bg-[#f5f5f2]" /> });

const BEATS = [
  "This is a watch.",
  "Its case is one block of glass.",
  "You don't see the device. You see the time, bent.",
  "The Hour. Made of glass.",
];

export default function HourOfGlass() {
  const reduced = useReduced();
  const wrap = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    if (reduced || !wrap.current) return;
    const st = ScrollTrigger.create({
      trigger: wrap.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (s) => {
        progress.current = s.progress;
        setBeat(Math.min(BEATS.length - 1, Math.floor(s.progress * BEATS.length)));
      },
    });
    return () => st.kill();
  }, [reduced]);

  return (
    <div className={`${interTight.className} bg-[#f5f5f2] text-[#111]`}>

      {reduced ? (
        <section aria-label="The reveal, as a still" className="relative">
          <div className="relative h-[80svh]">
            <GlassScene progress={progress} still family={interTight.style.fontFamily} />
          </div>
          <ol className="shell grid gap-6 py-16 md:grid-cols-4">
            {BEATS.map((b, k) => (
              <li key={b} className="text-[1.4rem] font-medium leading-tight tracking-[-0.02em]">
                <span className="label mb-2 block text-[#8a8f98]">Beat {k + 1}</span>
                {b}
              </li>
            ))}
          </ol>
        </section>
      ) : (
        <section ref={wrap} aria-label="The reveal: scroll to turn the glass" className="relative h-[420vh]">
          <div className="sticky top-0 h-[100svh] overflow-hidden">
            <GlassScene progress={progress} family={interTight.style.fontFamily} />
            <div className="pointer-events-none absolute inset-x-0 bottom-[9svh] text-center">
              <p key={beat} className="mx-auto max-w-[22ch] animate-[glassIn_900ms_cubic-bezier(0.2,0.8,0.2,1)] px-4 text-[length:clamp(1.5rem,3.2vw,2.8rem)] font-medium leading-[1.1] tracking-[-0.03em]">
                {BEATS[beat]}
              </p>
              <p className="label mt-4 text-[#8a8f98]">
                {beat + 1} / {BEATS.length}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* orthographic close */}
      <section aria-labelledby="hg-ortho" className="shell grid-12 gap-y-10 py-[var(--s-10)]">
        <div className="col-span-12 md:col-span-4">
          <h2 id="hg-ortho" className="text-[length:clamp(1.8rem,3vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            Nothing to hide. Literally.
          </h2>
          <p className="mt-4 max-w-[40ch] text-[1.05rem] leading-relaxed text-[#111]/65">
            The whole campaign runs on one property: transparency. Every frame refracts its own copy, so the headline is always seen through the product.
          </p>
        </div>
        <div className="col-span-12 grid grid-cols-3 gap-4 md:col-span-7 md:col-start-6">
          {[
            { k: "Front", w: 38, h: 46, r: 9 },
            { k: "Side", w: 11, h: 46, r: 5 },
            { k: "Top", w: 38, h: 11, r: 5 },
          ].map((v) => (
            <figure key={v.k} className="flex flex-col">
              <span className="light-sweep block">
              <svg viewBox="0 0 60 60" className="block aspect-square w-full border border-[#111]/10 bg-white" aria-hidden>
                <rect x={30 - v.w / 2} y={30 - v.h / 2} width={v.w} height={v.h} rx={v.r} fill="#e9eef2" stroke="#111" strokeWidth="0.3" />
                <rect x={30 - v.w / 2 + 2} y={30 - v.h / 2 + 2} width={Math.max(1, v.w * 0.12)} height={v.h - 4} rx={v.r / 2} fill="#fff" />
                <line x1={30 - v.w / 2} y1={56} x2={30 + v.w / 2} y2={56} stroke="#8a8f98" strokeWidth="0.25" />
              </svg>
              </span>
              <figcaption className="label mt-2 text-[#8a8f98]">{v.k} · {v.w}×{v.h} mm</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <style>{`@keyframes glassIn{from{opacity:0;filter:blur(8px);transform:translateY(10px)}to{opacity:1;filter:blur(0);transform:none}}`}</style>
    </div>
  );
}

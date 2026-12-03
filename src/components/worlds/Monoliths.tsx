"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useReduced } from "@/components/motion/MotionProvider";
import { PlayToggle } from "@/components/motion/PlayToggle";
import { useInView } from "@/lib/hooks";

const Scene = dynamic(() => import("./MonolithsScene"), { ssr: false, loading: () => <div className="absolute inset-0 bg-[#0e0e10]" /> });

export const LOOP = 16;

export default function Monoliths() {
  const reduced = useReduced();
  const [playing, setPlaying] = useState(!reduced);
  const clock = useRef(reduced ? LOOP / 2 : LOOP / 2 - 2.5);
  const tc = useRef<HTMLSpanElement>(null);
  const scrub = useRef<HTMLInputElement>(null);
  const [wrap, inView] = useInView<HTMLDivElement>();

  useEffect(() => {
    setPlaying(!reduced);
    if (reduced) clock.current = LOOP / 2;
  }, [reduced]);

  const onTick = (t: number) => {
    const s = t % LOOP;
    const frames = Math.floor((s % 1) * 24);
    if (tc.current) tc.current.textContent = `00:00:${String(Math.floor(s)).padStart(2, "0")}:${String(frames).padStart(2, "0")}`;
    if (scrub.current && document.activeElement !== scrub.current) scrub.current.value = String(s);
  };

  return (
    <div className="bg-[#0e0e10] text-[#d9d4c7]">
      <section ref={wrap} aria-labelledby="work-title" className="relative flex h-[100svh] min-h-[560px] flex-col">
        <div className="h-[10svh] shrink-0 bg-black" aria-hidden />
        <div className="relative flex-1">
          <Scene clock={clock} playing={playing && inView} onTick={onTick} still={reduced} />
          <div className="shell pointer-events-none absolute inset-x-0 top-4 flex justify-between">
            <p className="label tabular-nums">
              TC <span ref={tc}>00:00:08:00</span>
            </p>
          </div>
        </div>
        <div className="shell flex min-h-[10svh] shrink-0 flex-wrap items-center gap-x-6 gap-y-2 bg-black py-3">
          <p aria-hidden="true" className="label tracking-[0.3em]">Monoliths</p>
          <PlayToggle playing={playing} onToggle={() => setPlaying((p) => !p)} label="dolly" />
          <label className="label flex flex-1 items-center gap-3">
            <span className="shrink-0">Camera path</span>
            <input
              ref={scrub}
              type="range"
              min={0}
              max={LOOP}
              step={0.01}
              defaultValue={clock.current}
              onChange={(e) => {
                setPlaying(false);
                clock.current = +e.target.value;
              }}
              className="w-full accent-[#2d2be6]"
              aria-label="Scrub the camera path; the word is legible at 8 seconds"
            />
          </label>
          <button type="button" className="label underline underline-offset-4 hover:text-white" onClick={() => { setPlaying(false); clock.current = LOOP / 2; }}>
            Jump to where it reads
          </button>
        </div>
      </section>
      <section className="shell grid-12 gap-y-8 py-[var(--s-9)]">
        <h2 className="display col-span-12 text-[length:var(--step-4)] md:col-span-6" style={{ ["--wdth" as string]: 90 }}>
          Stones that spell from one place only
        </h2>
        <div className="col-span-12 space-y-4 text-[1.02rem] leading-relaxed text-[#d9d4c7]/75 md:col-span-5 md:col-start-8">
          <p>An ident for a fictional design school&rsquo;s open studios. Four extruded letters stand in a field at different depths and sizes, some half-buried and some raised on rubble.</p>
          <p>Each one is scaled by its distance from a single camera position, so at eight seconds into the dolly they line up and read MAKE. Everywhere else they&rsquo;re just a landscape. It&rsquo;s a perspective trick in stone.</p>
        </div>
      </section>
    </div>
  );
}

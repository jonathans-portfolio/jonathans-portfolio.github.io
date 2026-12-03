"use client";

import { useEffect, useRef, useState } from "react";
import { useReduced } from "@/components/motion/MotionProvider";
import { useInView } from "@/lib/hooks";

type Sting = { id: string; name: string; beat: string; colour: string };

/** Eight five-second logo animations, rendered from HTML with HyperFrames. Files live in /public/video/logos. */
const STINGS: Sting[] = [
  { id: "zawli", name: "Zawli", beat: "Letters rise from a slot, the lime diamond spins down and lands on a pop.", colour: "#c2ee4f" },
  { id: "stackd", name: "STACKD", beat: "Three bars slam down to build the stack, the name slides out, the top bar flashes money green.", colour: "#3ddc97" },
  { id: "skyhunt", name: "Sky Hunt", beat: "A crosshair draws itself, the bird flies into the sights and locks on with a ding.", colour: "#ffc233" },
  { id: "dropoff", name: "Drop Off", beat: "The marigold tile pops in, the pin drops and bounces, and the check draws.", colour: "#ffb71b" },
  { id: "kazi-board", name: "Kazi Board", beat: "Four letters click into place and the green square bounces home.", colour: "#0e7c58" },
  { id: "paylink", name: "Paylink", beat: "Buyer and seller frames glide together and lock, then the dot drops onto the i.", colour: "#10b981" },
  { id: "dr-smiles", name: "Dr. Smiles", beat: "The tooth falls and bounces, the letters pop in, the crown lands with a ding.", colour: "#38bdf8" },
  { id: "shy-kampala", name: "SHY Kampala", beat: "A slate disc, a gold hairline drawn around it, and a slow shine. Quiet on purpose.", colour: "#c19a5b" },
];

const src = (id: string, ext: "mp4" | "jpg") => `/video/logos/${id}.${ext}`;

export default function LogoStings() {
  const reduced = useReduced();
  const [index, setIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(!reduced);
  const [progress, setProgress] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const [wrap, inView] = useInView<HTMLDivElement>();
  const sting = STINGS[index];

  useEffect(() => setPlaying(!reduced), [reduced]);

  // play while on screen; pause when scrolled away or paused
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (playing && inView) v.play().catch(() => setPlaying(false));
    else v.pause();
  }, [playing, inView, index]);

  const choose = (i: number) => {
    setIndex(i);
    setProgress(0);
    setPlaying(true);
  };

  return (
    <div className="bg-[#0b0b10] text-[#ecebf2]">
      {/* warm the next sting so the reel doesn't stall between films */}
      <link rel="prefetch" href={src(STINGS[(index + 1) % STINGS.length].id, "mp4")} as="video" />
      <section ref={wrap} aria-labelledby="work-title" className="shell py-8 md:py-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p aria-hidden="true" className="label tracking-[0.3em] text-[#ecebf2]/70">
            LOGO STINGS · 8 × 5 S
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-pressed={playing}
              className="label inline-flex items-center gap-2 rounded-full border border-current/40 px-4 py-2 transition-colors hover:bg-white/10"
            >
              <span aria-hidden className="inline-block w-3 text-center">{playing ? "❚❚" : "▶"}</span>
              {playing ? "Pause" : "Play"}
            </button>
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-pressed={!muted}
              className={`label inline-flex items-center gap-2 rounded-full px-4 py-2 transition-colors ${muted ? "bg-ultra text-white hover:brightness-110" : "border border-current/40 hover:bg-white/10"}`}
            >
              <svg aria-hidden viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 6h2.5L8 3v10L4.5 10H2z" fill="currentColor" />
                {muted ? <path d="M11 6l4 4M15 6l-4 4" /> : <path d="M10.5 5.5a3.5 3.5 0 0 1 0 5M12.5 3.5a6.3 6.3 0 0 1 0 9" />}
              </svg>
              {muted ? "Turn sound on" : "Sound on"}
            </button>
          </div>
        </div>

        <div className="relative mt-5 overflow-hidden rounded-[20px] bg-black ring-1 ring-white/10 sm:rounded-[28px]">
          <video
            ref={video}
            key={sting.id}
            className="block aspect-video w-full"
            src={src(sting.id, "mp4")}
            poster={src(sting.id, "jpg")}
            muted={muted}
            playsInline
            preload="auto"
            aria-label={`${sting.name} logo animation`}
            onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime / (e.currentTarget.duration || 5))}
            onEnded={() => choose((index + 1) % STINGS.length)}
          />
          <span className="absolute inset-x-0 bottom-0 block h-1 bg-white/10" aria-hidden>
            <span className="block h-full origin-left" style={{ background: sting.colour, transform: `scaleX(${progress})` }} />
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <p className="headline text-[length:clamp(1.6rem,3vw,2.4rem)]" aria-live="polite">
            {sting.name}
          </p>
          <p className="label tabular-nums text-[#ecebf2]/60">
            {String(index + 1).padStart(2, "0")} / {String(STINGS.length).padStart(2, "0")}
          </p>
          <p className="w-full max-w-[60ch] text-[1rem] leading-relaxed text-[#ecebf2]/75">{sting.beat}</p>
        </div>

        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Choose a logo animation">
          {STINGS.map((s, i) => {
            const on = i === index;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => choose(i)}
                  aria-current={on}
                  className={`group block w-full overflow-hidden rounded-[16px] text-left ring-1 transition ${on ? "ring-2" : "ring-white/10 hover:ring-white/40"}`}
                  style={on ? { boxShadow: `0 0 0 2px ${s.colour}` } : undefined}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src(s.id, "jpg")} alt="" loading="lazy" className="block aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                  <span className="flex items-center gap-2 bg-white/5 px-3 py-2 text-[0.9rem] font-medium">
                    <span aria-hidden className="h-2 w-2 shrink-0 rounded-full" style={{ background: s.colour }} />
                    {s.name}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="shell grid-12 gap-y-8 py-[var(--s-9)]">
        <h2 className="col-span-12 font-serif text-[length:var(--step-3)] italic leading-tight md:col-span-6">
          Five seconds to say who you are, and the sound does half the work.
        </h2>
        <div className="col-span-12 space-y-4 text-[1.02rem] leading-relaxed text-[#ecebf2]/75 md:col-span-5 md:col-start-8">
          <p>Each sting is built from the brand&rsquo;s own mark and typeface, then cut into parts so every piece can move on its own. The motion comes from what the product does: a stack gets built, a pin gets dropped, a buyer and a seller lock together.</p>
          <p>Every pop, click and ding is timed to the frame where something lands, so the sound and the picture hit together. They&rsquo;re written as HTML and rendered to 1080p video, so any of them can be re-timed or re-coloured in minutes.</p>
        </div>
      </section>
    </div>
  );
}

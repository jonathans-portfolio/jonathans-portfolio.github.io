"use client";

import { useEffect, useRef, useState } from "react";
import { saira } from "@/fonts/saira";
import { useReduced } from "@/components/motion/MotionProvider";
import { fitCanvas, useInView, useRaf } from "@/lib/hooks";
import { mulberry32 } from "@/lib/noise";
import { gsap } from "@/lib/gsap";
import { PlayToggle } from "@/components/motion/PlayToggle";
import { CountUp } from "@/components/motion/effects";

const INK = "#07080b";
const BONE = "#e8e6df";
const RED = "#c8102e";

type Light = { lane: number; t: number; speed: number; red: boolean; size: number };

/** Long-exposure night road: light accumulates and decays like a real exposure. */
function NightRoad({ playing }: { playing: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const lights = useRef<Light[]>([]);
  const [wrap, inView] = useInView<HTMLDivElement>("100px");

  useEffect(() => {
    const rand = mulberry32(3);
    lights.current = Array.from({ length: 46 }, (_, i) => ({
      lane: Math.floor(rand() * 4),
      t: rand(),
      speed: 0.08 + rand() * 0.12,
      red: i === 7,
      size: 0.6 + rand() * 1.4,
    }));
    // paint one long exposure immediately so a still frame is never empty
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    const [w, h, dpr] = fitCanvas(c);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = INK;
    ctx.fillRect(0, 0, w, h);
    for (let k = 0; k < 220; k++) step(ctx, w, h, 1 / 30, true);
  }, []);

  const step = (ctx: CanvasRenderingContext2D, w: number, h: number, dt: number, still = false) => {
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = still ? "rgba(7,8,11,0.012)" : "rgba(7,8,11,0.045)";
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";
    const vx = w * 0.62;
    const vy = h * 0.46;
    for (const l of lights.current) {
      const t0 = l.t;
      l.t += dt * l.speed * (l.red ? 0.8 : 1);
      if (l.t > 1) l.t -= 1;
      const pos = (t: number) => {
        // lanes sweep from the vanishing point toward the viewer on a gentle curve
        const e = t * t * t;
        const laneX = (l.lane - 1.5) * w * 0.42;
        const x = vx + laneX * e - Math.sin(t * 2.4) * w * 0.08 * e;
        const y = vy + (h * 0.62) * e;
        return [x, y, e] as const;
      };
      const [x0, y0] = pos(t0);
      const [x1, y1, e1] = pos(l.t < t0 ? 1 : l.t);
      const width = (0.4 + e1 * 5) * l.size;
      ctx.strokeStyle = l.red ? "rgba(200,16,46,0.95)" : l.lane < 2 ? "rgba(255,240,214,0.55)" : "rgba(232,230,223,0.32)";
      ctx.lineWidth = width;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    }
  };

  useRaf((_, dt) => {
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    const [w, h, dpr] = fitCanvas(c);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    step(ctx, w, h, dt);
  }, playing && inView);

  return (
    <div ref={wrap} className="absolute inset-0">
      <canvas ref={canvas} className="h-full w-full" aria-hidden />
    </div>
  );
}

const SPECS = [
  { k: "0–100 km/h", v: "3.1", u: "s" },
  { k: "Top speed", v: "290", u: "km/h" },
  { k: "Range (invented)", v: "520", u: "km" },
  { k: "Engine noise at 200 km/h", v: "0", u: "dB" },
  { k: "Charge 10–80%", v: "17", u: "min" },
  { k: "Mass", v: "1,890", u: "kg" },
];

export default function ZeroDecibels() {
  const reduced = useReduced();
  const [playing, setPlaying] = useState(!reduced);
  const [sound, setSound] = useState(false);
  const profile = useRef<SVGPathElement>(null);

  useEffect(() => setPlaying(!reduced), [reduced]);

  useEffect(() => {
    const p = profile.current;
    if (!p) return;
    const len = p.getTotalLength();
    if (reduced) {
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: 0 });
      return;
    }
    const tw = gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: p, start: "top 85%", end: "bottom 45%", scrub: 0.8 } });
    return () => {
      tw.scrollTrigger?.kill();
      tw.kill();
    };
  }, [reduced]);

  return (
    <div className={`${saira.className} bg-[#07080b] text-[#e8e6df]`}>
      <section className="relative h-[100svh] min-h-[560px] overflow-hidden" aria-labelledby="work-title">
        <NightRoad playing={playing} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,8,11,0.7)_0%,transparent_30%,transparent_70%,rgba(7,8,11,0.85)_100%)]" aria-hidden />
        <div className="shell absolute inset-x-0 top-8">
        </div>
        <div className="shell absolute inset-x-0 bottom-8 grid-12 items-end">
          <div className="col-span-12 md:col-span-7">
            <p aria-hidden="true" className="text-[length:clamp(1.1rem,1.6vw,1.4rem)] font-light uppercase tracking-[0.5em]">
              Zero Decibels
            </p>
            <p className="mt-3 text-[length:clamp(2.4rem,7vw,7rem)] font-semibold uppercase leading-[0.86] tracking-[-0.01em]" style={{ fontVariationSettings: '"wdth" 75' }}>
              The fastest thing
              <br />
              you&rsquo;ll never hear.
            </p>
          </div>
          <div className="col-span-12 mt-6 flex flex-col items-start gap-3 md:col-span-4 md:col-start-9 md:items-end">
            <Waveform />
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSound((s) => !s)}
                aria-pressed={sound}
                className="label border border-[#e8e6df]/60 px-3 py-2 hover:bg-[#e8e6df] hover:text-[#07080b]"
              >
                Sound: {sound ? "on" : "off"}
              </button>
              <PlayToggle playing={playing} onToggle={() => setPlaying((p) => !p)} label="exposure" />
            </div>
            <p className="label max-w-[30ch] text-right text-[#e8e6df]/60" aria-live="polite">
              {sound ? "Sound is on. That flat line is 0–100 km/h. Listen again." : "Turn the sound on. Nothing will change. That is the point."}
            </p>
          </div>
        </div>
      </section>

      {/* single-line profile + manual */}
      <section className="shell py-[var(--s-10)]" aria-labelledby="zd-manual">
        <p className="label text-[#e8e6df]/50">Fig. 1 · Side elevation, one continuous line (invented coupé)</p>
        <svg viewBox="0 0 1200 360" className="mt-6 w-full" role="img" aria-label="Side profile of an invented electric coupé drawn as one continuous line">
          <path
            ref={profile}
            d="M40 270 L130 270 C150 270 160 230 205 230 C250 230 262 270 282 270 L420 270 C 420 270 470 268 520 262 L 760 262 C 780 262 790 230 835 230 C 880 230 892 270 912 270 L 1110 270 C 1150 268 1165 240 1150 222 C 1120 196 1040 186 980 176 C 900 162 820 120 730 96 C 660 80 560 78 470 92 C 400 104 330 140 280 170 C 220 196 120 204 80 214 C 50 222 40 246 40 270 Z M 205 270 m -34 0 a 34 34 0 1 0 68 0 a 34 34 0 1 0 -68 0 M 835 270 m -34 0 a 34 34 0 1 0 68 0 a 34 34 0 1 0 -68 0 M 470 110 C 540 100 640 102 720 118 L 760 168 L 420 168 Z"
            fill="none"
            stroke="#e8e6df"
            strokeWidth="1.6"
          />
          <circle cx="1146" cy="224" r="5" fill="#c8102e" />
          <line x1="40" y1="320" x2="1160" y2="320" stroke="#e8e6df" strokeOpacity="0.4" />
          <line x1="40" y1="312" x2="40" y2="328" stroke="#e8e6df" strokeOpacity="0.4" />
          <line x1="1160" y1="312" x2="1160" y2="328" stroke="#e8e6df" strokeOpacity="0.4" />
          <text x="600" y="345" textAnchor="middle" className="f-mono" fontSize="13" fill="#e8e6df" fillOpacity="0.6">4,520 mm</text>
        </svg>

        <div className="grid-12 mt-[var(--s-9)] gap-y-8">
          <div className="col-span-12 md:col-span-4">
            <p className="label text-[#c8102e]">Workshop manual · Section 0</p>
            <h2 id="zd-manual" className="mt-3 text-[length:clamp(1.8rem,3.4vw,3rem)] font-medium uppercase leading-[0.95]" style={{ fontVariationSettings: '"wdth" 80' }}>
              Specification, quietly
            </h2>
            <p className="mt-4 max-w-[36ch] text-[1.02rem] leading-relaxed text-[#e8e6df]/70">
              The spec sheet is set like a service manual: small, exact, unbothered. The loudest claim on the page is a zero.
            </p>
          </div>
          <dl className="col-span-12 grid grid-cols-2 gap-px bg-[#e8e6df]/15 md:col-span-7 md:col-start-6 md:grid-cols-3">
            {SPECS.map((s) => (
              <div key={s.k} className="bg-[#07080b] p-4">
                <dt className="label text-[#e8e6df]/50">{s.k}</dt>
                <dd className={`mt-2 text-[length:clamp(2rem,4.4vw,3.6rem)] font-semibold tabular-nums leading-none ${s.u === "dB" ? "text-[#c8102e]" : ""}`} style={{ fontVariationSettings: '"wdth" 70' }}>
                  <CountUp value={parseFloat(s.v.replace(",", ""))} decimals={s.v.includes(".") ? 1 : 0} />
                  <span className="ml-1 text-[0.32em] font-normal uppercase tracking-[0.2em]">{s.u}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="mt-[var(--s-10)] grid gap-4 md:grid-cols-3">
          {["Silence is standard.", "Hear the tyres. Only the tyres.", "Leave quietly. Arrive early."].map((t, i) => (
            <div key={t} className="relative flex aspect-[3/4] flex-col justify-between border border-[#e8e6df]/15 p-5">
              <span className="label text-[#e8e6df]/50">Poster {i + 1}/3</span>
              <svg viewBox="0 0 100 20" className="w-full" aria-hidden>
                <line x1="0" y1="10" x2="100" y2="10" stroke={i === 1 ? RED : BONE} strokeWidth="0.6" />
              </svg>
              <span className="text-[length:clamp(1.4rem,2.4vw,2.2rem)] font-light uppercase leading-[1] tracking-[0.06em]">{t}</span>
            </div>
          ))}
          <figcaption className="label md:col-span-3 text-[#e8e6df]/50">Print campaign: three whispers, one flat line each.</figcaption>
        </figure>
      </section>
    </div>
  );
}

function Waveform() {
  return (
    <svg viewBox="0 0 260 60" className="h-14 w-[260px] max-w-full" role="img" aria-label="Oscilloscope reading: a perfectly flat line at zero decibels">
      {Array.from({ length: 11 }, (_, i) => (
        <line key={i} x1={i * 26} y1="0" x2={i * 26} y2="60" stroke={BONE} strokeOpacity="0.12" />
      ))}
      <line x1="0" y1="30" x2="260" y2="30" stroke={RED} strokeWidth="1.5" />
      <text x="258" y="12" textAnchor="end" className="f-mono" fontSize="10" fill={BONE} fillOpacity="0.6">0.0 dB</text>
    </svg>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { useReduced } from "@/components/motion/MotionProvider";
import { createNoise2D } from "@/lib/noise";
import { gsap } from "@/lib/gsap";

const RAMP = [
  { m: 1600, c: "#2f3b2a", ink: "#e9e1cf", name: "Forest floor" },
  { m: 1750, c: "#45553a", ink: "#e9e1cf", name: "Banana shade" },
  { m: 1900, c: "#7c8a5c", ink: "#1f261b", name: "Arabica leaf" },
  { m: 2050, c: "#b5b48a", ink: "#1f261b", name: "Ridge grass" },
  { m: 2200, c: "#d8d3bd", ink: "#1f261b", name: "Morning mist" },
  { m: 2300, c: "#e9e1cf", ink: "#1f261b", name: "Above the cloud" },
];
const COPPER = "#c8734a";

const FARMS = [
  { name: "Bulambuli", m: 1680, seed: 2 },
  { name: "Kapchorwa", m: 1860, seed: 5 },
  { name: "Sipi", m: 2010, seed: 9 },
  { name: "Kween", m: 2240, seed: 13 },
];

/** The logo is the farm's own contour lines: a generative mark per lot. */
function ContourMark({ seed, m, size = 120, stroke = "currentColor", accent = COPPER }: { seed: number; m: number; size?: number; stroke?: string; accent?: string }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden>
      <ContourPaths seed={seed} m={m} stroke={stroke} accent={accent} />
    </svg>
  );
}

function ContourPaths({ seed, m, stroke = "currentColor", accent = COPPER }: { seed: number; m: number; stroke?: string; accent?: string }) {
  const paths = useMemo(() => {
    const n = createNoise2D(seed);
    const rings = 3 + Math.round((m - 1600) / 140);
    const out: string[] = [];
    for (let k = 0; k < rings; k++) {
      const base = 46 - k * (40 / rings);
      let d = "";
      for (let i = 0; i <= 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        const r = base * (1 + 0.16 * n(Math.cos(a) * 1.3 + k * 0.2, Math.sin(a) * 1.3 + k * 0.2));
        d += `${i ? "L" : "M"}${(60 + Math.cos(a) * r).toFixed(2)} ${(60 + Math.sin(a) * r * 0.86).toFixed(2)}`;
      }
      out.push(d + "Z");
    }
    return out;
  }, [seed, m]);
  return (
    <g>
      {paths.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={i === paths.length - 2 ? accent : stroke} strokeWidth={i === paths.length - 2 ? 2.2 : 1.2} />
      ))}
      <circle cx="60" cy="60" r="2.4" fill={accent} />
    </g>
  );
}

function Bag({ farm, colour }: { farm: (typeof FARMS)[number]; colour: (typeof RAMP)[number] }) {
  return (
    <figure className="flex flex-col items-center">
      <svg viewBox="0 0 200 280" className="w-full max-w-[220px] drop-shadow-[0_18px_22px_rgba(0,0,0,0.25)]" role="img" aria-label={`Coffee bag for the ${farm.name} lot`}>
        <path d="M30 22 L170 22 L178 262 Q100 272 22 262 Z" fill={colour.c} />
        <path d="M30 22 L170 22 L172 40 L28 40 Z" fill="#000" opacity="0.15" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1={34 + i * 26} y1={24} x2={36 + i * 26} y2={38} stroke="#fff" strokeOpacity="0.25" />
        ))}
        <g transform="translate(40 58)">
          <ContourPaths seed={farm.seed} m={farm.m} stroke={colour.ink} />
        </g>
        <text x="100" y="206" textAnchor="middle" className="f-serif" fontSize="26" fontWeight="600" fill={colour.ink}>Elgon</text>
        <text x="100" y="224" textAnchor="middle" className="f-mono" fontSize="9" letterSpacing="2" fill={colour.ink}>{farm.name.toUpperCase()} · {farm.m} M</text>
        <rect x="70" y="236" width="60" height="14" fill={COPPER} />
        <text x="100" y="246" textAnchor="middle" className="f-mono" fontSize="8" fill="#fff">MEDIUM ROAST</text>
      </svg>
      <figcaption className="label mt-3">Lot · {farm.name}</figcaption>
    </figure>
  );
}

export default function ElgonAltitude() {
  const reduced = useReduced();
  const root = useRef<HTMLDivElement>(null);
  const meter = useRef<HTMLSpanElement>(null);
  const needle = useRef<HTMLSpanElement>(null);
  const [band, setBand] = useState(0);
  const [farm, setFarm] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (s) => {
        const m = 1600 + s.progress * 700;
        if (meter.current) meter.current.textContent = Math.round(m).toLocaleString("en");
        if (needle.current) needle.current.style.transform = `translateY(${(1 - s.progress) * 100}%)`;
        const b = RAMP.findIndex((r, i) => m < (RAMP[i + 1]?.m ?? 9999));
        setBand((old) => (old === b ? old : b));
      },
    });
    return () => st.kill();
  }, []);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setFarm((f) => (f + 1) % FARMS.length), 2400);
    return () => window.clearInterval(id);
  }, [reduced]);

  const c = RAMP[Math.max(0, band)];

  return (
    <div ref={root} className="relative transition-colors duration-700" style={{ background: c.c, color: c.ink }}>
      {/* the altimeter */}
      <div className="pointer-events-none sticky top-0 z-10 h-0">
        <div className="absolute right-[var(--margin)] top-[92px] flex items-stretch gap-3">
          <div className="text-right">
            <p className="label opacity-70">Altimeter</p>
            <p className="font-mono text-[length:clamp(1.6rem,3vw,2.6rem)] tabular-nums leading-none">
              <span ref={meter}>1,600</span>
              <span className="text-[0.45em]"> m</span>
            </p>
            <p className="label mt-1 opacity-70">{c.name}</p>
          </div>
          <span className="relative w-[3px] overflow-hidden bg-current/20" style={{ height: 120 }}>
            <span ref={needle} className="absolute inset-0 bg-[#c8734a]" style={{ transform: "translateY(100%)" }} />
          </span>
        </div>
      </div>

      <header className="shell flex min-h-[92svh] flex-col justify-end pb-14 pt-12">
        <div className="mt-6 flex flex-wrap items-end gap-8">
          <ContourMark seed={FARMS[farm].seed} m={FARMS[farm].m} size={160} />
          <p aria-hidden="true" className="font-serif text-[length:clamp(3.6rem,11vw,10rem)] font-semibold leading-[0.85] tracking-[-0.035em]">
            Elgon
            <br />
            <span className="italic font-normal">Altitude</span>
          </p>
        </div>
        <p className="mt-8 max-w-[52ch] text-[1.1rem] leading-relaxed opacity-85">
          Altitude changes flavour, so altitude drives the identity. Each farm&rsquo;s logo is drawn from its own contour lines, the colour is set by metres above sea level, and this page climbs from 1,600 to 2,300 m as you read.
        </p>
        <p className="label mt-4 opacity-70" aria-live="polite">Mark shown: {FARMS[farm].name} lot, {FARMS[farm].m} m</p>
      </header>

      <Station m="1,600 m" title="One rule, endless marks">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {FARMS.map((f) => (
            <figure key={f.name} className="flex flex-col items-start">
              <ContourMark seed={f.seed} m={f.m} size={130} />
              <figcaption className="mt-2">
                <span className="block font-serif text-[1.2rem]">{f.name}</span>
                <span className="label opacity-70">{f.m} m · {3 + Math.round((f.m - 1600) / 140)} contours</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-6 max-w-[56ch] opacity-85">The higher the farm, the more contour rings its mark carries. The second ring from the centre is always copper: the roast line.</p>
      </Station>

      <Station m="1,900 m" title="Colour by metres">
        <div className="grid grid-cols-3 gap-px overflow-hidden border border-current/30 sm:grid-cols-6">
          {RAMP.map((r) => (
            <div key={r.m} className="flex aspect-[3/4] flex-col justify-between p-3" style={{ background: r.c, color: r.ink }}>
              <span className="label">{r.m} m</span>
              <span>
                <span className="block font-serif text-[1rem] leading-tight">{r.name}</span>
                <span className="label opacity-70">{r.c}</span>
              </span>
            </div>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-3">
          <span className="h-8 w-8" style={{ background: COPPER }} />
          <p className="label">Copper {COPPER}: the roast. The only colour that never changes.</p>
        </div>
      </Station>

      <Station m="2,050 m" title="Packaging">
        <FlavourSpin />
        <p className="label mb-4 mt-10 opacity-70">The full range</p>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {FARMS.map((f, i) => (
            <Bag key={f.name} farm={f} colour={RAMP[Math.min(RAMP.length - 1, i + 1)]} />
          ))}
        </div>
      </Station>

      <Station m="2,200 m" title="Applications">
        <div className="grid gap-6 md:grid-cols-3">
          <figure className="border border-current/25 p-5">
            <svg viewBox="0 0 200 200" className="w-full" role="img" aria-label="Takeaway cup with contour band">
              <path d="M55 40 L145 40 L134 180 L66 180 Z" fill="#f4efe3" stroke="#1f261b" strokeWidth="1.5" />
              <rect x="50" y="30" width="100" height="12" rx="3" fill="#2f3b2a" />
              <path d="M59 92 L141 92 L137 140 L63 140 Z" fill="#2f3b2a" />
              <text x="100" y="121" textAnchor="middle" className="f-serif" fontSize="18" fill="#e9e1cf">Elgon</text>
              <line x1="63" y1="135" x2="137" y2="135" stroke={COPPER} strokeWidth="2" />
            </svg>
            <figcaption className="label mt-2">Takeaway cup</figcaption>
          </figure>
          <figure className="border border-current/25 p-5">
            <svg viewBox="0 0 200 200" className="w-full" role="img" aria-label="Shop sign showing today's altitude">
              <rect x="20" y="30" width="160" height="110" fill="#2f3b2a" />
              <text x="100" y="72" textAnchor="middle" className="f-serif" fontSize="26" fill="#e9e1cf">Elgon</text>
              <text x="100" y="94" textAnchor="middle" className="f-mono" fontSize="9" letterSpacing="2" fill="#e9e1cf">TODAY POURING FROM</text>
              <text x="100" y="124" textAnchor="middle" className="f-mono" fontSize="22" fill={COPPER}>2,010 m</text>
              <line x1="60" y1="140" x2="60" y2="190" stroke="#1f261b" strokeWidth="4" />
              <line x1="140" y1="140" x2="140" y2="190" stroke="#1f261b" strokeWidth="4" />
            </svg>
            <figcaption className="label mt-2">Shop sign: the altitude board</figcaption>
          </figure>
          <figure className="border border-current/25 p-5">
            <svg viewBox="0 0 200 200" className="w-full" role="img" aria-label="Tote bag">
              <path d="M70 40 Q100 0 130 40" fill="none" stroke="#1f261b" strokeWidth="5" />
              <rect x="40" y="40" width="120" height="140" fill="#e9e1cf" stroke="#1f261b" strokeWidth="1.5" />
              <g transform="translate(70 70) scale(0.5)">
                <ContourPaths seed={13} m={2240} stroke="#2f3b2a" />
              </g>
              <text x="100" y="160" textAnchor="middle" className="f-mono" fontSize="8" letterSpacing="2" fill="#1f261b">GROWN UPHILL</text>
            </svg>
            <figcaption className="label mt-2">Tote</figcaption>
          </figure>
        </div>
      </Station>

      <Station m="2,300 m" title="Guidelines, in brief">
        <ol className="grid gap-4 md:grid-cols-2">
          {[
            ["Generate, don't draw", "Every lot's mark comes from its farm's elevation data. Never hand-edit a contour."],
            ["Altitude sets colour", "Pick the ramp colour nearest the farm's altitude. Copper is reserved for the roast line."],
            ["Serif speaks, mono measures", "Newsreader for names and voice. Plex Mono only for numbers you could measure."],
            ["Leave the sky", "At least a third of any layout stays empty, like the air above the cloud line."],
          ].map(([k, v], i) => (
            <li key={k} className="border-t border-current/40 pt-3">
              <span className="label opacity-70">Rule {i + 1}</span>
              <p className="mt-1 font-serif text-[1.4rem] leading-tight">{k}</p>
              <p className="mt-1 opacity-80">{v}</p>
            </li>
          ))}
        </ol>
      </Station>
    </div>
  );
}

/** Flavour spin: pick a lot and the bag turns on its axis, landing on the new farm. */
function FlavourSpin() {
  const reduced = useReduced();
  const [lot, setLot] = useState(1);
  const [shown, setShown] = useState(1);
  const bag = useRef<HTMLDivElement>(null);
  const NOTES = ["Brown sugar, red apple", "Black tea, citrus peel", "Hibiscus, honey", "Jasmine, stone fruit"];
  const choose = (i: number) => {
    if (i === lot) return;
    setLot(i);
    if (reduced || !bag.current) {
      setShown(i);
      return;
    }
    gsap.timeline()
      .to(bag.current, { rotateY: 90, duration: 0.28, ease: "power2.in" })
      .add(() => setShown(i))
      .fromTo(bag.current, { rotateY: -90 }, { rotateY: 0, duration: 0.7, ease: "back.out(1.6)" });
  };
  const f = FARMS[shown];
  return (
    <div className="grid items-center gap-8 md:grid-cols-[1fr_1.1fr]">
      <div className="flex justify-center [perspective:900px]">
        <div ref={bag} className="w-[min(260px,70vw)] [transform-style:preserve-3d]">
          <Bag farm={f} colour={RAMP[Math.min(RAMP.length - 1, shown + 1)]} />
        </div>
      </div>
      <div>
        <p className="label opacity-70">Choose a lot · the bag turns to it</p>
        <div role="radiogroup" aria-label="Coffee lot" className="mt-3 grid grid-cols-2 gap-2">
          {FARMS.map((x, i) => (
            <button key={x.name} type="button" role="radio" aria-checked={lot === i} onClick={() => choose(i)} className={`border px-3 py-3 text-left transition-colors ${lot === i ? "border-current bg-current/10" : "border-current/30 hover:border-current"}`}>
              <span className="block font-serif text-[1.2rem]">{x.name}</span>
              <span className="label opacity-70">{x.m} m</span>
            </button>
          ))}
        </div>
        <p className="mt-5 font-serif text-[1.5rem] italic leading-snug" aria-live="polite">{NOTES[shown]}</p>
        <p className="label mt-1 opacity-70">Tasting notes (fictional) · higher farms taste brighter</p>
      </div>
    </div>
  );
}

function Station({ m, title, children }: { m: string; title: string; children: React.ReactNode }) {
  return (
    <section className="shell grid-12 min-h-[86svh] content-center gap-y-8 border-t border-current/20 py-[var(--s-9)]">
      <div className="col-span-12 md:col-span-3">
        <p className="label opacity-70">Station · {m}</p>
        <h2 className="mt-2 font-serif text-[length:var(--step-3)] leading-[1.05]">{title}</h2>
      </div>
      <div className="col-span-12 md:col-span-9">{children}</div>
    </section>
  );
}

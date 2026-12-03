"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";

const LAKE = "#0b4f6c";
const AMBER = "#ffb400";
const PAPER = "#f4f1e8";

function Logo({ size = 64, invert = false }: { size?: number; invert?: boolean }) {
  const c = invert ? PAPER : LAKE;
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden>
      <path d="M6 40 L20 40 Q26 40 28 34 Q32 24 36 34 Q38 40 44 40 L58 40" fill="none" stroke={c} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="6" cy="40" r="5" fill={AMBER} />
      <circle cx="58" cy="40" r="5" fill={c} />
    </svg>
  );
}

const ICONS: { n: string; d: React.ReactNode }[] = [
  { n: "Ferry", d: <><path d="M8 30 L56 30 L48 44 L16 44 Z" /><path d="M20 30 V20 H40 V30 M28 20 V14 H34" /><path d="M6 52 Q14 48 22 52 T38 52 T54 52" /></> },
  { n: "Life jacket", d: <><path d="M20 12 L28 12 Q32 20 36 12 L44 12 L48 50 L36 50 L32 28 L28 50 L16 50 Z" /><path d="M20 34 H44" /></> },
  { n: "Tickets", d: <><rect x="10" y="18" width="44" height="28" rx="3" /><path d="M38 18 V46" strokeDasharray="3 3" /></> },
  { n: "Luggage", d: <><rect x="16" y="22" width="32" height="28" rx="3" /><path d="M26 22 V16 H38 V22 M16 32 H48" /></> },
  { n: "Waiting", d: <><path d="M14 44 H50 M18 44 V34 H46 V44 M22 34 V26 H42 V34" /></> },
  { n: "Café", d: <><path d="M16 24 H42 V40 Q42 48 34 48 H24 Q16 48 16 40 Z M42 28 Q50 28 50 34 Q50 40 42 40" /></> },
  { n: "Information", d: <><circle cx="32" cy="32" r="20" /><path d="M32 28 V42 M32 21 V22" /></> },
  { n: "Step-free", d: <><circle cx="28" cy="16" r="4" /><path d="M28 22 V34 H40 L44 46 M28 28 H38" /><path d="M36 40 A10 10 0 1 1 22 30" /></> },
];

const STOPS = [
  { id: "port-bell", town: "North Pier", km: "0 km", title: "The mark", body: "One line, one wave, two piers. The logo is a route, so the identity can draw any route on the network with the same line weight." },
  { id: "entebbe", town: "Harbour Gate", km: "34 km", title: "Pictograms", body: "Eight pictograms on a 64-unit grid with a single 3-unit stroke, legible at 2 m on a sun-bleached pier sign or 24 px on a phone." },
  { id: "kalangala", town: "Island Point", km: "71 km", title: "The ticket", body: "The boarding pass is the route map. Your journey is drawn as the logo line, with your stop in amber." },
  { id: "bukakata", town: "Reed Bay", km: "98 km", title: "Hull livery", body: "The wave from the logo runs the full length of the hull, so the boat itself becomes the mark when seen from the shore." },
  { id: "jinja", town: "Lighthouse", km: "142 km", title: "Pier sign and timetable", body: "Times in Plex Mono, towns in Anybody at 82% width, so long names still fit a narrow pier post." },
];

export default function ZiwaLine() {
  const route = useRef<HTMLDivElement>(null);
  const boat = useRef<HTMLDivElement>(null);
  const [arrived, setArrived] = useState(0);

  useEffect(() => {
    if (!route.current) return;
    const st = ScrollTrigger.create({
      trigger: route.current,
      start: "top 40%",
      end: "bottom 60%",
      onUpdate: (s) => {
        if (boat.current) boat.current.style.top = `${s.progress * 100}%`;
        setArrived(Math.min(STOPS.length - 1, Math.floor(s.progress * STOPS.length + 0.15)));
      },
    });
    return () => st.kill();
  }, []);

  return (
    <div className="bg-[#f4f1e8] text-[#0b4f6c]">
      <header className="shell grid-12 items-end gap-y-6 pb-[var(--s-8)] pt-12">
        <div className="col-span-12 md:col-span-8">
          <div className="mt-4 flex items-center gap-5">
            <Logo size={96} />
            <p aria-hidden="true" className="display text-[length:clamp(3.4rem,10vw,9rem)]" style={{ ["--wdth" as string]: 82 }}>
              Ziwa Line
            </p>
          </div>
        </div>
        <p className="col-span-12 max-w-[46ch] text-[1.05rem] leading-relaxed md:col-span-4">
          A passenger ferry network for the lakeshore towns of a great lake (<em>ziwa</em> is Swahili for lake). The case study is a journey: ride the line and each stop shows one part of the system.
        </p>
      </header>

      <div ref={route} className="shell relative pb-[var(--s-10)]">
        {/* the line */}
        <div aria-hidden className="absolute bottom-[var(--s-10)] left-[calc(var(--margin)+14px)] top-0 w-[6px] rounded-full bg-[#0b4f6c] md:left-[calc(var(--margin)+30px)]" />
        <div ref={boat} aria-hidden className="absolute left-[calc(var(--margin)+3px)] top-0 z-10 -translate-y-1/2 md:left-[calc(var(--margin)+19px)]" style={{ top: 0 }}>
          <svg width="28" height="28" viewBox="0 0 28 28">
            <circle cx="14" cy="14" r="13" fill={AMBER} stroke={LAKE} strokeWidth="2" />
            <path d="M7 15 H21 L18 20 H10 Z M11 15 V11 H17 V15" fill={LAKE} />
          </svg>
        </div>

        <ol className="space-y-[var(--s-10)] pl-12 md:pl-24">
          {STOPS.map((s, i) => (
            <li key={s.id} className="relative">
              <span aria-hidden className={`absolute -left-[42px] top-1 h-6 w-6 rounded-full border-[5px] border-[#0b4f6c] transition-colors duration-500 md:-left-[74px] ${i <= arrived ? "bg-[#ffb400]" : "bg-[#f4f1e8]"}`} />
              <div className="grid-12 gap-y-6">
                <div className="col-span-12 md:col-span-4">
                  <p className="label opacity-70">Stop {i + 1} · {s.km}</p>
                  <h2 className="headline mt-1 break-words text-[length:clamp(2rem,3.4vw,3.2rem)]">{s.town}</h2>
                  <p className="label mt-3 text-[#0b4f6c]">{s.title}</p>
                  <p className="mt-2 max-w-[40ch] text-[1rem] leading-relaxed opacity-85">{s.body}</p>
                </div>
                <div className="col-span-12 md:col-span-8">
                  <StopArt id={s.id} />
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function StopArt({ id }: { id: string }) {
  switch (id) {
    case "port-bell":
      return (
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="grid aspect-square place-items-center bg-white"><Logo size={140} /></div>
          <div className="grid aspect-square place-items-center bg-[#0b4f6c]"><Logo size={140} invert /></div>
          <div className="flex aspect-square flex-col justify-between bg-[#ffb400] p-4">
            <Logo size={56} />
            <p className="display text-[length:var(--step-3)] leading-[0.9]" style={{ ["--wdth" as string]: 82 }}>Ziwa<br />Line</p>
          </div>
        </div>
      );
    case "entebbe":
      return (
        <div className="grid grid-cols-4 gap-px bg-[#0b4f6c]/25">
          {ICONS.map((ic) => (
            <figure key={ic.n} className="flex aspect-square flex-col items-center justify-center gap-2 bg-[#f4f1e8] p-3">
              <svg viewBox="0 0 64 64" className="w-[56%]" fill="none" stroke={LAKE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{ic.d}</svg>
              <figcaption className="label text-center text-[10px]">{ic.n}</figcaption>
            </figure>
          ))}
        </div>
      );
    case "kalangala":
      return (
        <figure className="mx-auto max-w-[620px] -rotate-2">
          <svg viewBox="0 0 620 260" className="w-full drop-shadow-[0_16px_20px_rgba(11,79,108,0.25)]" role="img" aria-label="Boarding pass from North Pier to Island Point">
            <path d="M0 10 Q0 0 10 0 H440 A14 14 0 0 0 468 0 H610 Q620 0 620 10 V250 Q620 260 610 260 H468 A14 14 0 0 0 440 260 H10 Q0 260 0 250 Z" fill="#fff" />
            <rect x="0" y="0" width="440" height="56" fill={LAKE} />
            <text x="24" y="36" className="f-mono" fontSize="14" letterSpacing="3" fill={PAPER}>ZIWA LINE · BOARDING PASS</text>
            <path d="M40 150 L120 150 Q140 150 150 130 Q170 96 190 130 Q200 150 220 150 L300 150 Q320 150 330 130 Q350 96 370 130 Q380 150 400 150" fill="none" stroke={LAKE} strokeWidth="6" strokeLinecap="round" />
            <circle cx="40" cy="150" r="9" fill={LAKE} />
            <circle cx="220" cy="150" r="7" fill="#fff" stroke={LAKE} strokeWidth="4" />
            <circle cx="400" cy="150" r="11" fill={AMBER} stroke={LAKE} strokeWidth="4" />
            <text x="40" y="190" textAnchor="middle" className="f-mono" fontSize="11" fill={LAKE}>NORTH PIER</text>
            <text x="220" y="190" textAnchor="middle" className="f-mono" fontSize="11" fill={LAKE}>HARBOUR GATE</text>
            <text x="400" y="190" textAnchor="middle" className="f-mono" fontSize="11" fill={LAKE}>ISLAND POINT</text>
            <text x="24" y="236" className="f-mono" fontSize="12" fill={LAKE}>DEP 07:40 · ARR 10:05 · DECK B</text>
            <text x="490" y="110" className="f-mono" fontSize="11" fill={LAKE}>SEAT</text>
            <text x="490" y="150" className="f-display" fontSize="44" fontWeight="800" fill={LAKE}>B14</text>
            {Array.from({ length: 18 }, (_, i) => (
              <rect key={i} x={490 + i * 6} y="190" width={i % 3 ? 2 : 4} height="40" fill={LAKE} />
            ))}
          </svg>
          <figcaption className="label mt-3 text-center">The pass draws your route with the logo line</figcaption>
        </figure>
      );
    case "bukakata":
      return (
        <figure>
          <svg viewBox="0 0 800 260" className="w-full" role="img" aria-label="Ferry hull with the wave livery">
            <rect width="800" height="260" fill="#cfe3e8" />
            <path d="M0 200 Q100 190 200 200 T400 200 T600 200 T800 200 V260 H0 Z" fill={LAKE} opacity="0.85" />
            <path d="M80 120 L720 120 L680 200 L120 200 Z" fill="#fff" stroke={LAKE} strokeWidth="3" />
            <path d="M120 170 L300 170 Q330 170 340 150 Q360 110 380 150 Q390 170 420 170 L680 170" fill="none" stroke={LAKE} strokeWidth="12" strokeLinecap="round" />
            <path d="M200 120 V70 H560 V120" fill="#fff" stroke={LAKE} strokeWidth="3" />
            {Array.from({ length: 9 }, (_, i) => (
              <rect key={i} x={222 + i * 36} y="84" width="22" height="18" rx="3" fill={i === 4 ? AMBER : LAKE} />
            ))}
            <text x="560" y="152" className="f-display" fontWeight="800" fontSize="18" fill={LAKE}>MV ISLANDER</text>
            <circle cx="545" cy="146" r="8" fill={AMBER} />
          </svg>
          <figcaption className="label mt-2">Livery · the logo wave runs the full hull</figcaption>
        </figure>
      );
    case "jinja":
      return (
        <div className="grid gap-6 sm:grid-cols-[180px_1fr]">
          <figure>
            <svg viewBox="0 0 160 320" className="w-full max-w-[180px]" role="img" aria-label="Pier sign post">
              <rect x="74" y="140" width="12" height="180" fill="#5b4a3a" />
              <rect x="10" y="10" width="140" height="140" fill={LAKE} />
              <g transform="translate(26 22) scale(0.9)">
                <path d="M6 40 L20 40 Q26 40 28 34 Q32 24 36 34 Q38 40 44 40 L58 40" fill="none" stroke={PAPER} strokeWidth="6" strokeLinecap="round" />
              </g>
              <text x="22" y="102" className="f-display" fontWeight="800" fontSize="16" letterSpacing="0.5" fill={PAPER}>LIGHTHOUSE</text>
              <text x="24" y="130" className="f-mono" fontSize="10" fill={AMBER}>PIER 2 · NILE SIDE</text>
            </svg>
          </figure>
          <div className="bg-[#0b4f6c] p-5 text-[#f4f1e8]">
            <p className="label text-[#ffb400]">Departures · Lighthouse pier</p>
            <table className="mt-3 w-full font-mono text-[0.95rem]">
              <thead>
                <tr className="label text-left text-[#f4f1e8]/60">
                  <th className="pb-2 font-normal">Time</th>
                  <th className="pb-2 font-normal">To</th>
                  <th className="pb-2 font-normal">Pier</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["06:50", "North Pier", "2"],
                  ["08:15", "Reed Bay", "1"],
                  ["11:30", "Island Point", "2"],
                  ["15:05", "Harbour Gate", "1"],
                  ["17:40", "North Pier (last)", "2"],
                ].map(([t, to, p], i) => (
                  <tr key={t} className="border-t border-[#f4f1e8]/15">
                    <td className={`py-2 tabular-nums ${i === 0 ? "text-[#ffb400]" : ""}`}>{t}</td>
                    <td className="py-2">{to}</td>
                    <td className="py-2">{p}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
  }
  return null;
}

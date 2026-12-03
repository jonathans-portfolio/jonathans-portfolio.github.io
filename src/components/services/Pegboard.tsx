"use client";

import { useState } from "react";
import { TLink } from "@/components/transition/TLink";
import { bySlug } from "@/content/projects";

type Tool = { id: string; name: string; tool: string; does: string; get: string[]; works: string[]; shape: React.ReactNode };

const TOOLS: Tool[] = [
  { id: "graphic", name: "Graphic design", tool: "Pencil", does: "Posters, editorial and print that hold a wall and reward a close look.", get: ["Posters and series", "Editorial layouts", "Print production files"], works: ["tension", "notes-on-rain"], shape: <path d="M10 54 L14 42 L46 10 L54 18 L22 50 Z M14 42 L22 50 M42 14 L50 22" /> },
  { id: "identity", name: "Brand identity", tool: "Stamp", does: "Identity systems built from one rule, so they flex without breaking.", get: ["Logo systems", "Colour and type systems", "Guidelines your team can use"], works: ["elgon-altitude", "ziwa-line"], shape: <path d="M26 8 H38 V26 Q50 28 50 38 V44 H14 V38 Q14 28 26 26 Z M10 44 H54 V52 H10 Z" /> },
  { id: "motion", name: "Motion graphics", tool: "Stopwatch", does: "Kinetic type, idents and loops: motion with a reason to move.", get: ["Idents and loops", "Kinetic typography", "Real-time and rendered motion"], works: ["specimen-in-motion", "laterite"], shape: <path d="M32 16 A20 20 0 1 1 31.9 16 Z M28 6 H36 M32 6 V16 M32 36 L42 26" /> },
  { id: "advertising", name: "Creative advertising", tool: "Megaphone", does: "Campaign ideas that turn a product's truth into a story people repeat.", get: ["Campaign concepts", "OOH and social", "Film scripts and boards"], works: ["seven-hills-one-stride", "zero-decibels"], shape: <path d="M8 26 H18 L46 12 V52 L18 38 H8 Z M18 38 L22 52 H28 L26 40 M52 26 Q58 32 52 38" /> },
  { id: "digital", name: "Digital experiences", tool: "Plug", does: "Websites and interactive pieces that feel like places, not pages.", get: ["Creative websites", "Interactive campaigns", "Front-end builds"], works: ["the-hour-made-of-glass", "city-mixtape"], shape: <path d="M22 8 V20 M42 8 V20 M14 20 H50 V32 Q50 44 36 44 V56 H28 V44 Q14 44 14 32 Z" /> },
  { id: "video", name: "Video editing", tool: "Scissors", does: "Cuts that keep rhythm: social cut-downs, launch films, case-study videos.", get: ["Edits and cut-downs", "Sound-aware pacing", "Captions and versions"], works: ["monoliths", "seven-hills-one-stride"], shape: <path d="M14 46 A8 8 0 1 0 14.1 46 Z M14 22 A8 8 0 1 0 14.1 22 Z M20 26 L56 46 M20 42 L56 22" /> },
  { id: "art", name: "Art direction", tool: "Loupe", does: "One idea held across every format, every supplier and every frame.", get: ["Creative direction", "Shoot and render direction", "Quality control"], works: ["hush-hours", "liquid-signal"], shape: <path d="M28 28 A16 16 0 1 0 28.1 28 Z M40 40 L56 56 M24 20 Q20 24 20 28" /> },
];

export function Pegboard() {
  const [active, setActive] = useState(0);
  const t = TOOLS[active];
  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div
        className="studio-night grid grid-cols-3 gap-2 rounded-[32px] p-4 sm:gap-4 sm:p-6"
        style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.07) 1.5px, transparent 2px), radial-gradient(60% 50% at 50% 20%, rgba(21,128,61,0.25), transparent 70%), linear-gradient(180deg,#121212,#070707)", backgroundSize: "22px 22px, 100% 100%, 100% 100%" }}
      >
        {TOOLS.map((tool, i) => {
          const on = i === active;
          return (
            <button
              key={tool.id}
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              aria-pressed={on}
              aria-controls="tool-detail"
              className="group relative flex aspect-square flex-col items-center justify-center outline-offset-2"
            >
              {/* painted outline: where the tool lives */}
              <svg viewBox="0 0 64 64" className="absolute h-[62%] w-[62%]" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.6" strokeDasharray="3 2.5" aria-hidden>
                {tool.shape}
              </svg>
              <svg
                viewBox="0 0 64 64"
                className={`relative h-[62%] w-[62%] transition-transform duration-500 ease-[var(--ease-settle)] ${on ? "-translate-y-3 translate-x-3 -rotate-12 drop-shadow-[6px_10px_6px_rgba(0,0,0,0.45)]" : "drop-shadow-[2px_3px_1px_rgba(0,0,0,0.35)]"}`}
                fill={on ? "#15803d" : "#f2f2f2"}
                stroke={on ? "#9fb4ff" : "#0b0b0f"}
                strokeWidth="1.4"
                strokeLinejoin="round"
                aria-hidden
              >
                {tool.shape}
              </svg>
              <span className={`label absolute bottom-1 text-[10px] ${on ? "text-white" : "text-white/60"}`}>{tool.name}</span>
            </button>
          );
        })}
      </div>

      <div id="tool-detail" aria-live="polite" className="brut flex flex-col rounded-[32px] bg-white p-7">
        <p className="label text-graphite">Tool {String(active + 1).padStart(2, "0")} · {t.tool}</p>
        <h2 className="headline mt-2 text-[length:var(--step-3)]" style={{ ["--wdth" as string]: 100 }}>{t.name}</h2>
        <p className="mt-3 text-[1.1rem] leading-relaxed">{t.does}</p>
        <p className="label mt-6 text-graphite">What you get</p>
        <ul className="mt-2 space-y-1.5">
          {t.get.map((g) => (
            <li key={g} className="flex gap-2"><span className="text-ultra">→</span>{g}</li>
          ))}
        </ul>
        <p className="label mt-6 text-graphite">Seen in the portfolio</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {t.works.map((s) => {
            const p = bySlug(s)!;
            return (
              <li key={s}>
                <TLink href={p.room === "02" ? `/posters#${s}` : `/work/${s}`} className="label inline-block border border-ink px-3 py-2 hover:bg-ink hover:text-plaster">
                  {p.title}
                </TLink>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

"use client";

import { ColourSound, EndlessStair, IsoCity, Moire, Sightlines, TypeGravity } from "./Experiments";

const ITEMS = [
  { n: "L-01", title: "Endless stair", status: "Study", note: "Four flights, always climbing, never higher. An optical-illusion staircase.", C: EndlessStair, span: "md:col-span-5", tilt: -1 },
  { n: "L-02", title: "Type gravity", status: "Experiment", note: "Click to drop the word again. Letters are bodies; the word is a pile.", C: TypeGravity, span: "md:col-span-7", tilt: 0.6 },
  { n: "L-03", title: "Moiré field", status: "Experiment", note: "Two identical grids; your pointer turns one of them. Interference is free imagery.", C: Moire, span: "md:col-span-4", tilt: 1.2 },
  { n: "L-04", title: "Sightlines", status: "Interaction study", note: "Every point turns to look at you. A prototype for the floor plan's sight cone.", C: Sightlines, span: "md:col-span-4", tilt: -0.8 },
  { n: "L-05", title: "Isometric city", status: "Generator", note: "Thirty-six plots, one seed. A sketch for a wayfinding identity that draws its own map.", C: IsoCity, span: "md:col-span-4", tilt: 0.4 },
  { n: "L-06", title: "Colour that sounds", status: "Unfinished", note: "Each hue plays as a pitch. It doesn't work yet: the reds sound wrong. Kept here to remind me.", C: ColourSound, span: "md:col-span-6 md:col-start-4", tilt: -0.5 },
];

export function LabBench() {
  return (
    <ul className="grid-12 gap-y-8">
      {ITEMS.map(({ n, title, status, note, C, span, tilt }) => (
        <li key={n} className={`col-span-12 ${span}`}>
          <figure className="swing border border-night-ink/20 bg-[#100f1d] transition-[rotate] duration-500 hover:!rotate-0" style={{ ["--tilt" as string]: `${tilt}deg` }}>
            <div className="flex items-center justify-between border-b border-night-ink/15 px-3 py-2">
              <span className="label text-night-ink/60">{n}</span>
              <span className={`label ${status === "Unfinished" ? "text-[#ff8f6b]" : "text-[#8f8dff]"}`}>{status}</span>
            </div>
            <div className="aspect-[5/4]">
              <C />
            </div>
            <figcaption className="border-t border-night-ink/15 p-3">
              <span className="headline block text-[length:var(--step-1)]" style={{ ["--wdth" as string]: 120 }}>{title}</span>
              <span className="mt-1 block text-[0.95rem] text-night-ink/70">{note}</span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

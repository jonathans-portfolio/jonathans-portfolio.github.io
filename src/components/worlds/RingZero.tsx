"use client";

import { useState } from "react";
import { Blueprint } from "@/components/motion/effects";

const INK = "#1e1e1c";
const BRASS = "#b08d57";
const PAPER = "#f1eee8";

type Part = "shell" | "thermal" | "sensor" | "battery" | "resin";
const PARTS: { id: Part; name: string; spec: string }[] = [
  { id: "shell", name: "Shell", spec: "Grade 5 titanium, bead-blast" },
  { id: "thermal", name: "Thermal element", spec: "Brass-faced Peltier, 0.6 °C pulse" },
  { id: "sensor", name: "Sensor window", spec: "PPG + skin temperature, sapphire" },
  { id: "battery", name: "Battery", spec: "Curved Li-po, 22 mAh, 6 days" },
  { id: "resin", name: "Inner liner", spec: "Medical epoxy, hypoallergenic" },
];

// ring geometry in mm
const RI = 9.1; // inner radius (size 18.2 mm)
const RO = 11.3; // outer radius
const W = 7.8; // band width

/** A third-angle technical sheet. Hover a part and it lights in every view. */
export default function RingZero() {
  const [hot, setHot] = useState<Part | null>(null);
  const [cut, setCut] = useState(0); // cutting plane offset from centre, mm
  const col = (p: Part) => (hot === p ? "#2d2be6" : INK);
  const op = (p: Part) => (hot && hot !== p ? 0.25 : 1);

  // chord half-lengths where the cutting plane crosses the annulus
  const outerHalf = Math.sqrt(Math.max(0, RO * RO - cut * cut));
  const innerHalf = Math.sqrt(Math.max(0, RI * RI - cut * cut));

  return (
    <div className="bg-[#f1eee8] text-[#1e1e1c]" style={{ backgroundImage: "linear-gradient(#1e1e1c0d 1px, transparent 1px), linear-gradient(90deg, #1e1e1c0d 1px, transparent 1px)", backgroundSize: "24px 24px" }}>
      <section aria-labelledby="work-title" className="shell pb-[var(--s-9)] pt-12">
        {/* title block, like the corner of a drawing */}
        <div className="grid border-2 border-[#1e1e1c] md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="border-b-2 border-[#1e1e1c] p-4 md:border-b-0 md:border-r-2">
            <p className="label text-[#1e1e1c]/60">Drawing RZ-001</p>
            <p aria-hidden="true" className="display mt-1 text-[length:clamp(2.6rem,6.4vw,6rem)]" style={{ ["--wdth" as string]: 140 }}>
              Ring Zero
            </p>
          </div>
          {[
            ["Scale", "4 : 1"],
            ["Projection", "Third angle ⊕"],
            ["Units", "mm · size 18.2"],
          ].map(([k, v]) => (
            <div key={k} className="border-b border-[#1e1e1c]/40 p-4 md:border-b-0 md:border-r md:last:border-r-0">
              <p className="label text-[#1e1e1c]/60">{k}</p>
              <p className="mt-1 font-mono text-[1rem]">{v}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_300px]">
          <Blueprint className="grid gap-px border-2 border-[#1e1e1c] bg-[#1e1e1c] sm:grid-cols-2">
            {/* FRONT */}
            <View title="Front · A–A cutting plane">
              <svg viewBox="-16 -16 32 32" className="h-full w-full" role="img" aria-label="Front view of the ring with the cutting plane">
                <circle r={RO} fill="none" stroke={col("shell")} strokeWidth="0.25" opacity={op("shell")} />
                <circle r={RI} fill="none" stroke={col("resin")} strokeWidth="0.25" opacity={op("resin")} />
                <circle r={RI + 0.35} fill="none" stroke={col("resin")} strokeWidth="0.1" strokeDasharray="0.6 0.4" opacity={op("resin")} />
                <path d={describeArc(0, 0, (RI + RO) / 2, 200, 340)} fill="none" stroke={col("battery")} strokeWidth="1.2" opacity={op("battery") * 0.5} />
                <rect x={-1.6} y={-RO - 0.01} width={3.2} height={1.1} fill={hot === "thermal" ? "#2d2be6" : BRASS} opacity={op("thermal")} />
                <rect x={-1.2} y={RI - 0.05} width={2.4} height={0.5} fill={col("sensor")} opacity={op("sensor")} />
                <line x1={-15} y1={0} x2={15} y2={0} stroke={INK} strokeWidth="0.08" strokeDasharray="1.6 0.5 0.3 0.5" />
                <line x1={0} y1={-15} x2={0} y2={15} stroke={INK} strokeWidth="0.08" strokeDasharray="1.6 0.5 0.3 0.5" />
                <line x1={cut} y1={-14.5} x2={cut} y2={14.5} stroke="#2d2be6" strokeWidth="0.18" strokeDasharray="2 0.6 0.4 0.6" />
                <text x={cut + 0.4} y={-13.6} fontSize="1.2" className="f-mono" fill="#2d2be6">A</text>
                <Dim x1={-RO} x2={RO} y={14} label={`⌀${(RO * 2).toFixed(1)}`} />
              </svg>
            </View>
            {/* SIDE */}
            <View title="Side elevation">
              <svg viewBox="-16 -16 32 32" className="h-full w-full" role="img" aria-label="Side elevation of the ring">
                <rect x={-W / 2} y={-RO} width={W} height={RO * 2} rx={1.4} fill="none" stroke={col("shell")} strokeWidth="0.25" opacity={op("shell")} />
                <line x1={-W / 2} y1={-RI} x2={W / 2} y2={-RI} stroke={col("resin")} strokeWidth="0.1" strokeDasharray="0.5 0.4" opacity={op("resin")} />
                <line x1={-W / 2} y1={RI} x2={W / 2} y2={RI} stroke={col("resin")} strokeWidth="0.1" strokeDasharray="0.5 0.4" opacity={op("resin")} />
                <rect x={-1.6} y={-RO} width={3.2} height={0.5} fill={hot === "thermal" ? "#2d2be6" : BRASS} opacity={op("thermal")} />
                <Dim x1={-W / 2} x2={W / 2} y={14} label={`${W}`} />
              </svg>
            </View>
            {/* SECTION */}
            <View title={`Section A–A · plane at ${cut.toFixed(1)} mm`}>
              <svg viewBox="-16 -16 32 32" className="h-full w-full" role="img" aria-label="Section through the ring at the cutting plane">
                <defs>
                  <pattern id="rz-hatch" width="0.8" height="0.8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <line x1="0" y1="0" x2="0" y2="0.8" stroke={INK} strokeWidth="0.12" />
                  </pattern>
                </defs>
                {outerHalf > 0 ? (
                  <>
                    {/* the cut annulus: two walls, or one solid band where the plane misses the hole */}
                    {(innerHalf > 0
                      ? [
                          [-outerHalf, outerHalf - innerHalf],
                          [innerHalf, outerHalf - innerHalf],
                        ]
                      : [[-outerHalf, outerHalf * 2]]
                    ).map(([y, h]) => (
                      <rect key={y} x={-W / 2} y={y} width={W} height={h} rx={0.6} fill="url(#rz-hatch)" stroke={col("shell")} strokeWidth="0.22" opacity={op("shell")} />
                    ))}
                    {innerHalf > 0 ? (
                      <>
                        <rect x={-W / 2 + 0.6} y={-outerHalf + 0.35} width={W - 1.2} height={Math.max(0.2, outerHalf - innerHalf - 0.8)} fill={PAPER} stroke={col("battery")} strokeWidth="0.15" opacity={op("battery")} />
                        <rect x={-1.2} y={innerHalf - 0.1} width={2.4} height={0.45} fill={col("sensor")} opacity={op("sensor")} />
                        <rect x={-1.6} y={-outerHalf} width={3.2} height={0.4} fill={hot === "thermal" ? "#2d2be6" : BRASS} opacity={op("thermal")} />
                      </>
                    ) : null}
                  </>
                ) : (
                  <text x={0} y={0} textAnchor="middle" fontSize="1.4" className="f-mono" fill={INK}>plane outside part</text>
                )}
                <Dim x1={-W / 2} x2={W / 2} y={14} label="section" />
              </svg>
            </View>
            {/* ISO */}
            <View title="Isometric">
              <svg viewBox="-16 -16 32 32" className="h-full w-full" role="img" aria-label="Isometric view of the ring">
                <g transform="translate(0 1)">
                  <ellipse cx={0} cy={-2.2} rx={RO} ry={RO * 0.5} fill="none" stroke={col("shell")} strokeWidth="0.25" opacity={op("shell")} />
                  <ellipse cx={0} cy={-2.2} rx={RI} ry={RI * 0.5} fill="none" stroke={col("resin")} strokeWidth="0.2" opacity={op("resin")} />
                  <path d={`M${-RO} -2.2 L${-RO} 2.2 A ${RO} ${RO * 0.5} 0 0 0 ${RO} 2.2 L ${RO} -2.2`} fill="none" stroke={col("shell")} strokeWidth="0.25" opacity={op("shell")} />
                  <ellipse cx={0} cy={-2.2 - RO * 0.5 + 0.3} rx={1.6} ry={0.5} fill={hot === "thermal" ? "#2d2be6" : BRASS} opacity={op("thermal")} />
                </g>
              </svg>
            </View>
          </Blueprint>

          <aside className="space-y-5">
            <div>
              <p className="label mb-2 text-[#1e1e1c]/60">Parts list · hover to locate</p>
              <ol className="border-t-2 border-[#1e1e1c]">
                {PARTS.map((p, i) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setHot(p.id)}
                      onMouseLeave={() => setHot(null)}
                      onFocus={() => setHot(p.id)}
                      onBlur={() => setHot(null)}
                      className={`grid w-full grid-cols-[2rem_1fr] border-b border-[#1e1e1c]/40 py-2 text-left ${hot === p.id ? "text-[#2d2be6]" : ""}`}
                    >
                      <span className="label">{String(i + 1).padStart(2, "0")}</span>
                      <span>
                        <span className="block font-medium">{p.name}</span>
                        <span className="label normal-case tracking-normal text-[#1e1e1c]/60">{p.spec}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
            <label className="block">
              <span className="label text-[#1e1e1c]/60">Move cutting plane A–A</span>
              <input type="range" min={-12} max={12} step={0.1} value={cut} onChange={(e) => setCut(+e.target.value)} className="mt-2 w-full accent-[#2d2be6]" />
            </label>
            <p className="border-l-2 pl-3 font-serif text-[1.05rem] italic leading-snug" style={{ borderColor: BRASS }}>
              &ldquo;No screen, no lights, no buzz. When you&rsquo;ve been still too long, the brass face warms by 0.6&nbsp;°C. You notice it the way you notice sun on your hand.&rdquo;
              <span className="label mt-2 block not-italic text-[#1e1e1c]/60">Designer&rsquo;s note</span>
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
}

function View({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <figure className="relative aspect-square bg-[#f1eee8]">
      <figcaption className="label absolute left-3 top-2 text-[#1e1e1c]/60">{title}</figcaption>
      <div className="absolute inset-6">{children}</div>
    </figure>
  );
}

function Dim({ x1, x2, y, label }: { x1: number; x2: number; y: number; label: string }) {
  return (
    <g stroke={INK} strokeWidth="0.08">
      <line x1={x1} y1={y} x2={x2} y2={y} />
      <line x1={x1} y1={y - 0.6} x2={x1} y2={y + 0.6} />
      <line x1={x2} y1={y - 0.6} x2={x2} y2={y + 0.6} />
      <text x={(x1 + x2) / 2} y={y - 0.6} textAnchor="middle" fontSize="1.1" className="f-mono" fill={INK} stroke="none">
        {label}
      </text>
    </g>
  );
}

function describeArc(cx: number, cy: number, r: number, a0: number, a1: number) {
  const p = (a: number) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
  const [x0, y0] = p(a0);
  const [x1, y1] = p(a1);
  return `M${x0} ${y0} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`;
}

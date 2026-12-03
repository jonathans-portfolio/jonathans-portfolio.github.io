"use client";

import { useEffect, useRef, useState } from "react";
import { useReduced } from "@/components/motion/MotionProvider";
import { PlayToggle } from "@/components/motion/PlayToggle";
import { useInView, useRaf } from "@/lib/hooks";

const GLYPHS = "AaBbCcDdEeFfGgHhIiJjKkLlMmNnOoPpQqRrSsTtUuVvWwXxYyZz0123456789&?!".split("");
const COLS = 11;

/** A type specimen that breathes: a travelling wave moves every glyph through width and weight. */
export default function SpecimenInMotion() {
  const reduced = useReduced();
  const [playing, setPlaying] = useState(!reduced);
  const [speed, setSpeed] = useState(1);
  const [spread, setSpread] = useState(0.55);
  const [focus, setFocus] = useState<{ g: string; w: number; h: number } | null>(null);
  const cells = useRef<HTMLSpanElement[]>([]);
  const title = useRef<HTMLSpanElement>(null);
  const t = useRef(0);
  const [wrap, inView] = useInView<HTMLDivElement>();

  useEffect(() => setPlaying(!reduced), [reduced]);

  const paint = (time: number) => {
    cells.current.forEach((el, i) => {
      if (!el) return;
      const c = i % COLS;
      const r = Math.floor(i / COLS);
      const ph = (c * spread + r * spread * 0.8) - time * 1.6;
      const s = (Math.sin(ph) + 1) / 2;
      const wd = 50 + s * 100;
      const wg = 200 + s * 700;
      el.style.fontVariationSettings = `"wdth" ${wd.toFixed(1)}, "wght" ${wg.toFixed(0)}`;
      el.style.color = s > 0.92 ? "#6f6dff" : "";
      el.dataset.w = wd.toFixed(0);
      el.dataset.h = wg.toFixed(0);
    });
    if (title.current) {
      const s = (Math.sin(time * 0.9) + 1) / 2;
      title.current.style.fontVariationSettings = `"wdth" ${(50 + s * 100).toFixed(1)}, "wght" ${(300 + s * 600).toFixed(0)}`;
    }
  };

  useEffect(() => paint(t.current), [spread]); // eslint-disable-line react-hooks/exhaustive-deps

  useRaf((_, dt) => {
    t.current += dt * speed;
    paint(t.current);
  }, playing && inView);

  return (
    <div ref={wrap} className="relative min-h-screen bg-night text-night-ink grain">
      <div className="shell relative pb-[var(--s-10)] pt-12">
        <div className="grid-12 items-end gap-y-6 border-b border-night-ink/20 pb-6">
          <div className="col-span-12">
            <p aria-hidden="true" className="mt-3 font-display uppercase leading-[0.8]">
              <span className="block text-[length:var(--step-1)] tracking-[0.2em] text-night-ink/70" style={{ fontVariationSettings: '"wdth" 100' }}>
                Specimen in Motion
              </span>
              <span ref={title} className="mt-2 block text-[length:clamp(4rem,14vw,13rem)]" style={{ fontVariationSettings: '"wdth" 100, "wght" 700' }}>
                Anybody
              </span>
            </p>
          </div>
          <div className="col-span-12 max-w-[60ch]">
            <p className="text-[1.02rem] leading-relaxed text-night-ink/75">
              A specimen sheet usually freezes a typeface. This one shows its whole design space at once: a wave travels through the grid and every glyph moves between width 50 and 150 and weight 200 and 900.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <PlayToggle playing={playing} onToggle={() => setPlaying((p) => !p)} label="wave" />
          <label className="label flex items-center gap-3">
            Speed
            <input type="range" min={0.1} max={3} step={0.1} value={speed} onChange={(e) => setSpeed(+e.target.value)} className="accent-[#6f6dff]" />
          </label>
          <label className="label flex items-center gap-3">
            Wavelength
            <input type="range" min={0.1} max={1.4} step={0.05} value={spread} onChange={(e) => setSpread(+e.target.value)} className="accent-[#6f6dff]" />
          </label>
          <p className="label ml-auto tabular-nums text-night-ink/60" aria-live="off">
            {focus ? `“${focus.g}” · wdth ${focus.w} · wght ${focus.h}` : "Hover a glyph to read its axes"}
          </p>
        </div>

        <div className="mt-8 grid border-l border-t border-night-ink/15" style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0,1fr))` }} aria-label="Glyph grid of the Anybody typeface" role="img">
          {GLYPHS.map((g, i) => (
            <span
              key={i}
              ref={(el) => {
                if (el) cells.current[i] = el;
              }}
              onMouseEnter={(e) => setFocus({ g, w: +(e.currentTarget.dataset.w ?? 0), h: +(e.currentTarget.dataset.h ?? 0) })}
              className="flex aspect-square items-center justify-center overflow-hidden border-b border-r border-night-ink/15 font-display text-[length:clamp(1.2rem,4.6vw,4.2rem)] leading-none"
            >
              {g}
            </span>
          ))}
        </div>

        <div className="mt-[var(--s-8)] grid gap-6 md:grid-cols-3">
          {[
            ["wdth", "50 → 150", "Compressed to ultra-expanded. Width reads like perspective."],
            ["wght", "200 → 900", "Thin to black, travelling a half-step behind the width."],
            ["phase", "column × 0.55 + row × 0.44", "The wave runs diagonally, so the sheet reads like weather moving across a field."],
          ].map(([k, v, d]) => (
            <div key={k} className="border-t border-night-ink/25 pt-3">
              <p className="label text-[#6f6dff]">{k}</p>
              <p className="mt-1 font-display text-[length:var(--step-2)]" style={{ fontVariationSettings: '"wdth" 120' }}>{v}</p>
              <p className="mt-2 text-[0.98rem] text-night-ink/70">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

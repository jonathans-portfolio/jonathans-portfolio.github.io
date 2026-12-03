"use client";

import { useEffect, useState } from "react";

const src = (id: string, size = "236x") => `https://i.pinimg.com/${size}/${id}.jpg`;

const KEY = "jonathan-style-picks";

export function Picker({ pins, prePicked = [] }: { pins: string[]; prePicked?: string[] }) {
  const [picked, setPicked] = useState<string[]>(prePicked);
  const [ready, setReady] = useState(false);

  // picks survive reloads and tab switches
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "null");
      if (Array.isArray(saved)) setPicked([...new Set([...prePicked, ...saved])]);
    } catch {}
    setReady(true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(picked));
    } catch {}
  }, [picked, ready]);
  const numbers = picked.map((id) => pins.indexOf(id) + 1).filter((n) => n > 0).sort((a, b) => a - b);
  const [big, setBig] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [sent, setSent] = useState<"idle" | "sending" | "done" | "error">("idle");

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const send = async () => {
    setSent("sending");
    try {
      const res = await fetch("/api/picker", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ picked, note }) });
      setSent(res.ok ? "done" : "error");
    } catch {
      setSent("error");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto bg-[#0a0a0a] text-[#f2f0ec]" data-lenis-prevent>
      <header className="sticky top-0 z-10 border-b border-white/10 bg-[#0a0a0a]/95 px-4 py-3 backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[1.25rem] font-bold leading-tight">Tap the ones that feel right</p>
            <p className="text-[0.85rem] text-white/60">{pins.length} designs · tap again to unselect · ⤢ to see it bigger · then hit Send</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-white/10 px-3 py-1.5 text-[0.9rem] tabular-nums">{picked.length} picked</span>
            <button
              type="button"
              onClick={send}
              disabled={!picked.length || sent === "sending"}
              className="rounded-full bg-[#ff5a1f] px-5 py-2 font-bold text-black disabled:opacity-40"
            >
              {sent === "sending" ? "Sending…" : sent === "done" ? "Sent ✓" : "Send picks"}
            </button>
          </div>
        </div>
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Optional: what do you like about them? (e.g. the big type, the layout, the dark vibe)"
          className="mt-3 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-[0.95rem] placeholder:text-white/35"
        />
        {numbers.length ? (
          <p className="mt-2 text-[0.85rem] text-white/70">
            Your picks: <span className="tabular-nums text-white">{numbers.join(", ")}</span>
          </p>
        ) : null}
        {sent === "done" ? <p className="mt-2 text-[0.9rem] text-[#ff5a1f]">Got them. Tell Claude in the chat that you&rsquo;re done.</p> : null}
        {sent === "error" ? <p className="mt-2 text-[0.9rem] text-red-400">Couldn&rsquo;t send. No stress: your picks are saved here. Just type the numbers above into the chat.</p> : null}
      </header>

      <ul className="columns-2 gap-2 p-2 sm:columns-3 lg:columns-4">
        {pins.map((id, i) => {
          const on = picked.includes(id);
          return (
            <li key={id} className="relative mb-2 break-inside-avoid">
              <button
                type="button"
                onClick={() => toggle(id)}
                aria-pressed={on}
                aria-label={`Design ${i + 1}${on ? ", picked" : ""}`}
                className={`block w-full overflow-hidden rounded-lg transition ${on ? "ring-4 ring-[#ff5a1f] ring-offset-2 ring-offset-[#0a0a0a]" : "opacity-90 hover:opacity-100"}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src(id)} alt={`Pinterest design ${i + 1}`} loading="lazy" className="block w-full" />
              </button>
              <span className="pointer-events-none absolute left-1.5 top-1.5 rounded bg-black/70 px-1.5 text-[0.75rem] tabular-nums">{i + 1}</span>
              {on ? <span className="pointer-events-none absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-[#ff5a1f] font-bold text-black">✓</span> : null}
              <button type="button" onClick={() => setBig(id)} aria-label={`See design ${i + 1} bigger`} className="absolute bottom-1.5 right-1.5 grid h-8 w-8 place-items-center rounded-full bg-black/70 text-[1rem]">
                ⤢
              </button>
            </li>
          );
        })}
      </ul>

      {big ? (
        <div role="dialog" aria-modal="true" aria-label="Bigger view" className="fixed inset-0 z-20 flex flex-col bg-black/95 p-3" onClick={() => setBig(null)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src(big, "474x")} alt="Bigger view of the design" className="mx-auto max-h-[calc(100%-56px)] w-auto max-w-full object-contain" />
          <div className="mt-2 flex justify-center gap-2">
            <button type="button" onClick={(e) => { e.stopPropagation(); toggle(big); }} className="rounded-full bg-[#ff5a1f] px-5 py-2 font-bold text-black">
              {picked.includes(big) ? "Unpick" : "Pick this"}
            </button>
            <button type="button" onClick={() => setBig(null)} className="rounded-full border border-white/30 px-5 py-2">Close</button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

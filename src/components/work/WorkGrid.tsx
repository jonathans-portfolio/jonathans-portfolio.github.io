"use client";

import { useEffect, useState } from "react";
import { TLink } from "@/components/transition/TLink";
import { ProjectGlyph } from "@/components/art/ProjectGlyph";
import { projects } from "@/content/projects";
import { rooms, type RoomId } from "@/content/rooms";

type Filter = "all" | RoomId;

/** All work: filter pills + a grid of big rounded project cards. */
export function WorkGrid() {
  const [filter, setFilter] = useState<Filter>("all");

  // links like /work#room-03 open with that category selected
  useEffect(() => {
    const read = () => {
      const m = window.location.hash.match(/room-(0[1-6])/);
      if (m) setFilter(m[1] as RoomId);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const shown = filter === "all" ? projects : projects.filter((p) => p.room === filter);
  const choose = (f: Filter) => {
    setFilter(f);
    window.history.replaceState(null, "", f === "all" ? "/work" : `/work#room-${f}`);
  };

  return (
    <>
      <div role="tablist" aria-label="Filter projects" className="sticky top-[76px] z-20 -mx-2 flex gap-2 overflow-x-auto px-2 py-3 [scrollbar-width:none] sm:top-[84px]">
        {([{ id: "all" as Filter, name: "All", count: projects.length }, ...rooms.map((r) => ({ id: r.id as Filter, name: r.name, count: projects.filter((p) => p.room === r.id).length }))]).map((f) => {
          const on = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => choose(f.id)}
              className={`pill flex shrink-0 items-center gap-2 px-4 py-2.5 text-[0.95rem] font-medium transition ${on ? "bg-ink text-white" : "glass text-ink hover:bg-white"}`}
            >
              {f.name}
              <span className={`rounded-full px-2 py-0.5 text-[0.75rem] tabular-nums ${on ? "bg-white/15" : "bg-ink/5"}`}>{f.count}</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => {
          const room = rooms.find((r) => r.id === p.room)!;
          const href = p.room === "02" ? `/posters#${p.slug}` : `/work/${p.slug}`;
          return (
            <li key={p.slug} className="rise" style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}>
              <TLink href={href} className="group brut block overflow-hidden rounded-[28px] bg-white">
                <div
                  className="relative grid aspect-[4/3] place-items-center overflow-hidden"
                  style={{ background: `radial-gradient(70% 70% at 50% 30%, ${p.palette[1]}66 0%, transparent 70%), linear-gradient(160deg, ${p.palette[0]} 0%, ${p.palette[2]}33 100%)` }}
                >
                  <div className="w-[56%] overflow-hidden rounded-[20px] shadow-[0_30px_50px_-20px_rgba(0,0,0,0.55)] ring-1 ring-white/20 transition-transform duration-700 ease-[var(--ease-settle)] group-hover:-translate-y-2 group-hover:scale-[1.05]">
                    <ProjectGlyph slug={p.slug} className="block aspect-square w-full" />
                  </div>
                  <span className="pill glass absolute left-3 top-3 px-3 py-1.5 text-[0.78rem] font-medium">{room.name}</span>
                  <span aria-hidden className="pill absolute bottom-3 right-3 grid h-11 w-11 place-items-center bg-white text-ink shadow transition duration-500 group-hover:rotate-[-45deg] group-hover:bg-ultra group-hover:text-white">
                    →
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4 p-5">
                  <div className="min-w-0">
                    <h2 className="headline truncate text-[1.5rem] transition-colors group-hover:text-ultra">{p.title}</h2>
                    <p className="mt-1 truncate text-[0.92rem] text-graphite">{p.kind}</p>
                  </div>
                  <span className="shrink-0 pt-1 text-[0.85rem] tabular-nums text-graphite">{p.year}</span>
                </div>
              </TLink>
            </li>
          );
        })}
      </ul>
    </>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { useReduced } from "@/components/motion/MotionProvider";
import { ProjectGlyph } from "@/components/art/ProjectGlyph";
import { TLink } from "@/components/transition/TLink";
import { projects } from "@/content/projects";
import { roomById } from "@/content/rooms";

const N = projects.length;
const STEP = 360 / N;

/**
 * Orbit gallery: every project as a glossy card on a 3D ring. Scroll turns it, you can
 * grab and fling it, and it settles on the nearest card, which is highlighted.
 */
export function OrbitGallery() {
  const reduced = useReduced();
  const section = useRef<HTMLElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [front, setFront] = useState(0);
  const [dims, setDims] = useState({ w: 240, r: 1150 });
  const moved = useRef(0);
  const state = useRef({ scroll: 0, drag: 0, vel: 0, idle: 0, shown: 0, dragging: false, lastX: 0 });

  useEffect(() => {
    const fit = () => {
      const byWidth = window.innerWidth < 640 ? 150 : window.innerWidth < 1100 ? 200 : 240;
      // never taller than the space between the title and the caption
      const w = Math.round(Math.max(110, Math.min(byWidth, (window.innerHeight - 330) / 1.75)));
      setDims({ w, r: Math.round((w * N * 1.08) / (2 * Math.PI)) });
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const st = reduced ? null : ScrollTrigger.create({ trigger: el, start: "top top", end: "bottom bottom", onUpdate: (s) => (state.current.scroll = s.progress) });
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const s = state.current;
      if (!s.dragging) {
        s.drag += s.vel;
        s.vel *= 0.92;
        // once the fling dies down, settle on the nearest card so the middle one is "the one"
        if (Math.abs(s.vel) < 0.08) {
          const total = s.scroll * 300 + s.drag;
          const snapped = Math.round(total / STEP) * STEP;
          s.drag += (snapped - total) * 0.08;
        }
      }
      const target = -(s.scroll * 300 + s.drag);
      s.shown += (target - s.shown) * (reduced ? 1 : 0.12);
      if (ring.current) ring.current.style.transform = `translateZ(${-dims.r}px) rotateX(-1.5deg) rotateY(${s.shown}deg)`;
      const idx = (((Math.round(-s.shown / STEP) % N) + N) % N);
      setFront((f) => (f === idx ? f : idx));
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(el);
    return () => {
      st?.kill();
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [reduced, dims.r]); // eslint-disable-line react-hooks/exhaustive-deps

  const p = projects[front];

  return (
    <section ref={section} aria-labelledby="orbit-title" className={`relative ${reduced ? "" : "h-[260vh]"}`}>
      <div className="studio sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-[72px]">
        <div className="shell relative z-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[0.95rem] font-medium text-graphite">The whole collection</p>
            <h2 id="orbit-title" className="headline mt-1 text-[length:clamp(1.9rem,5.4vw,5rem)]">
              {N} projects. Spin it.
            </h2>
          </div>
          <p className="pill glass hidden px-4 py-2 text-[0.9rem] font-medium sm:block">Drag to spin · scroll to turn</p>
        </div>

        <div
          className="relative z-0 shrink-0 cursor-grab touch-pan-y select-none active:cursor-grabbing [perspective:1700px]"
          style={{ height: dims.w * 1.25 + 110 }}
          onPointerDown={(e) => {
            const s = state.current;
            s.dragging = true;
            s.lastX = e.clientX;
            s.vel = 0;
            moved.current = 0;
            const move = (ev: PointerEvent) => {
              const dx = ev.clientX - s.lastX;
              s.lastX = ev.clientX;
              moved.current += Math.abs(dx);
              s.drag -= dx * 0.18;
              s.vel = -dx * 0.18;
            };
            const up = () => {
              s.dragging = false;
              window.removeEventListener("pointermove", move);
              window.removeEventListener("pointerup", up);
              window.removeEventListener("pointercancel", up);
            };
            window.addEventListener("pointermove", move);
            window.addEventListener("pointerup", up);
            window.addEventListener("pointercancel", up);
          }}
          onClickCapture={(e) => {
            // a fling is not a click
            if (moved.current > 6) {
              e.preventDefault();
              e.stopPropagation();
            }
          }}
        >
          <div className="absolute left-1/2 top-1/2 h-0 w-0 [transform-style:preserve-3d]">
            <div ref={ring} className="[transform-style:preserve-3d]" style={{ willChange: "transform" }}>
              {projects.map((proj, i) => {
                const on = i === front;
                const href = proj.room === "02" ? `/posters#${proj.slug}` : `/work/${proj.slug}`;
                return (
                  <TLink
                    key={proj.slug}
                    href={href}
                    tabIndex={on ? 0 : -1}
                    aria-hidden={on ? undefined : true}
                    draggable={false}
                    className="absolute block [backface-visibility:hidden]"
                    style={{ width: dims.w, left: -dims.w / 2, top: -(dims.w * 1.25 + 84) / 2, transform: `rotateY(${i * STEP}deg) translateZ(${dims.r}px)` }}
                  >
                    <span
                      className={`block overflow-hidden rounded-[22px] bg-white p-2 transition-[box-shadow,transform] duration-500 ${on ? "shadow-[0_40px_70px_-30px_rgba(21,128,61,0.6)] ring-2 ring-ultra" : "shadow-[0_24px_50px_-28px_rgba(11,11,20,0.45)]"}`}
                    >
                      <span className="block overflow-hidden rounded-[16px]">
                        <ProjectGlyph slug={proj.slug} className="block aspect-[4/5] w-full" />
                      </span>
                      <span className="block px-1.5 pb-1 pt-2.5">
                        <span className="block truncate text-[0.95rem] font-bold tracking-[-0.02em]">{proj.title}</span>
                        <span className="block text-[0.78rem] text-graphite">{roomById(proj.room).name}</span>
                      </span>
                    </span>
                  </TLink>
                );
              })}
            </div>
          </div>
          {/* floor shadow */}
          <div aria-hidden className="pointer-events-none absolute bottom-[6%] left-1/2 h-16 w-[70%] -translate-x-1/2 rounded-[50%] bg-ink/10 blur-2xl" />
        </div>

        <div className="shell relative z-10 flex items-center justify-between gap-3 pb-5 pt-2">
          <p className="min-w-0 truncate text-[0.92rem]" aria-live="polite">
            <span className="tabular-nums text-graphite">{String(front + 1).padStart(2, "0")} / {N}</span>
            <span className="mx-2 text-graphite">·</span>
            <span className="font-semibold">{p.title}</span>
            <span className="hidden text-graphite sm:inline"> · {p.kind}</span>
          </p>
          <TLink href="/work" className="pill shrink-0 bg-ink px-4 py-2.5 text-[0.9rem] font-semibold text-white transition hover:bg-ultra sm:px-5 sm:py-3">
            <span className="sm:hidden">All →</span>
            <span className="hidden sm:inline">See them all in a list →</span>
          </TLink>
        </div>
      </div>
    </section>
  );
}

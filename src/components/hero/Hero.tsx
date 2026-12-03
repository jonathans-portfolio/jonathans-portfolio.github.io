"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useMotion } from "@/components/motion/MotionProvider";
import { ScrollTrigger } from "@/lib/gsap";
import { TLink } from "@/components/transition/TLink";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import type { Pointer } from "./StudioScene";

const StudioScene = dynamic(() => import("./StudioScene"), { ssr: false });

/**
 * The front door, studio style: the name set huge, and a glossy 3D initial floating in
 * front of it like a product shot. It turns toward your pointer and as you scroll.
 */
export function Hero() {
  const { reduced } = useMotion();
  const section = useRef<HTMLElement>(null);
  const pointer = useRef<Pointer>({ x: 0, y: 0, scroll: 0 });
  const [active, setActive] = useState(true);

  useEffect(() => {
    const el = section.current!;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      pointer.current.x = (e.clientX - r.left) / r.width - 0.5;
      pointer.current.y = (e.clientY - r.top) / r.height - 0.5;
    };
    const leave = () => {
      pointer.current.x = 0;
      pointer.current.y = 0;
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    io.observe(el);
    const st = ScrollTrigger.create({ trigger: el, start: "top top", end: "bottom top", onUpdate: (s) => (pointer.current.scroll = s.progress) });
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      io.disconnect();
      st.kill();
    };
  }, []);

  return (
    <section ref={section} aria-labelledby="hero-title" className="studio relative flex min-h-[100svh] flex-col overflow-hidden">
      {/* stage: the name, with the 3D initial floating in front of it. The headline never enters this box. */}
      <div className="relative mt-[84px] flex min-h-[44svh] flex-1 items-center justify-center md:mt-[92px]">
        <p
          aria-hidden
          className={`headline pointer-events-none select-none whitespace-nowrap text-center text-ink ${reduced ? "" : "rise"}`}
          style={{ fontSize: "clamp(3.6rem, 16.5vw, 20rem)", fontWeight: 900, letterSpacing: "-0.075em", lineHeight: 0.8 }}
        >
          {site.designer.toUpperCase()}
        </p>
        <div className="absolute inset-x-0 -top-[14%] bottom-0">
          <StudioScene letter={site.designer[0].toUpperCase()} pointer={pointer} still={reduced || !active} />
        </div>
      </div>

      <div className="shell relative z-10 grid gap-6 pb-8 pt-6 md:grid-cols-[1.1fr_1fr] md:items-end md:pb-10">
        <div className={reduced ? "" : "rise"} style={{ animationDelay: "250ms" }}>
          <h1 id="hero-title" className="headline max-w-[18ch] text-[length:clamp(1.8rem,3.2vw,3rem)]">
            I design graphics, brands &amp; motion that make people stop scrolling.
          </h1>
          <div className="mt-6 flex flex-wrap gap-3">
            <TLink href="/work" className="pill inline-flex items-center gap-2 bg-ink px-6 py-3.5 text-[0.98rem] font-semibold text-white transition hover:bg-ultra">
              See my work <span aria-hidden>→</span>
            </TLink>
            <TLink href="/contact" className="pill glass inline-flex items-center px-6 py-3.5 text-[0.98rem] font-semibold text-ink transition hover:bg-white">
              Let&rsquo;s talk
            </TLink>
          </div>
        </div>
        <div className={`flex flex-wrap items-end gap-3 md:justify-end ${reduced ? "" : "rise"}`} style={{ animationDelay: "450ms" }}>
          <div className="glass rounded-3xl px-5 py-4">
            <p className="flex items-center gap-2 text-[0.95rem] font-semibold">
              <span className="relative inline-flex h-2.5 w-2.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-ultra/60" />
                <span className="relative inline-block h-2.5 w-2.5 rounded-full bg-ultra" />
              </span>
              Available for work · 2026
            </p>
            <p className="mt-1 text-[0.88rem] text-graphite">Freelance &amp; full-time</p>
          </div>
          <div className="glass rounded-3xl px-5 py-4">
            <p className="headline text-[2rem]">{projects.length}</p>
            <p className="text-[0.88rem] text-graphite">projects inside</p>
          </div>
        </div>
      </div>
    </section>
  );
}

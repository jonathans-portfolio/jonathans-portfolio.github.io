"use client";

/**
 * Shared effects. Each one is tied to the pavilion's idea of viewpoint and alignment
 * (see docs/MOTION-MAP.md), and each has a reduced-motion state that shows the final
 * frame immediately.
 */

import { createElement, useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReduced } from "./MotionProvider";

/* ── Count-up: numbers arrive by counting, then stay live ─────────────────── */
export function useCountUp(value: number, duration = 1.3) {
  const reduced = useReduced();
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(reduced ? value : 0);
  const done = useRef(reduced);
  const latest = useRef(value);
  latest.current = value;

  useEffect(() => {
    if (done.current) return;
    const el = ref.current;
    if (!el) return;
    const obj = { v: 0 };
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () =>
        gsap.to(obj, {
          v: 1,
          duration,
          ease: "power3.out",
          onUpdate: () => setShown(latest.current * obj.v),
          onComplete: () => {
            done.current = true;
            setShown(latest.current);
          },
        }),
    });
    return () => st.kill();
  }, [duration]);

  return [done.current ? value : shown, ref] as const;
}

export function CountUp({ value, decimals = 0, className, style, locale = true }: { value: number; decimals?: number; className?: string; style?: React.CSSProperties; locale?: boolean }) {
  const [v, ref] = useCountUp(value);
  const text = locale ? v.toLocaleString("en", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : v.toFixed(decimals);
  return (
    <span ref={ref as React.RefObject<HTMLSpanElement>} className={className} style={style}>
      {text}
    </span>
  );
}

/* ── Parallax: works sit at different depths in the room ───────────────────── */
export function Parallax({ speed = 0.15, children, className }: { speed?: number; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReduced();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const tw = gsap.fromTo(el, { yPercent: speed * 40 }, { yPercent: -speed * 40, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    return () => {
      tw.scrollTrigger?.kill();
      tw.kill();
    };
  }, [speed, reduced]);
  return (
    <div ref={ref} className={className} style={{ willChange: reduced ? undefined : "transform" }}>
      {children}
    </div>
  );
}

/* ── Blueprint reveal: drawings plot themselves line by line, then fill ────── */
export function Blueprint({ children, className, as = "div" }: { children: React.ReactNode; className?: string; as?: keyof React.JSX.IntrinsicElements }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReduced();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const shapes = [...el.querySelectorAll<SVGGeometryElement>("path, line, circle, rect, ellipse, polygon, polyline")].filter((s) => {
      const cs = getComputedStyle(s);
      return cs.stroke !== "none" && typeof s.getTotalLength === "function";
    });
    const lens = shapes.map((s) => {
      try {
        return s.getTotalLength();
      } catch {
        return 0;
      }
    });
    const fills = shapes.map((s) => s.style.fillOpacity);
    shapes.forEach((s, i) => {
      s.style.strokeDasharray = `${lens[i]} ${lens[i]}`;
      s.style.strokeDashoffset = String(lens[i]);
      s.style.fillOpacity = "0";
    });
    const tl = gsap.timeline({ paused: true });
    tl.to(shapes, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut", stagger: { amount: 1.2 } });
    tl.to(shapes, { fillOpacity: 1, duration: 0.5, stagger: { amount: 0.4 } }, "-=0.6");
    tl.add(() =>
      shapes.forEach((s, i) => {
        s.style.strokeDasharray = "";
        s.style.strokeDashoffset = "";
        s.style.fillOpacity = fills[i];
      }),
    );
    const st = ScrollTrigger.create({ trigger: el, start: "top 80%", once: true, onEnter: () => tl.play() });
    return () => {
      st.kill();
      tl.kill();
      shapes.forEach((s, i) => {
        s.style.strokeDasharray = "";
        s.style.strokeDashoffset = "";
        s.style.fillOpacity = fills[i];
      });
    };
  }, [reduced]);
  return createElement(as, { ref, className }, children);
}

/* ── Typewriter: writing into the book, one character at a time ─────────────── */
export function Typewriter({ text, cps = 38, className, onDone }: { text: string; cps?: number; className?: string; onDone?: () => void }) {
  const reduced = useReduced();
  const [n, setN] = useState(reduced ? text.length : 0);
  useEffect(() => {
    if (reduced) {
      setN(text.length);
      onDone?.();
      return;
    }
    setN(0);
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setN(i);
      if (i >= text.length) {
        window.clearInterval(id);
        onDone?.();
      }
    }, 1000 / cps);
    return () => window.clearInterval(id);
  }, [text, cps, reduced]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <span className={className} aria-label={text}>
      <span aria-hidden>{text.slice(0, n)}</span>
      {n < text.length ? <span aria-hidden className="ml-px inline-block w-[2px] animate-pulse bg-current align-[-0.1em]" style={{ height: "1em" }} /> : null}
    </span>
  );
}

/* ── Burst: a single radial release, used at moments of alignment ──────────── */
export function Burst({ fire, color = "var(--color-ultra)", rays = 18, className }: { fire: number; color?: string; rays?: number; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const reduced = useReduced();
  useEffect(() => {
    if (!fire || reduced || !ref.current) return;
    ref.current.querySelectorAll("line").forEach((line, i) => {
      const a = (i / rays) * Math.PI * 2;
      const r = 60 + (i % 3) * 18;
      gsap.fromTo(
        line,
        { attr: { x1: 0, y1: 0, x2: 0, y2: 0 }, opacity: 1 },
        { attr: { x1: Math.cos(a) * 30, y1: Math.sin(a) * 30, x2: Math.cos(a) * r, y2: Math.sin(a) * r }, opacity: 0, duration: 0.9, ease: "expo.out" },
      );
    });
  }, [fire, rays, reduced]);
  return (
    <svg ref={ref} viewBox="-100 -100 200 200" className={`pointer-events-none ${className ?? ""}`} aria-hidden>
      {Array.from({ length: rays }, (_, i) => (
        <line key={i} x1="0" y1="0" x2="0" y2="0" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0" />
      ))}
    </svg>
  );
}

/* ── Impact shake: a short, damped jolt (respects reduced motion) ──────────── */
export function shake(el: HTMLElement | null, strength = 6) {
  if (!el || document.documentElement.dataset.motion === "reduced" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  gsap.fromTo(
    el,
    { x: 0, y: 0 },
    {
      keyframes: [
        { x: -strength, y: strength * 0.5, duration: 0.05 },
        { x: strength * 0.8, y: -strength * 0.3, duration: 0.05 },
        { x: -strength * 0.4, y: strength * 0.2, duration: 0.06 },
        { x: 0, y: 0, duration: 0.12 },
      ],
      ease: "power2.out",
    },
  );
}

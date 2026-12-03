"use client";

import { createElement, useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useReduced } from "./MotionProvider";

/**
 * The pavilion's signature entrance: an element arrives off-angle (compressed width,
 * skewed at the 30° grid) and settles into alignment as it reaches your line of sight.
 * Scroll-scrubbed, so it is the visitor's movement that aligns it.
 */
export function Align({
  as = "div",
  children,
  className,
  style,
  wdthFrom = 52,
  wdthTo = 100,
  skew = -12,
  id,
}: {
  as?: keyof React.JSX.IntrinsicElements;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  wdthFrom?: number;
  wdthTo?: number;
  skew?: number;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReduced();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) {
      gsap.set(el, { "--wdth": wdthTo, skewX: 0, opacity: 1 });
      return;
    }
    const tween = gsap.fromTo(
      el,
      { "--wdth": wdthFrom, skewX: skew, opacity: 0.35 },
      {
        "--wdth": wdthTo,
        skewX: 0,
        opacity: 1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 92%", end: "top 52%", scrub: 0.6 },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [reduced, wdthFrom, wdthTo, skew]);

  return createElement(as, { ref, className, style: { ...style, ["--wdth" as string]: wdthTo, transformOrigin: "0% 100%" }, id }, children);
}

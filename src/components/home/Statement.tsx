"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useReduced } from "@/components/motion/MotionProvider";

/** A statement that lights up word by word as you read it (scroll-scrubbed). */
export function Statement({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReduced();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const words = el.querySelectorAll("span[data-w]");
    const tw = gsap.fromTo(words, { opacity: 0.14 }, { opacity: 1, stagger: 0.08, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.4 } });
    return () => {
      tw.scrollTrigger?.kill();
      tw.kill();
    };
  }, [reduced]);
  return (
    <p ref={ref} className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} data-w aria-hidden className="inline-block">
          {w}&nbsp;
        </span>
      ))}
    </p>
  );
}

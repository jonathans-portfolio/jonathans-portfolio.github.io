"use client";

import { useEffect, useRef, useState } from "react";

/** true while the element is on screen (loops pause when it isn't). */
export function useInView<T extends Element>(margin = "0px") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return [ref, inView] as const;
}

/** requestAnimationFrame loop that runs only while `running`. Callback gets (t seconds, dt). */
export function useRaf(cb: (t: number, dt: number) => void, running: boolean) {
  const saved = useRef(cb);
  saved.current = cb;
  useEffect(() => {
    if (!running) return;
    let id = 0;
    let last = performance.now();
    const start = last;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      saved.current((now - start) / 1000, dt);
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, [running]);
}

/** Size a canvas to its CSS box at device pixel ratio (capped). Returns [w,h,dpr]. */
export function fitCanvas(c: HTMLCanvasElement, maxDpr = 2) {
  const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
  const w = c.clientWidth;
  const h = c.clientHeight;
  if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
    c.width = Math.round(w * dpr);
    c.height = Math.round(h * dpr);
  }
  return [w, h, dpr] as const;
}

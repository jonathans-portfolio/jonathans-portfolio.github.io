"use client";

import Lenis from "lenis";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export type MotionPref = "system" | "full" | "reduced";

type MotionCtx = {
  /** true when motion should be reduced (system setting or the visitor's switch) */
  reduced: boolean;
  pref: MotionPref;
  setPref: (p: MotionPref) => void;
  lenis: React.RefObject<Lenis | null>;
};

const Ctx = createContext<MotionCtx | null>(null);
const KEY = "pavilion-motion";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [pref, setPrefState] = useState<MotionPref>("system");
  const [systemReduced, setSystemReduced] = useState(false);
  const lenis = useRef<Lenis | null>(null);

  // read stored preference + system setting
  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY) as MotionPref | null;
      if (stored === "full" || stored === "reduced") setPrefState(stored);
    } catch {}
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setSystemReduced(mq.matches);
    const on = () => setSystemReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const reduced = pref === "reduced" || (pref === "system" && systemReduced);

  const setPref = useCallback((p: MotionPref) => {
    setPrefState(p);
    try {
      if (p === "system") localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, p);
    } catch {}
  }, []);

  // reflect on <html> for CSS
  useEffect(() => {
    const el = document.documentElement;
    if (pref === "system") delete el.dataset.motion;
    else el.dataset.motion = pref;
  }, [pref]);

  // smooth scrolling only when motion is welcome
  useEffect(() => {
    const root = document.documentElement;
    if (reduced) {
      root.style.setProperty("--vel", "0");
      return;
    }
    const l = new Lenis({ duration: 1.05, smoothWheel: true, anchors: { offset: -80 } });
    lenis.current = l;
    if (process.env.NODE_ENV !== "production") (window as unknown as { __lenis?: Lenis }).__lenis = l; // dev-only test hook
    l.on("scroll", ScrollTrigger.update);
    // scroll velocity → --vel: things lag off-angle while you move, and settle when you stop
    let vel = 0;
    const tick = (t: number) => {
      l.raf(t * 1000);
      const target = Math.max(-40, Math.min(40, l.velocity));
      vel += (target - vel) * 0.12;
      if (Math.abs(vel) < 0.01) vel = 0;
      root.style.setProperty("--vel", vel.toFixed(2));
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      root.style.setProperty("--vel", "0");
      gsap.ticker.remove(tick);
      l.destroy();
      lenis.current = null;
    };
  }, [reduced]);

  const value = useMemo(() => ({ reduced, pref, setPref, lenis }), [reduced, pref, setPref]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useMotion() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useMotion must be used inside MotionProvider");
  return c;
}

/** Convenience: whether motion is reduced. */
export const useReduced = () => useMotion().reduced;

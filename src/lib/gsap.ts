"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "power3.out" });
}

export { gsap, ScrollTrigger };

/** Pavilion easings, mirrored from the CSS tokens. */
export const EASE_SIGHT = "power4.inOut";
export const EASE_SETTLE = "expo.out";

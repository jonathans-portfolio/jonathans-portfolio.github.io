"use client";

import dynamic from "next/dynamic";

/** Each world is its own code-split module: only the visited work's code is loaded. */
const loading = () => <div className="h-[100svh]" aria-busy="true" />;

const WORLDS: Record<string, React.ComponentType> = {
  "seven-hills-one-stride": dynamic(() => import("@/components/worlds/SevenHills"), { loading }),
  "zero-decibels": dynamic(() => import("@/components/worlds/ZeroDecibels"), { loading }),
  "city-mixtape": dynamic(() => import("@/components/worlds/CityMixtape"), { loading }),
  "the-hour-made-of-glass": dynamic(() => import("@/components/worlds/HourOfGlass"), { loading }),
  "specimen-in-motion": dynamic(() => import("@/components/worlds/SpecimenInMotion"), { loading }),
  laterite: dynamic(() => import("@/components/worlds/Laterite"), { loading }),
  monoliths: dynamic(() => import("@/components/worlds/Monoliths"), { loading }),
  "liquid-signal": dynamic(() => import("@/components/worlds/LiquidSignal"), { loading }),
  "logo-stings": dynamic(() => import("@/components/worlds/LogoStings"), { loading }),
  "aural-one": dynamic(() => import("@/components/worlds/AuralOne"), { loading }),
  "ring-zero": dynamic(() => import("@/components/worlds/RingZero"), { loading }),
  kiti: dynamic(() => import("@/components/worlds/Kiti"), { loading }),
  "elgon-altitude": dynamic(() => import("@/components/worlds/ElgonAltitude"), { loading }),
  "ziwa-line": dynamic(() => import("@/components/worlds/ZiwaLine"), { loading }),
  "hush-hours": dynamic(() => import("@/components/worlds/HushHours"), { loading }),
  soko: dynamic(() => import("@/components/worlds/Soko"), { loading }),
  gridpulse: dynamic(() => import("@/components/worlds/Gridpulse"), { loading }),
  cabin: dynamic(() => import("@/components/worlds/Cabin"), { loading }),
};

export function ProjectWorld({ slug }: { slug: string }) {
  const W = WORLDS[slug];
  return W ? <W /> : null;
}

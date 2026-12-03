"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { TLink } from "@/components/transition/TLink";
import { useMotion } from "@/components/motion/MotionProvider";
import { gsap } from "@/lib/gsap";
import { byRoom } from "@/content/projects";
import { rooms } from "@/content/rooms";
import { site } from "@/content/site";

type Cell = { key: string; code: string; name: string; note: string; href: string; area: string; night?: boolean; count?: number };

const AREA: Record<string, string> = {
  "04": "1 / 1 / 3 / 4",
  "05": "1 / 4 / 3 / 7",
  "06": "1 / 7 / 3 / 10",
  WT: "1 / 10 / 3 / 13",
  "01": "3 / 1 / 7 / 5",
  "02": "3 / 5 / 7 / 9",
  "03": "3 / 9 / 7 / 11",
  NR: "3 / 11 / 7 / 13",
  CR: "7 / 1 / 9 / 5",
  "00": "7 / 5 / 9 / 9",
  WS: "7 / 9 / 9 / 11",
  VB: "7 / 11 / 9 / 13",
};

const CELLS: Cell[] = [
  ...rooms.map((r) => ({ key: r.id, code: r.id, name: r.name, note: r.note, href: r.href, area: AREA[r.id], night: r.night, count: byRoom(r.id).length })),
  { key: "WT", code: "About", name: "About", note: "Who's behind this", href: "/about", area: AREA.WT },
  { key: "NR", code: "Lab", name: "Lab", note: "Experiments and unfinished stuff", href: "/lab", area: AREA.NR, night: true },
  { key: "CR", code: "Index", name: "All work", note: "Every project in one list", href: "/work", area: AREA.CR },
  { key: "00", code: "Home", name: "Home", note: "Start here", href: "/", area: AREA["00"] },
  { key: "WS", code: "Services", name: "Services", note: "What I can do for you", href: "/services", area: AREA.WS },
  { key: "VB", code: "Contact", name: "Contact", note: "Let's work together", href: "/contact", area: AREA.VB },
];

// reading order for keyboard + screen readers
const ORDER = ["00", "01", "02", "03", "04", "05", "06", "CR", "WT", "WS", "NR", "VB"];

/** clip-path inset matching the Plan button, so the overlay can grow from it */
function buttonInset() {
  const b = document.querySelector<HTMLElement>('[aria-haspopup="dialog"]');
  if (!b) return "inset(0px 0px 100% 0px)";
  const r = b.getBoundingClientRect();
  return `inset(${r.top}px ${window.innerWidth - r.right}px ${window.innerHeight - r.bottom}px ${r.left}px)`;
}

export function FloorPlan({ open, onClose, here }: { open: boolean; onClose: () => void; here: string }) {
  const { reduced, setPref, lenis } = useMotion();
  const root = useRef<HTMLDivElement>(null);
  const planRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [target, setTarget] = useState<string | null>(null);
  const [cone, setCone] = useState<string>("");
  const [dot, setDot] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => setMounted(true), []);

  // open / close choreography
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    if (open) {
      lenis.current?.stop();
      document.body.style.overflow = "hidden";
      gsap.set(el, { autoAlpha: 1 });
      if (!reduced) {
        // shape transition: the plan unfolds out of the Plan button's own rectangle
        gsap.fromTo(el, { clipPath: buttonInset() }, { clipPath: "inset(0px 0px 0px 0px)", duration: 0.7, ease: "power4.inOut" });
        gsap.fromTo(el.querySelectorAll("[data-cell]"), { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.5, stagger: 0.025, delay: 0.25, ease: "expo.out" });
      }
      const first = el.querySelector<HTMLElement>(`[data-key="${ORDER[0]}"] a`);
      first?.focus({ preventScroll: true });
    } else {
      lenis.current?.start();
      document.body.style.overflow = "";
      if (reduced || getComputedStyle(el).visibility === "hidden") gsap.set(el, { autoAlpha: 0 });
      else gsap.to(el, { clipPath: buttonInset(), duration: 0.5, ease: "power4.inOut", onComplete: () => gsap.set(el, { autoAlpha: 0, clipPath: "none" }) });
    }
  }, [open, reduced, lenis]);

  // keyboard: Esc + focus trap
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
      if (e.key === "Tab" && root.current) {
        const f = [...root.current.querySelectorAll<HTMLElement>("a,button")].filter((x) => x.offsetParent !== null);
        const i = f.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && (i <= 0)) {
          e.preventDefault();
          f[f.length - 1].focus();
        } else if (!e.shiftKey && i === f.length - 1) {
          e.preventDefault();
          f[0].focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // "you are here" + the sight cone swinging to the hovered room
  const measure = useCallback(() => {
    const plan = planRef.current;
    if (!plan) return;
    const pr = plan.getBoundingClientRect();
    const centre = (key: string) => {
      const c = plan.querySelector<HTMLElement>(`[data-key="${key}"]`);
      if (!c) return null;
      const r = c.getBoundingClientRect();
      return { x: r.left - pr.left + r.width / 2, y: r.top - pr.top + r.height / 2, w: r.width, h: r.height };
    };
    const a = centre(here) ?? centre("00");
    if (!a) return;
    setDot({ x: a.x, y: a.y });
    if (!target || target === here) {
      setCone("");
      return;
    }
    const b = centre(target);
    if (!b) return;
    const ang = Math.atan2(b.y - a.y, b.x - a.x);
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    const spread = Math.min(Math.max(b.w, b.h) * 0.42, len * 0.55);
    const px = Math.cos(ang + Math.PI / 2) * spread;
    const py = Math.sin(ang + Math.PI / 2) * spread;
    setCone(`M${a.x},${a.y} L${b.x + px},${b.y + py} L${b.x - px},${b.y - py} Z`);
  }, [here, target]);

  useEffect(() => {
    if (!open) return;
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [open, measure]);

  if (!mounted) return null;

  return createPortal(
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label="Site map"
      className="fixed inset-0 z-[80] overflow-y-auto"
      style={{ visibility: "hidden", opacity: 0 }}
      onKeyDown={(e) => e.stopPropagation()}
    >
      <div data-plan-bg className="studio min-h-full text-ink">
        <div className="shell flex items-start justify-between gap-4 pt-4 pb-5 sm:pt-5">
          <div>
            <p className="text-[0.9rem] font-medium text-graphite">Menu</p>
            <p className="headline mt-1 text-[length:var(--step-3)]" style={{ ["--wdth" as string]: 120 }}>
              {site.title}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPref(reduced ? "full" : "reduced")}
              aria-pressed={!reduced}
              className="pill brut flex items-center gap-2 bg-white px-4 py-2.5 text-[0.9rem] font-medium"
            >
              <span aria-hidden className={`inline-block h-2 w-2 rounded-full ${reduced ? "bg-graphite/40" : "bg-ultra"}`} />
              Motion {reduced ? "off" : "on"}
            </button>
            <button type="button" onClick={onClose} className="pill bg-ink px-5 py-2.5 text-[0.95rem] font-semibold text-white transition hover:bg-ultra">
              Close <span aria-hidden>✕</span>
            </button>
          </div>
        </div>

        <div className="shell pb-8">
          <div
            ref={planRef}
            className="relative grid grid-cols-2 gap-3 md:grid-cols-12 md:[grid-template-rows:repeat(8,minmax(52px,1fr))]"
            style={{ minHeight: "min(74vh, 760px)" }}
            onMouseLeave={() => setTarget(null)}
          >
            {ORDER.map((k) => {
              const c = CELLS.find((x) => x.key === k)!;
              const isHere = c.key === here;
              return (
                <div
                  key={c.key}
                  data-cell
                  data-key={c.key}
                  className="relative md:[grid-area:var(--area)]"
                  style={{ ["--area" as string]: c.area }}
                >
                  <TLink
                    href={c.href}
                    onClick={onClose}
                    onMouseEnter={() => setTarget(c.key)}
                    onFocus={() => setTarget(c.key)}
                    aria-current={isHere ? "page" : undefined}
                    className={`group relative flex h-full min-h-[118px] flex-col justify-between overflow-hidden rounded-[26px] p-4 transition duration-300 hover:-translate-y-1 sm:p-5 ${
                      c.night ? "studio-night text-night-ink" : "brut bg-white"
                    } ${isHere ? "ring-2 ring-ultra" : ""}`}
                  >
                    <span className="flex justify-between gap-2 text-[0.82rem] font-medium opacity-60">
                      <span>{isHere ? "You're here" : c.count ? `${c.count} projects` : ""}</span>
                      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </span>
                    <span>
                      <span
                        className="headline block text-[length:clamp(1.4rem,2.4vw,2.6rem)] transition-colors group-hover:text-ultra"
                      >
                        {c.name}
                      </span>
                      <span className="mt-1 block text-[0.86rem] leading-snug opacity-75">{c.note}</span>
                    </span>
                    {isHere ? <span className="sr-only">(you are here)</span> : null}
                  </TLink>
                </div>
              );
            })}

          </div>
          <p className="label mt-3 flex items-center gap-2 text-graphite">
            Press Esc to close
          </p>
        </div>
      </div>
    </div>,
    document.body,
  );
}

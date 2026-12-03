"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { TLink } from "@/components/transition/TLink";
import { Monogram } from "@/components/marks/Monogram";
import { useMotion } from "@/components/motion/MotionProvider";
import { placeFor } from "@/lib/wayfinding";
import { site } from "@/content/site";
import { FloorPlan } from "./FloorPlan";

const LINKS = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

/** Frosted-glass pill navigation, always on top. "Menu" opens the full site map. */
export function Wayfinding() {
  const pathname = usePathname();
  const place = placeFor(pathname);
  const { reduced, setPref } = useMotion();
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);

  // anything on the page can open the map
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener("open-plan", show);
    return () => window.removeEventListener("open-plan", show);
  }, []);

  if (pathname.startsWith("/picker")) return null;

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[60] p-3 sm:p-4">
        <div className="glass pill pointer-events-auto mx-auto flex max-w-[1180px] items-center justify-between gap-2 py-1.5 pl-1.5 pr-1.5">
          <TLink href="/" className="pill flex items-center gap-2.5 py-1 pl-1 pr-3 transition hover:bg-white/70" aria-label={`${site.designer}, home`}>
            <Monogram size={34} title={null} />
            <span className="text-[1.02rem] font-bold tracking-[-0.03em]">{site.designer}</span>
            <span className="hidden text-[0.85rem] text-graphite lg:inline">· {place.detail ?? place.name}</span>
          </TLink>
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {LINKS.map((l) => {
              const on = pathname === l.href || (l.href === "/work" && pathname.startsWith("/work"));
              return (
                <TLink key={l.href} href={l.href} aria-current={on ? "page" : undefined} className={`pill px-4 py-2 text-[0.95rem] font-medium transition ${on ? "bg-ink text-white" : "hover:bg-white/80"}`}>
                  {l.label}
                </TLink>
              );
            })}
          </nav>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setPref(reduced ? "full" : "reduced")}
              aria-pressed={!reduced}
              title="Turn animation on or off"
              className="pill hidden items-center gap-2 px-3 py-2 text-[0.85rem] text-graphite transition hover:bg-white/80 sm:flex"
            >
              <span aria-hidden className={`inline-block h-2 w-2 rounded-full ${reduced ? "bg-graphite/40" : "bg-ultra"}`} />
              Motion {reduced ? "off" : "on"}
            </button>
            <button
              ref={menuBtn}
              type="button"
              onClick={() => setOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={open}
              className="pill flex items-center gap-2 bg-ink px-4 py-2.5 text-[0.95rem] font-semibold text-white transition hover:bg-ultra"
            >
              <span aria-hidden className="flex flex-col gap-[3px]">
                <span className="block h-[2px] w-4 bg-current" />
                <span className="block h-[2px] w-4 bg-current" />
              </span>
              Menu
            </button>
          </div>
        </div>
      </header>
      <FloorPlan
        open={open}
        onClose={() => {
          setOpen(false);
          menuBtn.current?.focus();
        }}
        here={place.planKey}
      />
    </>
  );
}

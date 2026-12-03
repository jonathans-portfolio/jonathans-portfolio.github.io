"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import { useMotion } from "@/components/motion/MotionProvider";

type Ctx = { navigate: (href: string) => void };
const TransitionCtx = createContext<Ctx>({ navigate: () => {} });
export const usePageTransition = () => useContext(TransitionCtx);

/**
 * Instant navigation. No covering screen: the next page simply fades up (see `.page-in`
 * in globals.css, applied by app/template.tsx). Scroll resets to the top, or to the #section the link asked for.
 */
export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { lenis } = useMotion();
  const pendingHash = useRef<string | null>(null);
  const first = useRef(true);

  const navigate = useCallback(
    (href: string) => {
      const url = new URL(href, window.location.href);
      pendingHash.current = url.hash || null;
      router.push(url.pathname + url.search + url.hash);
    },
    [router],
  );

  // prefetch the main pages so clicks feel instant
  useEffect(() => {
    ["/", "/work", "/about", "/services", "/contact", "/posters", "/lab"].forEach((p) => router.prefetch(p));
  }, [router]);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const hash = pendingHash.current;
    pendingHash.current = null;
    lenis.current?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    if (hash) {
      requestAnimationFrame(() => {
        const target = document.querySelector(hash);
        if (target) {
          if (lenis.current) lenis.current.scrollTo(target as HTMLElement, { offset: -90, duration: 1 });
          else target.scrollIntoView();
        }
      });
    }
  }, [pathname, lenis]);

  return (
    <TransitionCtx.Provider value={{ navigate }}>
      {children}
    </TransitionCtx.Provider>
  );
}

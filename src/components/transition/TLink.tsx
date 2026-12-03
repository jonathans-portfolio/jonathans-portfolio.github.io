"use client";

import Link, { type LinkProps } from "next/link";
import { forwardRef } from "react";
import { usePageTransition } from "./TransitionProvider";

type Props = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & LinkProps & { href: string };

/** A next/link that plays the Sightline wipe for cross-page navigation. */
export const TLink = forwardRef<HTMLAnchorElement, Props>(function TLink({ href, onClick, ...rest }, ref) {
  const { navigate } = usePageTransition();
  return (
    <Link
      ref={ref}
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        if (rest.target && rest.target !== "_self") return;
        const url = new URL(href, window.location.href);
        if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
        e.preventDefault();
        navigate(href);
      }}
      {...rest}
    />
  );
});

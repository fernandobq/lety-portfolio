"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { prefersReducedMotion } from "./prefersReducedMotion";

/**
 * Mounts a shared IntersectionObserver that promotes any element with
 * `data-reveal` to `is-in` when it enters the viewport. Reduced-motion: every
 * `[data-reveal]` is marked in immediately so content paints without animation.
 *
 * Re-runs on every client-side route change (via `usePathname`) so freshly
 * mounted pages have their `[data-reveal]` elements observed — without this
 * dep, only the initial page's elements get tracked and subsequent navigations
 * leave new elements stuck at opacity 0.
 */
export function RevealRoot({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (prefersReducedMotion()) {
      for (const t of targets) t.classList.add("is-in");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    for (const t of targets) {
      // Already-revealed elements (e.g. surviving a soft re-render) stay revealed.
      if (t.classList.contains("is-in")) continue;
      io.observe(t);
    }
    return () => io.disconnect();
  }, [pathname]);

  return <>{children}</>;
}

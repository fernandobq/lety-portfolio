"use client";

import { useEffect } from "react";
import { prefersReducedMotion } from "./prefersReducedMotion";

/**
 * Mounts a single shared IntersectionObserver that promotes any element with
 * `data-reveal` to `is-in` when it enters the viewport. Reduced-motion: every
 * `[data-reveal]` is marked in immediately so content paints without animation.
 */
export function RevealRoot({ children }: { children: React.ReactNode }) {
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

    for (const t of targets) io.observe(t);
    return () => io.disconnect();
  }, []);

  return <>{children}</>;
}

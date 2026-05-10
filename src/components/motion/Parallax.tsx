"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "./prefersReducedMotion";

type ParallaxProps = {
  intensity: number;
  children: React.ReactNode;
  className?: string;
  /**
   * "image" (default): finds the inner img and applies translate3d + scale.
   * "crop": finds an `.crop-mask img` inner and only applies a translateY,
   *   preserving the static --ox/--oy/--scale mask transform.
   */
  mode?: "image" | "crop";
};

let registry: Set<HTMLElement> | null = null;
let scrollAttached = false;
let ticking = false;

function applyAll() {
  if (!registry) return;
  const vh = window.innerHeight;
  for (const node of registry) {
    const rect = node.getBoundingClientRect();
    const center = rect.top + rect.height / 2;
    const offset = (center - vh / 2) / vh;
    const intensity = Number(node.dataset.parallaxIntensity ?? "0.1");
    const mode = node.dataset.parallaxMode ?? "image";
    const inner = mode === "crop"
      ? node.querySelector<HTMLElement>(".crop-mask img")
      : node.querySelector<HTMLElement>("img, svg");
    if (!inner) continue;
    const dy = -offset * intensity * 80;
    if (mode === "crop") {
      // crops keep their CSS-defined translate(--ox, --oy) scale(--scale);
      // we additionally translate the element via the `translate` longhand so
      // the static `transform` is preserved.
      inner.style.translate = `0 ${dy}px`;
    } else {
      inner.style.transform = `translate3d(0, ${dy}px, 0) scale(1.06)`;
    }
  }
  ticking = false;
}

function onScroll() {
  if (!ticking) {
    requestAnimationFrame(applyAll);
    ticking = true;
  }
}

export function Parallax({
  intensity,
  children,
  className,
  mode = "image",
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (prefersReducedMotion()) return;

    if (!registry) registry = new Set();
    registry.add(node);

    if (!scrollAttached) {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      scrollAttached = true;
    }
    applyAll();

    return () => {
      registry?.delete(node);
      if (registry && registry.size === 0) {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        scrollAttached = false;
        registry = null;
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      data-parallax-intensity={intensity}
      data-parallax-mode={mode}
      className={className}
    >
      {children}
    </div>
  );
}

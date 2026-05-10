"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export function TopBar() {
  const barRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    let lastY = 0;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 200 && y > lastY + 4) bar.classList.add("is-hidden");
      else if (y < lastY - 4 || y < 100) bar.classList.remove("is-hidden");
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="topbar" ref={barRef}>
      <Link className="mark" href="/#top" aria-label="Home">
        <span className="mark-glyph">
          L<em>·</em>V<em>·</em>S
        </span>
      </Link>
      <nav className="nav" aria-label="Primary">
        <Link href="/#works">Works</Link>
        <Link href="/#about">About</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
      <span className="topbar-meta">
        <span className="meta-dot" aria-hidden="true" />
        <span>Open for commissions · MMXXVI</span>
      </span>
    </header>
  );
}

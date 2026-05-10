<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

<!-- BEGIN:design-system-rules -->
# Design system

This project uses an editorial / art-book design system. Read `docs/design-system.md` before adding or modifying any UI.

Hard rules:
- All color, font, spacing, and accent values come from CSS custom properties defined in `src/app/globals.css` (`--paper`, `--ink`, `--accent`, etc.) or their Tailwind aliases (`bg-paper`, `text-ink`, `text-accent`). Do not introduce ad-hoc hex values, `zinc-*`, or other neutral palettes.
- Typography uses three families only: `font-serif` (Cormorant Garamond), `font-sans` (Archivo), `font-mono` (JetBrains Mono). No other fonts.
- Editorial titles use the `<em>` accent pattern (italic, accent color). When you add a heading, decide which word carries the emphasis.
- Layouts are intentionally asymmetric. Don't normalize the gallery rows to a uniform grid.
- All scroll-driven motion must respect `prefers-reduced-motion: reduce`.
- Don't reintroduce the runtime tweaks panel; theme is fixed (cream paper + rust accent).
<!-- END:design-system-rules -->

# Editorial Art-Book Design System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the placeholder portfolio scaffold with the editorial art-book design from the Claude Design handoff bundle. Site becomes the production portfolio for Leticia Villaverde Sicairos.

**Architecture:** Next.js 16 App Router. Hybrid CSS strategy (Approach A): design tokens via Tailwind v4 `@theme` block, layout/section CSS ported into `@layer components` from the bundle's `styles.css`. Pages and sections are server components; only motion primitives and the scroll-aware top bar are client components. Three families via `next/font` (Cormorant Garamond, Archivo, JetBrains Mono). Routes preserved: `/`, `/projects`, `/projects/[slug]`. Gallery layout encoded in `projects.json` so the editorial rhythm lives in data.

**Tech Stack:** Next.js 16.2.4 · React 19.2.4 · Tailwind CSS v4 · TypeScript 5 · `next/font/google` · IntersectionObserver · scroll listener with rAF throttling.

**Spec:** `docs/superpowers/specs/2026-05-09-editorial-design-system-design.md`

**Reference assets (not in this repo):** `/tmp/design-extract/lety-s-porfotlio/` — design bundle. Source HTML at `project/index.html`, source CSS at `project/styles.css`, source JS at `project/main.js`. SVG art at `project/art/01-cinder-and-bloom.svg` … `07-northern-static.svg`.

---

## Testing model

This codebase has no test framework (no `jest`/`vitest` in `package.json`, no `test` script). Adding one for a UI redesign is out of scope. Per-task verification uses:

- `npx tsc --noEmit` — type-check
- `npm run lint` — ESLint
- `npm run build` — production build (only on tasks that affect routing or imports)
- `npm run dev` + manual browser check — only on tasks that produce user-visible output

The final task (Task 18) does an end-to-end manual verification.

When AGENTS.md says "Read the relevant guide in `node_modules/next/dist/docs/` before writing any code," follow that — each task that touches a Next.js API includes the doc path to read first.

---

## Task 1: Copy art assets

**Files:**
- Create: `public/images/projects/01-cinder-and-bloom.svg`
- Create: `public/images/projects/02-the-last-coast.svg`
- Create: `public/images/projects/03-hollow-light.svg`
- Create: `public/images/projects/04-saltwater-hymn.svg`
- Create: `public/images/projects/05-embers-above.svg`
- Create: `public/images/projects/06-quiet-country.svg`
- Create: `public/images/projects/07-northern-static.svg`
- Delete: `public/images/projects/aurora.svg`, `meridian.svg`, `habitat.svg`, `echo.svg` (whatever exists there now)

- [ ] **Step 1: Copy the 7 SVGs from the design bundle into the project**

```bash
cp /tmp/design-extract/lety-s-porfotlio/project/art/*.svg \
   /Users/fernandobarraza/Code/PersonalProjects/lety-portfolio/public/images/projects/
```

- [ ] **Step 2: Delete obsolete project SVGs**

```bash
cd /Users/fernandobarraza/Code/PersonalProjects/lety-portfolio
ls public/images/projects/
# Delete only the old placeholders (aurora, meridian, habitat, echo). Keep the 7 new ones.
rm -f public/images/projects/aurora.svg \
      public/images/projects/meridian.svg \
      public/images/projects/habitat.svg \
      public/images/projects/echo.svg
```

- [ ] **Step 3: Verify**

```bash
ls public/images/projects/
```

Expected output:
```
01-cinder-and-bloom.svg
02-the-last-coast.svg
03-hollow-light.svg
04-saltwater-hymn.svg
05-embers-above.svg
06-quiet-country.svg
07-northern-static.svg
```

- [ ] **Step 4: Commit**

```bash
git add public/images/projects/
git commit -m "chore: replace placeholder art with the 7 painterly plates"
```

---

## Task 2: Define Plate types

**Files:**
- Modify: `src/types/project.ts` (replace contents)

- [ ] **Step 1: Replace `src/types/project.ts` with the new schema**

```ts
// src/types/project.ts
export type PlateLayout =
  | "bleed"
  | "pair-wide"
  | "pair-narrow"
  | "bleed-tall"
  | "crops"
  | "offset"
  | "tail";

export type PlateTitle = {
  before?: string;
  emphasis: string;
  after?: string;
};

export type PlateCrop = {
  ox: string;
  oy: string;
  scale: number;
  caption: string;
  parallax: number;
};

export type Plate = {
  slug: string;
  id: string;
  number: string;
  title: PlateTitle;
  meta: string;
  date: string;
  notes: string[];
  blurb?: string;
  thumbnail: string;
  layout: PlateLayout;
  rowGroup: number;
  parallax: number;
  crops?: PlateCrop[];
};

// Legacy alias kept temporarily so any in-flight code that imports `Project`
// continues to compile while pages migrate. Remove after Task 14.
export type Project = Plate;
```

- [ ] **Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: no errors. (`Project` alias keeps existing imports compiling.)

- [ ] **Step 3: Commit**

```bash
git add src/types/project.ts
git commit -m "feat(types): introduce Plate type with editorial layout fields"
```

---

## Task 3: Seed projects.json with the 7 plates

**Files:**
- Modify: `src/data/projects.json` (replace contents)

- [ ] **Step 1: Replace `src/data/projects.json`**

```json
[
  {
    "slug": "the-last-coast",
    "id": "02",
    "number": "II",
    "title": { "before": "", "emphasis": "The Last", "after": " Coast" },
    "meta": "Feature film · matte painting · 2023 — Cradlewood Pictures",
    "date": "2023",
    "notes": [
      "Painted for the closing sequence of {{The Last Coast}}, a story about a lighthouse keeper who refuses to leave. The brief was simple and impossible: make the audience feel the weight of an entire coastline at the moment the tide finally takes it.",
      "I built the composition around a single moonlit streak so the eye reads water before it reads cliff. The cliff on the right is doing most of the emotional work — its silhouette echoes the keeper's posture in the previous shot, which the audience won't consciously catch but will feel.",
      "Three weeks of plein-air sketching along the Oregon coast went into the colour study. Final plate: 12,000 × 7,500 px, rendered in Procreate over a digital under-painting."
    ],
    "thumbnail": "/images/projects/02-the-last-coast.svg",
    "layout": "bleed",
    "rowGroup": 1,
    "parallax": 0.10
  },
  {
    "slug": "quiet-country",
    "id": "06",
    "number": "III",
    "title": { "before": "Quiet ", "emphasis": "Country", "after": "" },
    "meta": "Editorial series · 2025 — personal",
    "date": "2025-04",
    "notes": [
      "The first of an ongoing series of pastoral plates, painted on Sunday mornings as a way to remember a grandmother who described the Bajío countryside the way other people describe weather.",
      "I wanted the light to feel {{belonged-to}} — softened by haze, not staged. The far farmhouse is deliberately tiny; the painting is really about the field doing the work of remembering.",
      "Series of nine. Three published in {{Folio}} magazine, Issue 14."
    ],
    "thumbnail": "/images/projects/06-quiet-country.svg",
    "layout": "pair-wide",
    "rowGroup": 2,
    "parallax": 0.08
  },
  {
    "slug": "hollow-light",
    "id": "03",
    "number": "IV",
    "title": { "before": "", "emphasis": "Hollow", "after": " Light" },
    "meta": "Game environment · concept · 2024 — Penumbra Studios",
    "date": "2024-07",
    "notes": [
      "One of forty environment plates for an unannounced narrative game set in a city that runs on borrowed electricity. The brief asked for {{warm versus cold}} as a moral palette — gold for what is held, cyan for what is owed.",
      "I painted six versions before settling on the one where the figure is barely there. The art directed itself toward absence; the rest of the team caught up later.",
      "Six of the forty plates shipped as the game's pre-order key art."
    ],
    "thumbnail": "/images/projects/03-hollow-light.svg",
    "layout": "pair-narrow",
    "rowGroup": 2,
    "parallax": 0.14
  },
  {
    "slug": "saltwater-hymn",
    "id": "04",
    "number": "V",
    "title": { "before": "Saltwater ", "emphasis": "Hymn", "after": "" },
    "meta": "Personal series · 2025 — wetlands of the Marismas Nacionales",
    "date": "2025-06",
    "notes": [
      "Twelve plates painted across two field trips to the Marismas Nacionales mangroves on the Pacific coast. Each piece is a study in three colours of dusk — the moment the marsh exhales and the herons go silent.",
      "I wanted reeds to feel like a hymn — repeating, slightly off-key, never quite the same beat twice. The rule was: paint each cluster in under three minutes, no corrections.",
      "Print edition of fifty, hand-numbered. Series ongoing."
    ],
    "thumbnail": "/images/projects/04-saltwater-hymn.svg",
    "layout": "bleed-tall",
    "rowGroup": 3,
    "parallax": 0.12
  },
  {
    "slug": "embers-above",
    "id": "05",
    "number": "VI",
    "title": { "before": "", "emphasis": "Embers", "after": " Above" },
    "meta": "Animated short · key environment · 2023 — Verano Animation",
    "date": "2023-09",
    "notes": [
      "Key environment plate for the climax of {{Embers Above}}, a 9-minute animated short about a girl who carries her grandfather's last fire across a canyon. The brief was twenty-six words long and ended with: {{make it warm enough to walk into.}}",
      "Painted in three layers — cold rock, warm rim, hot core — each on its own value scale so the colourist could pull them apart in the final grade.",
      "Short premiered at Annecy 2024, won the Cristal for Graduation Film."
    ],
    "thumbnail": "/images/projects/05-embers-above.svg",
    "layout": "crops",
    "rowGroup": 4,
    "parallax": 0.10,
    "crops": [
      { "ox": "-10%", "oy": "-30%", "scale": 1.4, "caption": "i. canyon mouth", "parallax": 0.06 },
      { "ox": "-30%", "oy": "-50%", "scale": 1.9, "caption": "ii. inner fire", "parallax": 0.10 },
      { "ox": "-55%", "oy": "-30%", "scale": 1.6, "caption": "iii. embers, drifting", "parallax": 0.14 }
    ]
  },
  {
    "slug": "northern-static",
    "id": "07",
    "number": "VII",
    "title": { "before": "Northern ", "emphasis": "Static", "after": "" },
    "meta": "Game concept · 2024 — Halflight Games",
    "date": "2024-11",
    "notes": [
      "One of three approved environment concepts for an arctic survival horror that moves slowly on purpose. The art direction asked for {{quiet menace}} — nothing chasing you, just the world being slightly wrong.",
      "I painted the aurora as one long brushstroke and then erased eighty percent of it. The trick is that the green has to feel {{wet}}, not glowing.",
      "Game in development; full reveal at PAX East 2026."
    ],
    "blurb": "Concept for a research station the player reaches in the third act, when the aurora has been on for sixteen days and no one knows why. The single warm window is the entire emotional brief.",
    "thumbnail": "/images/projects/07-northern-static.svg",
    "layout": "offset",
    "rowGroup": 5,
    "parallax": 0.16
  },
  {
    "slug": "cinder-and-bloom",
    "id": "01",
    "number": "I",
    "title": { "before": "", "emphasis": "Cinder", "after": " & Bloom" },
    "meta": "Animated short · environment design · 2024 — Studio Marrow",
    "date": "2024-03",
    "notes": [
      "Establishing plate for the first sequence of {{Cinder & Bloom}}, a short about a girl who walks through a forest the morning after her town has burned. The piece in the hero is the same painting at full bleed; here it lives in the catalogue, with siblings.",
      "Painted on a single 11×14 canvas in gouache, then re-worked digitally to extend the canopy upward. The figure is intentionally too small for the trees — a scale joke about grief.",
      "Short in post-production; premiere TBD."
    ],
    "thumbnail": "/images/projects/01-cinder-and-bloom.svg",
    "layout": "tail",
    "rowGroup": 6,
    "parallax": 0.10
  }
]
```

- [ ] **Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: errors in `src/lib/projects.ts` and existing pages because the data shape changed and they still import `Project`. That's expected — Task 4 fixes the lib, later tasks fix the pages.

If the only errors are about the new fields not being present on the old `Project` type, ignore them and proceed. (The `Project = Plate` alias should make most usages still type-check; field name changes will surface as errors that get fixed in later tasks.)

- [ ] **Step 3: Commit**

```bash
git add src/data/projects.json
git commit -m "feat(data): seed projects.json with the 7 painterly plates"
```

---

## Task 4: Rewrite `src/lib/projects.ts`

**Files:**
- Modify: `src/lib/projects.ts` (replace contents)

- [ ] **Step 1: Replace `src/lib/projects.ts`**

```ts
// src/lib/projects.ts
import projectsData from "@/data/projects.json";
import type { Plate } from "@/types/project";

const plates = projectsData as Plate[];

/**
 * Editorial gallery order: by `id` ASC (filename id), which is the curated
 * sequence chosen by the design — NOT by date and NOT by display number.
 */
export function getPlates(): Plate[] {
  return [...plates].sort((a, b) => a.id.localeCompare(b.id));
}

export function getPlateBySlug(slug: string): Plate | undefined {
  return plates.find((p) => p.slug === slug);
}

export function getPlateSlugs(): string[] {
  return plates.map((p) => p.slug);
}

/**
 * Groups plates by `rowGroup` to compose the home gallery's editorial rhythm.
 * Returned rows are already in row order; plates within a row are sorted by
 * `id` so the wide member of a pair always renders first.
 */
export function getGalleryRows(): Plate[][] {
  const groups = new Map<number, Plate[]>();
  for (const plate of plates) {
    const list = groups.get(plate.rowGroup) ?? [];
    list.push(plate);
    groups.set(plate.rowGroup, list);
  }
  return Array.from(groups.entries())
    .sort(([a], [b]) => a - b)
    .map(([, row]) => row.sort((a, b) => a.id.localeCompare(b.id)));
}

/**
 * Adjacent plates by editorial gallery order (id ASC).
 * Wraps at the ends so prev/next on the spread page is always defined.
 */
export function getAdjacentPlates(slug: string): { prev: Plate; next: Plate } | undefined {
  const ordered = getPlates();
  const idx = ordered.findIndex((p) => p.slug === slug);
  if (idx < 0) return undefined;
  const prev = ordered[(idx - 1 + ordered.length) % ordered.length];
  const next = ordered[(idx + 1) % ordered.length];
  return { prev, next };
}

// Legacy alias to keep older callers compiling until pages are migrated.
// Remove after Task 14.
export const getProjects = getPlates;
export const getProjectBySlug = getPlateBySlug;
export const getProjectSlugs = getPlateSlugs;
```

- [ ] **Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: existing pages may still throw errors because they reference fields like `name` and `description` that are no longer on `Plate`. That's expected — pages get fixed in Tasks 13–15.

If you see errors only in `src/app/page.tsx`, `src/app/projects/page.tsx`, or `src/app/projects/[slug]/page.tsx` related to missing fields, proceed. Errors anywhere else need to be investigated.

- [ ] **Step 3: Commit**

```bash
git add src/lib/projects.ts
git commit -m "feat(lib): plate accessors with editorial order and row grouping"
```

---

## Task 5: Rewrite `src/app/globals.css` — tokens + ported components layer

**Files:**
- Modify: `src/app/globals.css` (full rewrite)

This is the biggest single edit in the plan. The CSS is ported from `/tmp/design-extract/lety-s-porfotlio/project/styles.css` with these changes from the source:
- alternate paper themes (`bone`, `charcoal`, `sage`) and accent variants are removed (we ship only cream + rust)
- the `.overlay-*` block is removed (no modal in this build)
- a `@media (prefers-reduced-motion: reduce)` block is added at the bottom
- selectors are wrapped in `@layer components` so Tailwind utilities still win
- token vars are duplicated under `@theme inline` so utilities like `bg-paper`, `text-ink`, `text-accent`, `font-serif` work

- [ ] **Step 1: Read the Tailwind v4 docs**

The project already uses Tailwind v4 via `@tailwindcss/postcss`. The `@theme inline` syntax for custom properties is documented at:

```bash
ls /Users/fernandobarraza/Code/PersonalProjects/lety-portfolio/node_modules/tailwindcss/dist/ 2>/dev/null | head
# (Tailwind v4 docs aren't bundled into node_modules; the `@theme inline` block
#  in the existing globals.css is the working example. Pattern: each entry
#  `--color-foo: var(--foo)` becomes a `bg-foo`, `text-foo`, `border-foo`
#  utility. Each `--font-foo: var(--foo)` becomes a `font-foo` utility.)
```

- [ ] **Step 2: Replace `src/app/globals.css` with the full file below**

```css
@import "tailwindcss";

/* ===========================================================
   LETICIA VILLAVERDE SICAIROS — Editorial Art-Book Design System
   Theme: cream paper × rust accent (single baked theme)
   =========================================================== */

:root {
  --paper:        #efe4cc;
  --paper-shade:  #e7d8b8;
  --paper-edge:   #d8c69e;
  --ink:          #1a1014;
  --ink-soft:     #4a2a3a;
  --ink-mute:     #6b4a55;
  --rule:         rgba(26, 16, 20, 0.22);

  --rust:    #c5512a;
  --teal:    #1d5258;
  --magenta: #9c2f5b;
  --ochre:   #c89a3a;
  --plum:    #4d1f3d;

  --accent: var(--rust);

  --pad-x: clamp(20px, 5vw, 96px);
  --pad-y: clamp(48px, 8vw, 140px);
  --max:   1680px;
}

@theme inline {
  --color-paper: var(--paper);
  --color-paper-shade: var(--paper-shade);
  --color-paper-edge: var(--paper-edge);
  --color-ink: var(--ink);
  --color-ink-soft: var(--ink-soft);
  --color-ink-mute: var(--ink-mute);
  --color-accent: var(--accent);
  --color-rule: var(--rule);
  --font-serif: var(--font-cormorant), "EB Garamond", Georgia, serif;
  --font-sans:  var(--font-archivo), system-ui, sans-serif;
  --font-mono:  var(--font-jetbrains-mono), ui-monospace, monospace;
}

* { box-sizing: border-box; }

html, body {
  margin: 0;
  padding: 0;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--font-archivo), "Archivo", system-ui, sans-serif;
  font-size: 17px;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

body {
  overflow-x: hidden;
  position: relative;
}

a { color: inherit; text-decoration: none; }

img { max-width: 100%; display: block; }

@layer components {
  /* paper grain overlay */
  .paper-noise {
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 1;
    opacity: 0.55;
    mix-blend-mode: multiply;
  }

  main { position: relative; z-index: 2; }

  /* ─────────────────  TYPE  ───────────────── */
  .ds-serif, .hero-name, .head-title, .work-title, .overlay-title {
    font-family: var(--font-cormorant), "Cormorant Garamond", "EB Garamond", Georgia, serif;
    font-weight: 400;
    letter-spacing: -0.01em;
  }
  .ds-em, .it { font-style: italic; }

  .label, .cap-num, .cap-meta, .meta {
    font-family: var(--font-archivo), "Archivo", sans-serif;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--ink-mute);
  }

  .rule, .head-rule, .cue-rule {
    display: inline-block;
    height: 1px;
    background: var(--ink);
    vertical-align: middle;
  }
  .rule-x { width: 56px; margin-right: 14px; }

  /* ─────────────────  TOPBAR  ───────────────── */
  .topbar {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 50;
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: center;
    gap: 24px;
    padding: 18px var(--pad-x);
    background: linear-gradient(to bottom, var(--paper) 60%, transparent);
    font-size: 12px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--ink);
    transition: opacity 0.4s ease;
  }
  .topbar.is-hidden { opacity: 0; pointer-events: none; }

  .mark-glyph {
    font-family: var(--font-cormorant), "Cormorant Garamond", serif;
    font-size: 22px;
    letter-spacing: 0.08em;
    font-style: italic;
    font-weight: 500;
    text-transform: none;
  }
  .mark-glyph em { color: var(--accent); font-style: normal; }

  .nav {
    display: flex;
    gap: 28px;
    justify-self: center;
  }
  .nav a {
    position: relative;
    padding: 4px 0;
    font-weight: 500;
  }
  .nav a::after {
    content: "";
    position: absolute;
    left: 0; right: 0; bottom: -2px;
    height: 1px;
    background: var(--accent);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.45s cubic-bezier(.7,0,.2,1);
  }
  .nav a:hover::after { transform: scaleX(1); }

  .topbar-meta {
    display: flex;
    align-items: center;
    gap: 10px;
    justify-self: end;
    color: var(--ink-mute);
    font-weight: 500;
  }
  .meta-dot {
    width: 7px; height: 7px;
    background: var(--accent);
    border-radius: 50%;
    animation: pulse 2.4s ease-in-out infinite;
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50%      { opacity: 0.4; transform: scale(0.7); }
  }

  /* ─────────────────  HERO  ───────────────── */
  .hero {
    min-height: 100vh;
    padding: clamp(96px, 14vh, 180px) var(--pad-x) clamp(48px, 8vh, 96px);
    position: relative;
  }

  .hero-grid {
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    grid-template-rows: auto 1fr auto;
    column-gap: clamp(12px, 2vw, 32px);
    max-width: var(--max);
    margin: 0 auto;
    min-height: calc(100vh - 240px);
  }

  .hero-eyebrow {
    grid-column: 1 / span 6;
    grid-row: 1;
    display: flex;
    align-items: center;
    font-family: var(--font-archivo), "Archivo", sans-serif;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--ink-soft);
  }
  .hero-eyebrow em { color: var(--accent); font-style: normal; padding: 0 2px; }

  .hero-name {
    grid-column: 1 / span 8;
    grid-row: 2;
    margin: 0;
    font-size: clamp(64px, 12vw, 200px);
    line-height: 0.86;
    letter-spacing: -0.025em;
    font-weight: 400;
    display: flex;
    flex-direction: column;
    gap: 0.02em;
    align-self: center;
    position: relative;
    z-index: 4;
  }
  .hero-name .name-line { display: block; }
  .hero-name .line-1 { padding-left: 0; }
  .hero-name .line-2 { padding-left: 1.4em; color: var(--accent); font-weight: 300; }
  .hero-name .line-3 { padding-left: 0.4em; }
  .hero-name em {
    font-style: italic;
    font-weight: 500;
    font-feature-settings: "swsh" 1, "salt" 1;
  }

  .hero-art {
    grid-column: 9 / span 4;
    grid-row: 1 / span 2;
    margin: 0;
    align-self: start;
    margin-top: clamp(24px, 8vh, 96px);
    z-index: 3;
    position: relative;
  }
  .art-frame {
    position: relative;
    aspect-ratio: 4 / 5;
    overflow: hidden;
    background: var(--paper-shade);
    box-shadow:
      0 1px 0 var(--paper-edge),
      0 30px 60px -30px rgba(26, 16, 20, 0.35),
      0 80px 80px -60px rgba(26, 16, 20, 0.25);
  }
  .art-frame img {
    width: 100%; height: 100%;
    object-fit: cover;
    will-change: transform;
  }
  .art-cap {
    display: grid;
    gap: 4px;
    margin-top: 16px;
    padding-left: 2px;
    font-family: var(--font-archivo), "Archivo", sans-serif;
    font-size: 11px;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--ink-mute);
  }
  .art-cap .cap-title {
    font-family: var(--font-cormorant), "Cormorant Garamond", serif;
    font-size: 16px;
    text-transform: none;
    letter-spacing: 0;
    color: var(--ink);
    font-weight: 500;
  }
  .art-cap .cap-title em { color: var(--accent); }

  .hero-tagline {
    grid-column: 1 / span 7;
    grid-row: 3;
    margin: 0;
    font-family: var(--font-cormorant), "Cormorant Garamond", serif;
    font-size: clamp(22px, 2.4vw, 32px);
    line-height: 1.35;
    font-weight: 400;
    color: var(--ink-soft);
    max-width: 26ch;
  }
  .hero-tagline em { color: var(--accent); font-style: italic; }

  .hero-foot {
    grid-column: 1 / -1;
    grid-row: 4;
    display: flex;
    align-items: end;
    justify-content: space-between;
    margin-top: clamp(48px, 8vh, 120px);
    font-family: var(--font-archivo), "Archivo", sans-serif;
    font-size: 11px;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--ink-mute);
  }
  .scroll-cue {
    display: inline-flex;
    align-items: center;
    gap: 14px;
    font-weight: 500;
    color: var(--ink);
    cursor: pointer;
  }
  .cue-rule { width: 80px; }
  .cue-arrow {
    font-size: 14px;
    letter-spacing: 0;
    animation: bob 2.6s ease-in-out infinite;
    display: inline-block;
  }
  @keyframes bob {
    0%, 100% { transform: translateY(0); }
    50%      { transform: translateY(6px); }
  }

  /* ─────────────────  SECTION HEAD  ───────────────── */
  .section-head {
    padding: clamp(80px, 12vh, 160px) var(--pad-x) clamp(40px, 6vh, 72px);
    border-top: 1px solid var(--rule);
    position: relative;
  }
  .head-grid {
    max-width: var(--max);
    margin: 0 auto;
    display: grid;
    grid-template-columns: 80px 1fr auto;
    align-items: end;
    gap: clamp(20px, 3vw, 56px);
  }
  .head-tag {
    font-family: var(--font-archivo), "Archivo", sans-serif;
    font-size: 11px;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--ink-mute);
    padding-bottom: 10px;
  }
  .head-title {
    margin: 0;
    font-size: clamp(56px, 9vw, 144px);
    line-height: 0.85;
    letter-spacing: -0.025em;
    font-weight: 400;
  }
  .head-title em { color: var(--accent); font-style: italic; font-weight: 500; }
  .head-meta {
    font-size: 11px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--ink-mute);
    text-align: right;
    display: grid;
    gap: 8px;
    padding-bottom: 10px;
    max-width: 26ch;
  }
  .head-rule {
    width: 60%;
    margin: 4px 0 4px auto;
    background: var(--ink-mute);
  }

  /* ─────────────────  GALLERY  ───────────────── */
  .gallery {
    padding: 0 var(--pad-x) clamp(80px, 12vh, 160px);
    display: grid;
    gap: clamp(80px, 14vh, 200px);
    max-width: var(--max);
    margin: 0 auto;
  }

  .work {
    position: relative;
    isolation: isolate;
    display: block;
  }
  .work:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 4px;
  }
  .work-art {
    position: relative;
    overflow: hidden;
    background: var(--paper-shade);
    box-shadow:
      0 1px 0 var(--paper-edge),
      0 40px 80px -40px rgba(26, 16, 20, 0.30);
  }
  .work-art img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 1.4s cubic-bezier(.2,.7,.2,1);
    will-change: transform;
  }
  .work:hover .work-art img { transform: scale(1.025); }

  .work-cap {
    margin-top: 18px;
    display: grid;
    gap: 6px;
    max-width: 60ch;
  }
  .work-cap .cap-num {
    font-family: var(--font-archivo), "Archivo", sans-serif;
    font-size: 11px;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--ink-mute);
  }
  .work-title {
    margin: 0;
    font-size: clamp(28px, 3.4vw, 52px);
    line-height: 1;
    letter-spacing: -0.02em;
    font-weight: 400;
  }
  .work-title em { color: var(--accent); font-style: italic; font-weight: 500; }
  .work-meta {
    margin: 0;
    color: var(--ink-mute);
    font-size: 14px;
    letter-spacing: 0.02em;
  }

  /* full-bleed wide */
  .work-bleed .work-art { aspect-ratio: 16 / 9; }
  .work-bleed-tall .work-art { aspect-ratio: 21 / 10; }
  .work-bleed {
    margin-left: calc(var(--pad-x) * -0.5);
    margin-right: calc(var(--pad-x) * -0.5);
  }

  .work-cap-overlay {
    position: absolute;
    bottom: 24px;
    left: 32px;
    background: var(--paper);
    padding: 18px 22px 18px 22px;
    margin: 0;
    z-index: 4;
    max-width: 360px;
    box-shadow: 0 20px 40px -20px rgba(26, 16, 20, 0.4);
  }
  .work-cap-overlay .work-title { font-size: clamp(24px, 2.6vw, 36px); }

  /* asymmetric pair */
  .pair {
    display: grid;
    gap: clamp(32px, 5vw, 80px);
    align-items: end;
  }
  .pair-wide-narrow {
    grid-template-columns: 1.45fr 1fr;
  }
  .pair-wide-narrow .work:first-child .work-art { aspect-ratio: 4 / 3; }
  .pair-wide-narrow .work:last-child .work-art {
    aspect-ratio: 3 / 4;
    margin-bottom: 60px;
  }

  /* crops strip */
  .crops {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: clamp(40px, 6vw, 96px);
    align-items: start;
  }
  .crops-cap {
    display: grid;
    gap: 10px;
    align-content: start;
    padding-top: 20px;
    position: sticky;
    top: 100px;
  }
  .crops-cap .cap-num {
    font-family: var(--font-archivo), "Archivo", sans-serif;
    font-size: 11px;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--ink-mute);
  }
  .crops-cap .work-title { font-size: clamp(36px, 4vw, 64px); }
  .crops-cap .work-meta { margin-bottom: 16px; }
  .crops-note {
    font-family: var(--font-cormorant), "Cormorant Garamond", serif;
    font-size: 20px;
    font-style: italic;
    line-height: 1.5;
    color: var(--ink-soft);
    margin: 8px 0 16px;
  }
  .crops-link {
    align-self: start;
    background: transparent;
    border: 0;
    border-bottom: 1px solid var(--ink);
    padding: 6px 0;
    font: inherit;
    font-size: 12px;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--ink);
    cursor: pointer;
    font-weight: 500;
    text-decoration: none;
    display: inline-block;
    transition: color 0.3s, border-color 0.3s;
  }
  .crops-link:hover { color: var(--accent); border-color: var(--accent); }

  .crops-strip {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: clamp(16px, 2vw, 32px);
  }
  .crop {
    margin: 0;
    display: grid;
    gap: 10px;
  }
  .crop-1 { margin-top: 80px; }
  .crop-2 { margin-top: 0; }
  .crop-3 { margin-top: 140px; }

  .crop-mask {
    position: relative;
    aspect-ratio: 3 / 4;
    overflow: hidden;
    background: var(--paper-shade);
    box-shadow: 0 30px 50px -30px rgba(26, 16, 20, 0.35);
  }
  .crop-mask img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: translate(var(--ox, 0), var(--oy, 0)) scale(var(--scale, 1.5));
    transform-origin: center;
  }
  .crop figcaption {
    font-family: var(--font-cormorant), "Cormorant Garamond", serif;
    font-style: italic;
    font-size: 14px;
    color: var(--ink-mute);
    letter-spacing: 0.02em;
  }

  /* offset single */
  .work-offset {
    display: grid;
    grid-template-columns: 1.7fr 1fr;
    gap: clamp(32px, 5vw, 80px);
    align-items: center;
  }
  .work-offset .work-art { aspect-ratio: 4 / 5; }
  .work-cap-side { margin-top: 0; }
  .work-cap-side .work-title { font-size: clamp(36px, 4.5vw, 72px); }
  .work-blurb {
    font-family: var(--font-cormorant), "Cormorant Garamond", serif;
    font-style: italic;
    font-size: 20px;
    line-height: 1.5;
    color: var(--ink-soft);
    margin-top: 12px;
    max-width: 32ch;
  }

  /* tail (final catalogued plate) */
  .work-tail {
    max-width: 740px;
    margin-left: auto;
    margin-right: 8%;
  }
  .work-tail .work-art { aspect-ratio: 4 / 5; }

  /* ─────────────────  ABOUT  ───────────────── */
  .about {
    padding: 0 var(--pad-x) clamp(80px, 12vh, 160px);
    max-width: var(--max);
    margin: 0 auto;
    display: grid;
    grid-template-columns: 5fr 7fr;
    gap: clamp(40px, 6vw, 120px);
    align-items: start;
  }
  .about-portrait {
    margin: 0;
    position: sticky;
    top: 100px;
  }
  .portrait-frame {
    aspect-ratio: 3 / 4;
    overflow: hidden;
    background: var(--paper-shade);
    box-shadow:
      0 1px 0 var(--paper-edge),
      0 40px 60px -30px rgba(26, 16, 20, 0.35);
  }
  .portrait-frame svg {
    width: 100%; height: 100%;
    display: block;
  }
  .portrait-cap {
    margin-top: 16px;
    display: grid;
    gap: 4px;
    font-family: var(--font-archivo), "Archivo", sans-serif;
    font-size: 11px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--ink-mute);
  }
  .about-text { padding-top: 12px; }
  .about-text p {
    font-family: var(--font-cormorant), "Cormorant Garamond", serif;
    font-size: clamp(20px, 1.7vw, 26px);
    line-height: 1.55;
    margin: 0 0 1.2em;
    color: var(--ink);
    text-wrap: pretty;
  }
  .about-lead {
    font-size: clamp(28px, 3vw, 44px) !important;
    line-height: 1.25 !important;
    font-weight: 400;
    letter-spacing: -0.01em;
    color: var(--ink) !important;
    margin-bottom: 1em !important;
  }
  .about-lead em { color: var(--accent); }
  .about-clients {
    display: grid;
    gap: 6px;
    font-family: var(--font-archivo), "Archivo", sans-serif !important;
    font-size: 13px !important;
    line-height: 1.7 !important;
    margin-top: 32px !important;
    padding-top: 24px;
    border-top: 1px solid var(--rule);
    color: var(--ink-mute) !important;
  }
  .clients-label {
    font-size: 11px;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--ink-soft);
  }

  /* ─────────────────  CONTACT  ───────────────── */
  .contact {
    padding: clamp(96px, 14vh, 180px) var(--pad-x) clamp(48px, 8vh, 96px);
    border-top: 1px solid var(--rule);
    background:
      radial-gradient(ellipse at 80% 20%, color-mix(in oklch, var(--accent) 10%, transparent), transparent 50%),
      var(--paper);
    max-width: 100%;
    position: relative;
  }
  .contact-eyebrow {
    display: flex;
    align-items: center;
    font-family: var(--font-archivo), "Archivo", sans-serif;
    font-size: 11px;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--ink-mute);
    max-width: var(--max);
    margin: 0 auto 48px;
    padding-left: 0;
  }
  .contact-prompt {
    margin: 0 auto;
    max-width: var(--max);
    font-size: clamp(56px, 11vw, 180px);
    line-height: 0.92;
    letter-spacing: -0.025em;
    font-weight: 300;
    color: var(--ink);
  }
  .contact-prompt em {
    color: var(--accent);
    font-style: italic;
    font-weight: 500;
  }
  .contact-grid {
    margin: clamp(48px, 8vh, 96px) auto 0;
    max-width: var(--max);
    display: grid;
    grid-template-columns: 1.5fr 1fr 1fr;
    gap: 0;
    border-top: 1px solid var(--rule);
  }
  .contact-item {
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: end;
    gap: 6px 12px;
    padding: 28px 24px 28px 0;
    border-bottom: 1px solid var(--rule);
    border-right: 1px solid var(--rule);
    position: relative;
    transition: background 0.4s, padding-left 0.4s ease;
  }
  .contact-item:last-child { border-right: 0; }
  .contact-item:hover {
    background: color-mix(in oklch, var(--accent) 8%, transparent);
    padding-left: 18px;
  }
  .ci-label {
    grid-column: 1;
    grid-row: 1;
    font-size: 11px;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--ink-mute);
  }
  .ci-value {
    grid-column: 1;
    grid-row: 2;
    font-family: var(--font-cormorant), "Cormorant Garamond", serif;
    font-size: clamp(20px, 2.4vw, 32px);
    line-height: 1.1;
    color: var(--ink);
  }
  .contact-primary .ci-value { font-style: italic; color: var(--accent); }
  .ci-arrow {
    grid-column: 2;
    grid-row: 1 / span 2;
    align-self: end;
    font-size: 22px;
    color: var(--ink);
    transition: transform 0.4s;
  }
  .contact-item:hover .ci-arrow { transform: translate(4px, -4px); }

  .colophon {
    margin: clamp(64px, 10vh, 120px) auto 0;
    max-width: var(--max);
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: center;
    gap: 32px;
    padding-top: 24px;
    border-top: 1px solid var(--rule);
    font-size: 11px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--ink-mute);
  }
  .col-mark {
    font-family: var(--font-cormorant), "Cormorant Garamond", serif;
    font-style: italic;
    font-size: 18px;
    letter-spacing: 0.08em;
    text-transform: none;
    color: var(--ink);
  }
  .col-mark em { color: var(--accent); font-style: normal; }
  .col-line {
    font-style: italic;
    text-transform: none;
    letter-spacing: 0;
    font-family: var(--font-cormorant), "Cormorant Garamond", serif;
    font-size: 14px;
    color: var(--ink-soft);
  }

  /* ─────────────────  PROJECT SPREAD (page route /projects/[slug]) ───────────────── */
  .spread {
    max-width: var(--max);
    margin: clamp(96px, 12vh, 140px) auto 0;
    padding: 0 var(--pad-x) clamp(80px, 12vh, 160px);
    display: grid;
    grid-template-columns: 1.4fr 1fr;
    gap: clamp(32px, 4vw, 80px);
    align-items: start;
  }
  .spread-art {
    background: var(--paper-shade);
    aspect-ratio: 4 / 5;
    overflow: hidden;
    box-shadow:
      0 1px 0 var(--paper-edge),
      0 40px 80px -30px rgba(26, 16, 20, 0.30);
  }
  .spread-art img { width: 100%; height: 100%; object-fit: cover; }
  .spread-text {
    padding-top: 12px;
    display: grid;
    align-content: start;
    gap: 16px;
    position: sticky;
    top: 96px;
  }
  .spread-num {
    font-family: var(--font-archivo), "Archivo", sans-serif;
    font-size: 11px;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--ink-mute);
  }
  .spread-title {
    margin: 0;
    font-family: var(--font-cormorant), "Cormorant Garamond", serif;
    font-size: clamp(40px, 4.4vw, 72px);
    line-height: 0.95;
    letter-spacing: -0.02em;
    font-weight: 400;
  }
  .spread-title em { color: var(--accent); font-style: italic; font-weight: 500; }
  .spread-meta {
    margin: 0 0 16px;
    font-size: 13px;
    color: var(--ink-mute);
    letter-spacing: 0.02em;
  }
  .spread-notes {
    font-family: var(--font-cormorant), "Cormorant Garamond", serif;
    font-size: 19px;
    line-height: 1.55;
    color: var(--ink);
  }
  .spread-notes p { margin: 0 0 1em; text-wrap: pretty; }
  .spread-notes em { color: var(--accent); font-style: italic; }
  .spread-nav {
    margin-top: 32px;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 16px;
    padding-top: 18px;
    border-top: 1px solid var(--rule);
    font-family: var(--font-archivo), "Archivo", sans-serif;
    font-size: 11px;
    letter-spacing: 0.22em;
    text-transform: uppercase;
  }
  .spread-prev { text-align: left; }
  .spread-next { text-align: right; }
  .spread-prev:hover, .spread-next:hover { color: var(--accent); }
  .spread-pager {
    text-align: center;
    color: var(--ink-mute);
    font-family: var(--font-jetbrains-mono), "JetBrains Mono", monospace;
    font-size: 12px;
    letter-spacing: 0.1em;
  }

  /* skip-to-main */
  .skip-link {
    position: absolute;
    left: 12px;
    top: 12px;
    transform: translateY(-200%);
    z-index: 100;
    background: var(--paper);
    color: var(--ink);
    padding: 10px 14px;
    font-size: 12px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    border: 1px solid var(--ink);
    transition: transform 0.2s;
  }
  .skip-link:focus { transform: translateY(0); outline: 2px solid var(--accent); outline-offset: 2px; }

  /* ─────────────────  SCROLL REVEAL  ───────────────── */
  [data-reveal] {
    opacity: 0;
    transform: translateY(28px);
    transition: opacity 1.1s cubic-bezier(.2,.7,.2,1), transform 1.1s cubic-bezier(.2,.7,.2,1);
  }
  [data-reveal].is-in {
    opacity: 1;
    transform: translateY(0);
  }

  /* brushy mask reveal (artwork) */
  .work-art::after {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--paper);
    transform-origin: left;
    transform: scaleX(1);
    transition: transform 1.4s cubic-bezier(.7,0,.2,1) 0.1s;
    z-index: 3;
    pointer-events: none;
  }
  .is-in .work-art::after,
  .work-art.is-in::after {
    transform: scaleX(0);
  }
}

/* ─────────────────  RESPONSIVE  ───────────────── */
@media (max-width: 880px) {
  .topbar {
    grid-template-columns: 1fr auto;
    gap: 12px;
  }
  .topbar-meta { display: none; }
  .nav { gap: 18px; justify-self: end; }

  .hero-grid { display: block; }
  .hero-name { font-size: clamp(56px, 18vw, 110px); }
  .hero-name .line-2 { padding-left: 0.6em; }
  .hero-art { margin: 32px 0; }
  .hero-tagline { margin-top: 32px; max-width: none; }
  .hero-foot { margin-top: 48px; flex-direction: column; align-items: flex-start; gap: 16px; }

  .head-grid { grid-template-columns: 1fr; gap: 16px; }
  .head-meta { text-align: left; }

  .pair-wide-narrow,
  .crops,
  .work-offset,
  .about,
  .contact-grid,
  .colophon,
  .spread {
    grid-template-columns: 1fr;
  }
  .crops-strip { grid-template-columns: 1fr; }
  .crop-1, .crop-2, .crop-3 { margin-top: 0; }
  .crops-cap { position: static; }
  .spread-text { position: static; }

  .contact-item { border-right: 0; padding-right: 0; }
  .colophon { gap: 12px; text-align: left; }

  .work-bleed { margin-left: 0; margin-right: 0; }
  .work-cap-overlay { position: static; margin-top: 16px; max-width: none; }

  .work-tail { margin-right: 0; max-width: none; }
}

/* ─────────────────  REDUCED MOTION  ───────────────── */
@media (prefers-reduced-motion: reduce) {
  [data-reveal],
  [data-reveal].is-in,
  .work-art::after,
  .work:hover .work-art img,
  .nav a::after,
  .topbar,
  .contact-item,
  .ci-arrow,
  .crops-link,
  .spread-prev,
  .spread-next {
    transition: none !important;
  }
  [data-reveal] {
    opacity: 1 !important;
    transform: none !important;
  }
  .work-art::after {
    transform: scaleX(0) !important;
  }
  .meta-dot,
  .cue-arrow {
    animation: none !important;
  }
}
```

- [ ] **Step 3: Lint and verify it parses**

```bash
cd /Users/fernandobarraza/Code/PersonalProjects/lety-portfolio
npm run lint
```

Expected: no CSS errors. JS/TS errors from old pages still referencing zinc classes are expected and get cleaned up later.

- [ ] **Step 4: Commit**

```bash
git add src/app/globals.css
git commit -m "feat(styles): port editorial design system tokens and components layer"
```

---

## Task 6: Rewrite `src/app/layout.tsx` — fonts, body attrs, RevealRoot mount

**Files:**
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Read the next/font docs**

```bash
cat /Users/fernandobarraza/Code/PersonalProjects/lety-portfolio/node_modules/next/dist/docs/01-app/03-api-reference/02-components/font.md | head -120
```

Note the Google Fonts API: `import { Cormorant_Garamond, Archivo, JetBrains_Mono } from 'next/font/google'`. Names use underscores in place of spaces. Each call returns an object with `.variable` (CSS var name) that you spread on `<html className>`.

- [ ] **Step 2: Replace `src/app/layout.tsx`**

```tsx
// src/app/layout.tsx
import type { Metadata } from "next";
import { Cormorant_Garamond, Archivo, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { RevealRoot } from "@/components/motion/RevealRoot";
import { SkipLink } from "@/components/layout/SkipLink";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Leticia Villaverde Sicairos — Background Painter",
    template: "%s · Leticia Villaverde Sicairos",
  },
  description:
    "Atmospheric environments and concept painting for animation, film, and games.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-paper="cream"
      data-accent="rust"
      className={`${cormorant.variable} ${archivo.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SkipLink />
        <RevealRoot>{children}</RevealRoot>
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Type-check**

```bash
npx tsc --noEmit
```

Expected: errors about missing `@/components/motion/RevealRoot` and `@/components/layout/SkipLink` — those are Tasks 7 and 8. Proceed; this layout file will compile after those tasks.

- [ ] **Step 4: Commit (will work once Tasks 7+8 land)**

We need to land RevealRoot + SkipLink before this file compiles. Stage but defer the commit until Task 8 is done — see Task 8 final step.

```bash
git add src/app/layout.tsx
# Don't commit yet — Task 8 will commit this together with the new components.
```

---

## Task 7: Build motion primitives — `RevealRoot`, `Reveal`, `Parallax`

**Files:**
- Create: `src/components/motion/RevealRoot.tsx`
- Create: `src/components/motion/Reveal.tsx`
- Create: `src/components/motion/Parallax.tsx`
- Create: `src/components/motion/prefersReducedMotion.ts`

- [ ] **Step 1: Read the App Router directives doc (refresher on `"use client"`)**

```bash
cat /Users/fernandobarraza/Code/PersonalProjects/lety-portfolio/node_modules/next/dist/docs/01-app/03-api-reference/01-directives/use-client.md | head -60
```

- [ ] **Step 2: Create `src/components/motion/prefersReducedMotion.ts`**

```ts
// src/components/motion/prefersReducedMotion.ts
"use client";

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
```

- [ ] **Step 3: Create `src/components/motion/RevealRoot.tsx`**

```tsx
// src/components/motion/RevealRoot.tsx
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
```

- [ ] **Step 4: Create `src/components/motion/Reveal.tsx`**

```tsx
// src/components/motion/Reveal.tsx
import type { ElementType, ReactNode, ComponentPropsWithoutRef } from "react";

type RevealProps<T extends ElementType = "div"> = {
  as?: T;
  delayMs?: number;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children">;

/**
 * Server component. Marks its child element with `data-reveal` and an optional
 * inline transitionDelay so RevealRoot's IntersectionObserver picks it up.
 */
export function Reveal<T extends ElementType = "div">({
  as,
  delayMs = 0,
  children,
  style,
  ...rest
}: RevealProps<T>) {
  const Tag = (as ?? "div") as ElementType;
  const merged = delayMs > 0 ? { ...style, transitionDelay: `${delayMs}ms` } : style;
  return (
    <Tag data-reveal="" style={merged} {...rest}>
      {children}
    </Tag>
  );
}
```

- [ ] **Step 5: Create `src/components/motion/Parallax.tsx`**

```tsx
// src/components/motion/Parallax.tsx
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
```

- [ ] **Step 6: Type-check**

```bash
npx tsc --noEmit
```

Expected: errors only in `src/app/layout.tsx` (RevealRoot now exists; SkipLink is still missing — fixed in Task 8). Errors in old pages still expected.

- [ ] **Step 7: Defer commit**

```bash
git add src/components/motion/
# Stage only — commit lands with Task 8
```

---

## Task 8: Build layout chrome — `SkipLink`, `PaperNoise`, `TopBar`, `Colophon`

**Files:**
- Create: `src/components/layout/SkipLink.tsx`
- Create: `src/components/layout/PaperNoise.tsx`
- Create: `src/components/layout/TopBar.tsx`
- Create: `src/components/layout/Colophon.tsx`

- [ ] **Step 1: Create `src/components/layout/SkipLink.tsx`**

```tsx
// src/components/layout/SkipLink.tsx
export function SkipLink() {
  return (
    <a className="skip-link" href="#top">
      Skip to content
    </a>
  );
}
```

- [ ] **Step 2: Create `src/components/layout/PaperNoise.tsx`**

```tsx
// src/components/layout/PaperNoise.tsx
export function PaperNoise() {
  return (
    <svg className="paper-noise" aria-hidden="true">
      <filter id="paperGrain">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} stitchTiles="stitch" />
        <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0   0 0 0 0.18 0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#paperGrain)" />
    </svg>
  );
}
```

- [ ] **Step 3: Create `src/components/layout/TopBar.tsx`**

```tsx
// src/components/layout/TopBar.tsx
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
```

- [ ] **Step 4: Create `src/components/layout/Colophon.tsx`**

```tsx
// src/components/layout/Colophon.tsx
export function Colophon() {
  return (
    <footer className="colophon">
      <span className="col-mark">
        L<em>·</em>V<em>·</em>S
      </span>
      <span className="col-line">
        Painted, written, and bound by hand. © MMXXVI Leticia Villaverde Sicairos.
      </span>
      <span className="col-meta">
        Set in Cormorant Garamond &amp; Archivo · printed on cream stock.
      </span>
    </footer>
  );
}
```

- [ ] **Step 5: Type-check**

```bash
npx tsc --noEmit
```

Expected: still errors in old pages (Tasks 13–15 fix them). Layout/motion/chrome should now type-check clean.

- [ ] **Step 6: Commit motion + layout chrome + the new layout.tsx as a single change**

```bash
git add src/components/motion/ src/components/layout/ src/app/layout.tsx
git commit -m "feat(layout): editorial fonts, motion primitives, and chrome components"
```

---

## Task 9: Rewrite UI primitives — `Heading`, `Text`, and add `RichText`

**Files:**
- Modify: `src/components/ui/Heading/index.tsx` (full rewrite)
- Modify: `src/components/ui/Text/index.tsx` (full rewrite)
- Create: `src/components/ui/RichText.tsx`
- Modify: `src/components/ui/index.ts`

- [ ] **Step 1: Rewrite `src/components/ui/Heading/index.tsx`**

```tsx
// src/components/ui/Heading/index.tsx
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
type HeadingVariant = "hero-name" | "section" | "plate" | "spread";

const variantClass: Record<HeadingVariant, string> = {
  "hero-name": "hero-name",
  "section":   "head-title",
  "plate":     "work-title",
  "spread":    "spread-title",
};

type HeadingProps = {
  level?: HeadingLevel;
  variant?: HeadingVariant;
  as?: ElementType;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<"h1">, "children">;

export function Heading({
  level = 2,
  variant = "plate",
  as,
  className,
  children,
  ...rest
}: HeadingProps) {
  const Tag = (as ?? (`h${level}` as ElementType)) as ElementType;
  return (
    <Tag className={cn(variantClass[variant], className)} {...rest}>
      {children}
    </Tag>
  );
}
```

- [ ] **Step 2: Rewrite `src/components/ui/Text/index.tsx`**

```tsx
// src/components/ui/Text/index.tsx
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type TextVariant =
  | "eyebrow"
  | "cap-num"
  | "work-meta"
  | "tagline"
  | "blurb"
  | "body"
  | "colophon"
  | "head-tag";

const variantClass: Record<TextVariant, string> = {
  "eyebrow":   "label",
  "cap-num":   "cap-num",
  "work-meta": "work-meta",
  "tagline":   "hero-tagline",
  "blurb":     "work-blurb",
  "body":      "spread-notes",
  "colophon":  "col-line",
  "head-tag":  "head-tag",
};

type TextProps<T extends ElementType = "p"> = {
  variant?: TextVariant;
  as?: T;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children">;

export function Text<T extends ElementType = "p">({
  variant = "body",
  as,
  className,
  children,
  ...rest
}: TextProps<T>) {
  const Tag = (as ?? "p") as ElementType;
  return (
    <Tag className={cn(variantClass[variant], className)} {...rest}>
      {children}
    </Tag>
  );
}
```

- [ ] **Step 3: Create `src/components/ui/RichText.tsx`**

```tsx
// src/components/ui/RichText.tsx
import { Fragment } from "react";

/**
 * Splits text on `{{emphasis}}` markers and wraps matched spans in <em>.
 * Server component. Pure string transformation, no HTML injection.
 */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/\{\{([^}]+)\}\}/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <em key={i}>{part}</em>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
```

- [ ] **Step 4: Update `src/components/ui/index.ts`**

```ts
// src/components/ui/index.ts
export { Heading } from "./Heading";
export { Text, type TextVariant } from "./Text";
export { RichText } from "./RichText";
```

- [ ] **Step 5: Type-check**

```bash
npx tsc --noEmit
```

Expected: errors in pages (Tasks 13–15 fix). UI module itself should be clean.

- [ ] **Step 6: Commit**

```bash
git add src/components/ui/
git commit -m "feat(ui): editorial Heading, Text, and RichText primitives"
```

---

## Task 10: Build sections — `Hero`, `SectionHead`, `About`, `Contact`

**Files:**
- Create: `src/components/sections/Hero.tsx`
- Create: `src/components/sections/SectionHead.tsx`
- Create: `src/components/sections/About.tsx`
- Create: `src/components/sections/Contact.tsx`
- Create: `src/components/sections/PlateTitle.tsx` (small helper, used by gallery rows too)

- [ ] **Step 1: Create `src/components/sections/PlateTitle.tsx`**

```tsx
// src/components/sections/PlateTitle.tsx
import type { PlateTitle as PlateTitleType } from "@/types/project";

/**
 * Renders a structured PlateTitle as text with the emphasis word in <em>.
 */
export function PlateTitle({ title }: { title: PlateTitleType }) {
  return (
    <>
      {title.before ?? ""}
      <em>{title.emphasis}</em>
      {title.after ?? ""}
    </>
  );
}

export function plateTitleString(title: PlateTitleType): string {
  return `${title.before ?? ""}${title.emphasis}${title.after ?? ""}`;
}
```

- [ ] **Step 2: Create `src/components/sections/SectionHead.tsx`**

```tsx
// src/components/sections/SectionHead.tsx
import type { ReactNode } from "react";

type Props = {
  id?: string;
  tag: string;
  /** Title with structured emphasis: e.g. ['Selected ', 'Works', ''] */
  before?: string;
  emphasis: string;
  after?: string;
  meta?: ReactNode;
};

export function SectionHead({ id, tag, before, emphasis, after, meta }: Props) {
  return (
    <section className="section-head" id={id}>
      <div className="head-grid">
        <span className="head-tag">{tag}</span>
        <h2 className="head-title">
          {before ?? ""}<em>{emphasis}</em>{after ?? ""}
        </h2>
        {meta ? <div className="head-meta">{meta}</div> : null}
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Create `src/components/sections/Hero.tsx`**

```tsx
// src/components/sections/Hero.tsx
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import type { Plate } from "@/types/project";

export function Hero({ heroPlate }: { heroPlate: Plate }) {
  return (
    <section className="hero">
      <div className="hero-grid">
        <Reveal as="div" className="hero-eyebrow">
          <span className="rule rule-x" />
          <span className="eyebrow-text">
            N<em>°</em> 01 — Background Painter at large
          </span>
        </Reveal>

        <Reveal as="h1" className="hero-name" aria-label="Leticia Villaverde Sicairos">
          <span className="name-line line-1"><em>Leticia</em></span>
          <span className="name-line line-2">Villaverde</span>
          <span className="name-line line-3"><em>Sicairos</em></span>
        </Reveal>

        <Reveal as="figure" className="hero-art">
          <Parallax intensity={heroPlate.parallax}>
            <div className="art-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={heroPlate.thumbnail}
                alt="Sunset forest with figure between two trees"
                loading="eager"
              />
            </div>
          </Parallax>
          <figcaption className="art-cap">
            <span className="cap-num">↳ Plate I</span>
            <span className="cap-title">
              <em>Cinder &amp; Bloom</em>, dawn study
            </span>
            <span className="cap-meta">gouache · digital · 2024</span>
          </figcaption>
        </Reveal>

        <Reveal as="p" className="hero-tagline">
          I paint the air <em>between</em> things —<br />
          atmospheric environments &amp; concept work for animation, film, and games.
        </Reveal>

        <Reveal as="div" className="hero-foot">
          <a className="scroll-cue" href="#works">
            <span className="cue-rule" />
            <span className="cue-label">Selected Works</span>
            <span className="cue-arrow">↓</span>
          </a>
          <span className="hero-foot-meta">
            Based in Guadalajara &amp; everywhere the light is good.
          </span>
        </Reveal>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Create `src/components/sections/About.tsx`**

```tsx
// src/components/sections/About.tsx
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";

export function About() {
  return (
    <section className="about">
      <Reveal as="figure" className="about-portrait">
        <Parallax intensity={0.10}>
          <div className="portrait-frame">
            <svg viewBox="0 0 600 800" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="pBg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#4d1f3d" />
                  <stop offset="0.7" stopColor="#7c2f3a" />
                  <stop offset="1" stopColor="#c5512a" />
                </linearGradient>
                <filter id="pBrush">
                  <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={2} seed={9} />
                  <feDisplacementMap in="SourceGraphic" scale={22} />
                </filter>
                <filter id="pGrain">
                  <feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves={2} />
                  <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.22 0" />
                </filter>
              </defs>
              <rect width="600" height="800" fill="url(#pBg)" />
              <g filter="url(#pBrush)">
                <ellipse cx={300} cy={280} rx={115} ry={140} fill="#1a0d18" />
                <path d="M 130 800 L 130 540 Q 180 420 300 410 Q 420 420 470 540 L 470 800 Z" fill="#1a0d18" />
                <path d="M 195 220 Q 200 140 300 140 Q 400 140 405 220 Q 420 280 380 320 L 220 320 Q 180 280 195 220 Z" fill="#0a0509" />
                <ellipse cx={370} cy={280} rx={22} ry={40} fill="#e8965a" opacity={0.35} />
                <path d="M 240 460 L 300 510 L 360 460" fill="none" stroke="#c89a3a" strokeWidth={6} opacity={0.55} />
              </g>
              <rect width="600" height="800" filter="url(#pGrain)" opacity={0.6} />
            </svg>
          </div>
        </Parallax>
        <figcaption className="portrait-cap">
          <span className="cap-num">Self-portrait, after a long studio day</span>
          <span className="cap-meta">oil on linen · 2025</span>
        </figcaption>
      </Reveal>

      <div className="about-text">
        <Reveal as="p" className="about-lead">
          <em>Leticia Villaverde Sicairos</em> is a background painter working between Guadalajara and Los Angeles.
        </Reveal>
        <Reveal as="p">
          She paints environments and concept art for animation, film, and games — the kind of pictures that disappear behind the story they&apos;re carrying. Her work has been part of festival shorts, mid-budget features, and an unannounced number of games she isn&apos;t allowed to talk about yet.
        </Reveal>
        <Reveal as="p">
          Trained in classical painting at La Esmeralda and informally everywhere else, she keeps a plein-air kit in the back of her car and an ongoing argument with herself about whether the sky should be warmer than the ground.
        </Reveal>
        <Reveal as="p" className="about-clients">
          <span className="clients-label">Selected clients</span>
          <span className="clients-list">
            Studio Marrow · Cradlewood Pictures · Penumbra Studios · Verano Animation · Halflight Games · Folio Magazine · the occasional restaurant mural
          </span>
        </Reveal>
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Create `src/components/sections/Contact.tsx`**

```tsx
// src/components/sections/Contact.tsx
import { Reveal } from "@/components/motion/Reveal";
import { Colophon } from "@/components/layout/Colophon";

export function Contact() {
  return (
    <section className="contact" id="contact">
      <Reveal as="div" className="contact-eyebrow">
        <span className="rule rule-x" />
        <span>§ IV — Get in touch</span>
      </Reveal>

      <Reveal as="h2" className="contact-prompt">
        <em>Would you</em> like<br />
        to make something<br />
        <em>together?</em>
      </Reveal>

      <div className="contact-grid">
        <Reveal as="a" className="contact-item contact-primary" href="mailto:leticia@villaverdesicairos.art">
          <span className="ci-label">Email</span>
          <span className="ci-value">leticia@villaverdesicairos.art</span>
          <span className="ci-arrow">↗</span>
        </Reveal>
        <Reveal as="a" className="contact-item" href="https://artstation.com/letyvs" target="_blank" rel="noopener">
          <span className="ci-label">Portfolio</span>
          <span className="ci-value">ArtStation / letyvs</span>
          <span className="ci-arrow">↗</span>
        </Reveal>
        <Reveal as="a" className="contact-item" href="https://instagram.com/lety.paints" target="_blank" rel="noopener">
          <span className="ci-label">Studio diary</span>
          <span className="ci-value">Instagram / @lety.paints</span>
          <span className="ci-arrow">↗</span>
        </Reveal>
      </div>

      <Colophon />
    </section>
  );
}
```

- [ ] **Step 6: Type-check**

```bash
npx tsc --noEmit
```

Expected: page errors persist; sections clean.

- [ ] **Step 7: Commit**

```bash
git add src/components/sections/
git commit -m "feat(sections): hero, section-head, about, contact"
```

---

## Task 11: Build gallery row components

**Files:**
- Create: `src/components/gallery/PlateBleed.tsx`
- Create: `src/components/gallery/PlatePair.tsx`
- Create: `src/components/gallery/PlateBleedTall.tsx`
- Create: `src/components/gallery/PlateCrops.tsx`
- Create: `src/components/gallery/PlateOffset.tsx`
- Create: `src/components/gallery/PlateTail.tsx`

Each row component takes its plate(s) and renders the corresponding markup. They use `<Link>` with the full title as accessible name. Image elements are wrapped in `<Parallax>`.

- [ ] **Step 1: Create `src/components/gallery/PlateBleed.tsx`**

```tsx
// src/components/gallery/PlateBleed.tsx
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { PlateTitle, plateTitleString } from "@/components/sections/PlateTitle";
import type { Plate } from "@/types/project";

export function PlateBleed({ plate }: { plate: Plate }) {
  return (
    <Reveal as="article" className="work work-bleed">
      <Link
        href={`/projects/${plate.slug}`}
        className="work"
        aria-label={`Open ${plateTitleString(plate.title)}`}
      >
        <Parallax intensity={plate.parallax} className="work-art">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={plate.thumbnail} alt="" />
        </Parallax>
        <div className="work-cap">
          <span className="cap-num">Plate {plate.number}</span>
          <h3 className="work-title"><PlateTitle title={plate.title} /></h3>
          <p className="work-meta">{plate.meta}</p>
        </div>
      </Link>
    </Reveal>
  );
}
```

- [ ] **Step 2: Create `src/components/gallery/PlateBleedTall.tsx`**

```tsx
// src/components/gallery/PlateBleedTall.tsx
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { PlateTitle, plateTitleString } from "@/components/sections/PlateTitle";
import type { Plate } from "@/types/project";

export function PlateBleedTall({ plate }: { plate: Plate }) {
  return (
    <Reveal as="article" className="work work-bleed work-bleed-tall">
      <Link
        href={`/projects/${plate.slug}`}
        className="work"
        aria-label={`Open ${plateTitleString(plate.title)}`}
      >
        <Parallax intensity={plate.parallax} className="work-art">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={plate.thumbnail} alt="" />
        </Parallax>
        <div className="work-cap work-cap-overlay">
          <span className="cap-num">Plate {plate.number}</span>
          <h3 className="work-title"><PlateTitle title={plate.title} /></h3>
          <p className="work-meta">{plate.meta}</p>
        </div>
      </Link>
    </Reveal>
  );
}
```

- [ ] **Step 3: Create `src/components/gallery/PlatePair.tsx`**

```tsx
// src/components/gallery/PlatePair.tsx
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { PlateTitle, plateTitleString } from "@/components/sections/PlateTitle";
import type { Plate } from "@/types/project";

function PairItem({ plate }: { plate: Plate }) {
  return (
    <Reveal as="article" className="work">
      <Link
        href={`/projects/${plate.slug}`}
        className="work"
        aria-label={`Open ${plateTitleString(plate.title)}`}
      >
        <Parallax intensity={plate.parallax} className="work-art">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={plate.thumbnail} alt="" />
        </Parallax>
        <div className="work-cap">
          <span className="cap-num">Plate {plate.number}</span>
          <h3 className="work-title"><PlateTitle title={plate.title} /></h3>
          <p className="work-meta">{plate.meta}</p>
        </div>
      </Link>
    </Reveal>
  );
}

export function PlatePair({ wide, narrow }: { wide: Plate; narrow: Plate }) {
  return (
    <div className="work-row pair pair-wide-narrow">
      <PairItem plate={wide} />
      <PairItem plate={narrow} />
    </div>
  );
}
```

- [ ] **Step 4: Create `src/components/gallery/PlateCrops.tsx`**

```tsx
// src/components/gallery/PlateCrops.tsx
import Link from "next/link";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { PlateTitle, plateTitleString } from "@/components/sections/PlateTitle";
import type { Plate } from "@/types/project";

export function PlateCrops({ plate }: { plate: Plate }) {
  if (!plate.crops || plate.crops.length !== 3) return null;

  return (
    <div className="work-row crops">
      <Reveal as="div" className="crops-cap">
        <span className="cap-num">Plate {plate.number} · details</span>
        <h3 className="work-title"><PlateTitle title={plate.title} /></h3>
        <p className="work-meta">{plate.meta}</p>
        <p className="crops-note">
          Three crops from the same plate, sequenced as the camera pushes in. The whole plate was painted at 18,000 px wide so the inner light could keep its temperature at full zoom.
        </p>
        <Link
          href={`/projects/${plate.slug}`}
          className="crops-link"
          aria-label={`Open ${plateTitleString(plate.title)}`}
        >
          Open the full plate ↗
        </Link>
      </Reveal>

      <div className="crops-strip">
        {plate.crops.map((crop, i) => {
          const style: CSSProperties & Record<string, string | number> = {
            "--ox": crop.ox,
            "--oy": crop.oy,
            "--scale": crop.scale,
          };
          return (
            <Reveal as="figure" key={i} className={`crop crop-${i + 1}`}>
              <Parallax intensity={crop.parallax} mode="crop">
                <div className="crop-mask" style={style}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={plate.thumbnail} alt="" />
                </div>
              </Parallax>
              <figcaption>{crop.caption}</figcaption>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
```

- [ ] **Step 5: Create `src/components/gallery/PlateOffset.tsx`**

```tsx
// src/components/gallery/PlateOffset.tsx
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { PlateTitle, plateTitleString } from "@/components/sections/PlateTitle";
import type { Plate } from "@/types/project";

export function PlateOffset({ plate }: { plate: Plate }) {
  return (
    <Reveal as="article" className="work work-offset">
      <Link
        href={`/projects/${plate.slug}`}
        className="work"
        aria-label={`Open ${plateTitleString(plate.title)}`}
      >
        <Parallax intensity={plate.parallax} className="work-art">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={plate.thumbnail} alt="" />
        </Parallax>
        <div className="work-cap work-cap-side">
          <span className="cap-num">Plate {plate.number}</span>
          <h3 className="work-title"><PlateTitle title={plate.title} /></h3>
          <p className="work-meta">{plate.meta}</p>
          {plate.blurb ? <p className="work-blurb">{plate.blurb}</p> : null}
        </div>
      </Link>
    </Reveal>
  );
}
```

- [ ] **Step 6: Create `src/components/gallery/PlateTail.tsx`**

```tsx
// src/components/gallery/PlateTail.tsx
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { PlateTitle, plateTitleString } from "@/components/sections/PlateTitle";
import type { Plate } from "@/types/project";

export function PlateTail({ plate }: { plate: Plate }) {
  return (
    <Reveal as="article" className="work work-tail">
      <Link
        href={`/projects/${plate.slug}`}
        className="work"
        aria-label={`Open ${plateTitleString(plate.title)}`}
      >
        <Parallax intensity={plate.parallax} className="work-art">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={plate.thumbnail} alt="" />
        </Parallax>
        <div className="work-cap">
          <span className="cap-num">Plate {plate.number} · catalogued</span>
          <h3 className="work-title"><PlateTitle title={plate.title} /></h3>
          <p className="work-meta">{plate.meta}</p>
        </div>
      </Link>
    </Reveal>
  );
}
```

- [ ] **Step 7: Type-check**

```bash
npx tsc --noEmit
```

Expected: only errors in old pages.

- [ ] **Step 8: Commit**

```bash
git add src/components/gallery/
git commit -m "feat(gallery): six row components for the editorial gallery"
```

---

## Task 12: Build `Gallery` composer

**Files:**
- Create: `src/components/gallery/Gallery.tsx`

- [ ] **Step 1: Create `src/components/gallery/Gallery.tsx`**

```tsx
// src/components/gallery/Gallery.tsx
import type { Plate } from "@/types/project";
import { PlateBleed } from "./PlateBleed";
import { PlatePair } from "./PlatePair";
import { PlateBleedTall } from "./PlateBleedTall";
import { PlateCrops } from "./PlateCrops";
import { PlateOffset } from "./PlateOffset";
import { PlateTail } from "./PlateTail";

/**
 * Renders an editorial gallery from rows produced by getGalleryRows().
 * Each row has 1 or 2 plates depending on the layout.
 */
export function Gallery({ rows }: { rows: Plate[][] }) {
  return (
    <section className="gallery">
      {rows.map((row, i) => {
        const first = row[0];
        if (row.length === 2 && first.layout === "pair-wide") {
          const wide = row.find((p) => p.layout === "pair-wide");
          const narrow = row.find((p) => p.layout === "pair-narrow");
          if (!wide || !narrow) return null;
          return <PlatePair key={i} wide={wide} narrow={narrow} />;
        }
        switch (first.layout) {
          case "bleed":      return <PlateBleed      key={i} plate={first} />;
          case "bleed-tall": return <PlateBleedTall  key={i} plate={first} />;
          case "crops":      return <PlateCrops      key={i} plate={first} />;
          case "offset":     return <PlateOffset     key={i} plate={first} />;
          case "tail":       return <PlateTail       key={i} plate={first} />;
          default:           return null;
        }
      })}
    </section>
  );
}
```

- [ ] **Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: only errors in old pages.

- [ ] **Step 3: Commit**

```bash
git add src/components/gallery/Gallery.tsx
git commit -m "feat(gallery): row composer driven by data layout field"
```

---

## Task 13: Rewrite `src/app/page.tsx` (home)

**Files:**
- Modify: `src/app/page.tsx` (full rewrite)

- [ ] **Step 1: Replace `src/app/page.tsx`**

```tsx
// src/app/page.tsx
import { TopBar } from "@/components/layout/TopBar";
import { PaperNoise } from "@/components/layout/PaperNoise";
import { Hero } from "@/components/sections/Hero";
import { SectionHead } from "@/components/sections/SectionHead";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Gallery } from "@/components/gallery/Gallery";
import { getGalleryRows, getPlateBySlug } from "@/lib/projects";

export default function Home() {
  const heroPlate = getPlateBySlug("cinder-and-bloom");
  if (!heroPlate) throw new Error("Hero plate (cinder-and-bloom) not found in projects.json");
  const rows = getGalleryRows();

  return (
    <>
      <PaperNoise />
      <TopBar />
      <main id="top">
        <Hero heroPlate={heroPlate} />

        <SectionHead
          id="works"
          tag="§ II"
          before="Selected "
          emphasis="Works"
          meta={
            <>
              <span>Seven plates · 2021—2026</span>
              <span className="head-rule" />
              <span>Click any plate to read the studio notes.</span>
            </>
          }
        />

        <Gallery rows={rows} />

        <SectionHead
          id="about"
          tag="§ III"
          before="About the "
          emphasis="painter"
          meta={<span>A short note, a portrait.</span>}
        />

        <About />

        <Contact />
      </main>
    </>
  );
}
```

- [ ] **Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: errors should be gone for `page.tsx`. Errors may persist in `src/app/projects/page.tsx` and `src/app/projects/[slug]/page.tsx` — fixed in Tasks 14 and 15.

- [ ] **Step 3: Build**

```bash
npm run build
```

Expected: build still fails because of old `/projects` pages. Capture and proceed if the only errors are in `src/app/projects/`.

- [ ] **Step 4: Commit**

```bash
git add src/app/page.tsx
git commit -m "feat(home): editorial home page with gallery and sections"
```

---

## Task 14: Rewrite `src/app/projects/page.tsx` (plate index)

**Files:**
- Modify: `src/app/projects/page.tsx`

- [ ] **Step 1: Replace `src/app/projects/page.tsx`**

```tsx
// src/app/projects/page.tsx
import type { Metadata } from "next";
import { TopBar } from "@/components/layout/TopBar";
import { PaperNoise } from "@/components/layout/PaperNoise";
import { SectionHead } from "@/components/sections/SectionHead";
import { Gallery } from "@/components/gallery/Gallery";
import { Colophon } from "@/components/layout/Colophon";
import { getGalleryRows, getPlates } from "@/lib/projects";

export const metadata: Metadata = {
  title: "All plates",
  description: "Selected paintings — atmospheric environments and concept art.",
};

export default function ProjectsPage() {
  const rows = getGalleryRows();
  const total = getPlates().length;

  return (
    <>
      <PaperNoise />
      <TopBar />
      <main id="top">
        <SectionHead
          tag="§"
          before="All "
          emphasis="plates"
          meta={
            <>
              <span>{total} plates · 2021—2026</span>
              <span className="head-rule" />
              <span>Click any plate to read the studio notes.</span>
            </>
          }
        />
        <Gallery rows={rows} />
        <div className="contact">
          <Colophon />
        </div>
      </main>
    </>
  );
}
```

- [ ] **Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: only `src/app/projects/[slug]/page.tsx` should still have errors.

- [ ] **Step 3: Commit**

```bash
git add src/app/projects/page.tsx
git commit -m "feat(projects): plate index reuses Gallery composer"
```

---

## Task 15: Rewrite `src/app/projects/[slug]/page.tsx` (plate spread)

**Files:**
- Modify: `src/app/projects/[slug]/page.tsx`

- [ ] **Step 1: Read the generateStaticParams + generateMetadata docs**

```bash
cat /Users/fernandobarraza/Code/PersonalProjects/lety-portfolio/node_modules/next/dist/docs/01-app/03-api-reference/04-functions/generate-static-params.md | head -80
cat /Users/fernandobarraza/Code/PersonalProjects/lety-portfolio/node_modules/next/dist/docs/01-app/03-api-reference/04-functions/generate-metadata.md | head -60
```

Confirm that the `Promise<{ slug: string }>` params shape used in the existing route is still the v16 idiom. If it's no longer the idiom, adapt accordingly.

- [ ] **Step 2: Replace `src/app/projects/[slug]/page.tsx`**

```tsx
// src/app/projects/[slug]/page.tsx
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopBar } from "@/components/layout/TopBar";
import { PaperNoise } from "@/components/layout/PaperNoise";
import { Colophon } from "@/components/layout/Colophon";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { RichText } from "@/components/ui/RichText";
import { PlateTitle, plateTitleString } from "@/components/sections/PlateTitle";
import {
  getPlateBySlug,
  getPlateSlugs,
  getAdjacentPlates,
  getPlates,
} from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getPlateSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const plate = getPlateBySlug(slug);
  if (!plate) return { title: "Plate" };
  const title = plateTitleString(plate.title);
  return {
    title,
    description: plate.meta,
  };
}

export default async function PlatePage({ params }: Props) {
  const { slug } = await params;
  const plate = getPlateBySlug(slug);
  if (!plate) notFound();

  const adjacent = getAdjacentPlates(slug);
  const ordered = getPlates();
  const idx = ordered.findIndex((p) => p.slug === slug);

  return (
    <>
      <PaperNoise />
      <TopBar />
      <main id="top">
        <article className="spread">
          <Reveal as="figure" className="spread-art">
            <Parallax intensity={plate.parallax}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={plate.thumbnail} alt="" />
            </Parallax>
          </Reveal>

          <Reveal as="div" className="spread-text">
            <span className="spread-num">Plate {plate.number}</span>
            <h1 className="spread-title"><PlateTitle title={plate.title} /></h1>
            <p className="spread-meta">{plate.meta}</p>
            <div className="spread-notes">
              {plate.notes.map((p, i) => (
                <p key={i}><RichText text={p} /></p>
              ))}
            </div>

            {adjacent ? (
              <nav className="spread-nav" aria-label="Plate navigation">
                <Link className="spread-prev" href={`/projects/${adjacent.prev.slug}`}>
                  ← {plateTitleString(adjacent.prev.title)}
                </Link>
                <span className="spread-pager">
                  {String(idx + 1).padStart(2, "0")} / {String(ordered.length).padStart(2, "0")}
                </span>
                <Link className="spread-next" href={`/projects/${adjacent.next.slug}`}>
                  {plateTitleString(adjacent.next.title)} →
                </Link>
              </nav>
            ) : null}
          </Reveal>
        </article>

        <div className="contact">
          <Colophon />
        </div>
      </main>
    </>
  );
}
```

- [ ] **Step 3: Type-check + build**

```bash
npx tsc --noEmit && npm run build
```

Expected: both clean. The build should generate static pages for all 7 plate slugs.

- [ ] **Step 4: Commit**

```bash
git add src/app/projects/[slug]/page.tsx
git commit -m "feat(projects): plate spread page with prev/next and rich studio notes"
```

---

## Task 16: Remove the legacy `Project` type alias and lib aliases

**Files:**
- Modify: `src/types/project.ts`
- Modify: `src/lib/projects.ts`

The legacy `Project` and `getProjects` aliases were transitional. With all callers migrated, remove them.

- [ ] **Step 1: Delete the alias from `src/types/project.ts`**

Remove these lines from the bottom of `src/types/project.ts`:

```ts
// Legacy alias kept temporarily so any in-flight code that imports `Project`
// continues to compile while pages migrate. Remove after Task 14.
export type Project = Plate;
```

- [ ] **Step 2: Delete the aliases from `src/lib/projects.ts`**

Remove these lines from the bottom of `src/lib/projects.ts`:

```ts
// Legacy alias to keep older callers compiling until pages are migrated.
// Remove after Task 14.
export const getProjects = getPlates;
export const getProjectBySlug = getPlateBySlug;
export const getProjectSlugs = getPlateSlugs;
```

- [ ] **Step 3: Verify nothing imports the aliases**

```bash
cd /Users/fernandobarraza/Code/PersonalProjects/lety-portfolio
grep -rn "getProjects\|getProjectBySlug\|getProjectSlugs\|: Project\b\| Project\[\]" src/ || echo "no matches"
```

Expected: `no matches`.

- [ ] **Step 4: Type-check + build**

```bash
npx tsc --noEmit && npm run build
```

Expected: clean.

- [ ] **Step 5: Commit**

```bash
git add src/types/project.ts src/lib/projects.ts
git commit -m "chore: remove transitional Project/getProjects aliases"
```

---

## Task 17: Add `docs/design-system.md` and the AGENTS rule

**Files:**
- Create: `docs/design-system.md`
- Modify: `AGENTS.md`

- [ ] **Step 1: Create `docs/design-system.md`**

```md
# Design system — editorial art-book

This project's UI is an editorial art-book. Cream paper, oxidized ink, asymmetric
gallery rhythm, painterly motion. The implementation lives mainly in
`src/app/globals.css` (tokens + components layer) and the components under
`src/components/`. Read this file before adding or modifying any UI.

## Tokens

Defined in `src/app/globals.css` `:root` and exposed to Tailwind via `@theme inline`.

| CSS var | Tailwind utility | Use |
|---|---|---|
| `--paper`        | `bg-paper`        | Page background, top-bar fill, overlay paper |
| `--paper-shade`  | `bg-paper-shade`  | Art-frame backing |
| `--paper-edge`   | n/a (shadow seed) | Rim shadow on `art-frame` |
| `--ink`          | `text-ink`        | Body text, primary headings |
| `--ink-soft`     | `text-ink-soft`   | Secondary text (taglines, blurbs) |
| `--ink-mute`     | `text-ink-mute`   | Captions, eyebrows, metadata |
| `--accent`       | `text-accent`     | Italic emphasis, hover, focus rings |
| `--rule`         | `border-rule`     | Hairline rules between sections |

`--rust`, `--teal`, `--magenta`, `--ochre`, `--plum` are available as alternates
but the production theme is rust. Do not introduce hex values inline; pick a
token or extend the table here.

## Type scale

Three families, exposed via `next/font` in `src/app/layout.tsx`:

| Family | Tailwind | CSS var | Use |
|---|---|---|---|
| Cormorant Garamond | `font-serif` | `--font-cormorant` | Headings, taglines, blurbs, body in spread/about |
| Archivo | `font-sans` | `--font-archivo` | Captions, eyebrows, nav, labels, body fallback |
| JetBrains Mono | `font-mono` | `--font-jetbrains-mono` | Pager numerals on `/projects/[slug]` |

No other fonts are allowed without updating this table.

## The `<em>` accent pattern

Every editorial title carries one emphasized word in italic, accent color. This
is a hard convention — when you add a heading, decide which word carries the
emphasis. Encoded in `PlateTitle` (structured) for plate titles and inline `<em>`
for headings, hero name, contact prompt, and section titles.

```tsx
// Structured (preferred — used for plate data)
<PlateTitle title={{ before: "Saltwater ", emphasis: "Hymn", after: "" }} />

// Inline
<h2 className="head-title">Selected <em>Works</em></h2>
```

In studio notes, inline emphasis is encoded as `{{like this}}` markers in JSON
and rendered by `<RichText>`.

## Layout primitives — the gallery rows

The gallery is a fixed editorial sequence of 7 plates across 6 row variants.
The order lives in `src/data/projects.json` via `rowGroup` and `layout` fields.
Don't normalize the rows to a uniform grid — the asymmetric rhythm is the
design.

| Layout | Component | Aspect | Notes |
|---|---|---|---|
| `bleed`      | `PlateBleed`     | 16:9   | Full-bleed wide. Margins extend past `--pad-x`. |
| `bleed-tall` | `PlateBleedTall` | 21:10  | Full-bleed tall with overlay caption. |
| `pair-wide` + `pair-narrow` | `PlatePair` | 4:3 + 3:4 | Asymmetric two-up. Narrow item is offset by 60px down. |
| `crops`      | `PlateCrops`     | 3:4 ×3 | Three detail crops with sticky side caption. Each crop has its own `--ox/--oy/--scale` mask transform. |
| `offset`     | `PlateOffset`    | 4:5    | Offset single with side caption + blurb. |
| `tail`       | `PlateTail`      | 4:5    | Final catalogued plate. Max 740px wide, right-anchored. |

Each row component renders a `<Link>` to `/projects/[slug]`, wraps the image
in `<Parallax>`, and uses `<Reveal>` for the brushy mask reveal.

## Motion

All scroll-driven motion respects `prefers-reduced-motion: reduce`. The
reduced-motion CSS at the bottom of `globals.css` collapses transitions and the
`Parallax` / `RevealRoot` JS short-circuit when the media query matches.

| Primitive | File | What it does |
|---|---|---|
| `<RevealRoot>` | `src/components/motion/RevealRoot.tsx` | Mounts one shared IntersectionObserver in `layout.tsx`. Promotes `[data-reveal]` to `is-in` on intersect. |
| `<Reveal>` | `src/components/motion/Reveal.tsx` | Server wrapper that adds `data-reveal` to its child. Optional `delayMs` for a stagger. |
| `<Parallax intensity={0.10}>` | `src/components/motion/Parallax.tsx` | Client wrapper, registers itself with one shared rAF-throttled scroll loop. `mode="crop"` preserves the crop mask's static transform. |
| `<TopBar>` | `src/components/layout/TopBar.tsx` | Hide on scroll-down, show on scroll-up. |

## Accessibility

- Skip-to-main link is rendered before `<TopBar>` in `layout.tsx`.
- Plate triggers are real `<Link>`s with accessible name = full plate title (use
  `plateTitleString(title)`).
- Focus ring: `outline: 2px solid var(--accent); outline-offset: 4px;`. Don't
  remove it.
- Color contrast: `--ink` on `--paper` is ~14:1; `--ink-mute` is ~5.6:1, AA-large
  only. Use `--ink-mute` only on tertiary captions, never on body text.
- All scroll-driven motion respects `prefers-reduced-motion: reduce`.

## Do / Don't

**Do**
- Use tokens (`bg-paper`, `text-accent`, `border-rule`, `font-serif`).
- Add new heading variants by extending `Heading` in `src/components/ui/Heading/`.
- Extend the gallery by adding a new `layout` value, a new component under
  `src/components/gallery/`, and a switch case in `Gallery.tsx`.
- Keep new editorial sections asymmetric.

**Don't**
- Introduce ad-hoc hex values, `zinc-*`, or other neutral palettes.
- Add a fourth font family.
- Reintroduce the runtime tweaks panel (paper/accent switcher) without a fresh
  spec — the theme is intentionally fixed.
- Bypass `prefers-reduced-motion`.
- Modify `globals.css` to inject new tokens without updating the table above.
```

- [ ] **Step 2: Append the design-system rule block to `AGENTS.md`**

Read the current contents:

```bash
cat /Users/fernandobarraza/Code/PersonalProjects/lety-portfolio/AGENTS.md
```

Then append (after the existing `END:nextjs-agent-rules` marker):

```md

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
```

- [ ] **Step 3: Verify**

```bash
grep -c "BEGIN:design-system-rules" AGENTS.md
grep -c "END:design-system-rules" AGENTS.md
ls docs/design-system.md
```

Expected: `1` for both grep lines, file path printed.

- [ ] **Step 4: Commit**

```bash
git add AGENTS.md docs/design-system.md
git commit -m "docs: add design system reference and AGENTS.md rule"
```

---

## Task 18: Final verification

**Files:** none modified

This task is the spec's "verification (what 'done' means)" section, executed end-to-end. No commit unless an issue is found and fixed.

- [ ] **Step 1: Type-check + lint + build all clean**

```bash
cd /Users/fernandobarraza/Code/PersonalProjects/lety-portfolio
npx tsc --noEmit
npm run lint
npm run build
```

Expected: all three pass with no errors. The build output should list 9 routes:
`/`, `/projects`, `/projects/cinder-and-bloom`, `/projects/the-last-coast`,
`/projects/quiet-country`, `/projects/hollow-light`, `/projects/saltwater-hymn`,
`/projects/embers-above`, `/projects/northern-static`.

- [ ] **Step 2: Run the dev server and check each route**

```bash
npm run dev
```

In a browser at `http://localhost:3000`:
- `/` — hero with name, plate, tagline; gallery in correct editorial order (Last Coast → Quiet Country/Hollow Light pair → Saltwater Hymn → Embers Above crops → Northern Static → Cinder & Bloom tail); about section with portrait + bio; contact with three links.
- Click a plate → navigates to `/projects/[slug]`. Spread page shows image left, studio notes right (or stacked on mobile), prev/next navigation at the bottom.
- `/projects` — section head reads "All plates"; same gallery as home, no hero.
- Top bar hides when scrolling down past 200px, reappears when scrolling up.
- Paper grain overlay visible at low opacity.

- [ ] **Step 3: Reduced-motion check**

In macOS System Settings → Accessibility → Display → "Reduce motion" ON, reload the home page:
- No parallax on hero or gallery images.
- No brushy mask reveal — images are visible immediately.
- Scroll cue arrow doesn't bob; commission dot doesn't pulse.
- Page is fully usable.

Turn the OS setting back off afterward.

- [ ] **Step 4: Keyboard-only check**

With OS reduced-motion off again:
- Tab from page top: skip link appears first → top bar mark → nav links → plate links in gallery → contact links.
- Each focused element shows a visible 2px rust outline with 4px offset.
- Pressing Enter on a plate navigates to its spread page.

- [ ] **Step 5: Mobile breakpoint check**

In browser devtools, narrow viewport to 880px or less:
- Top bar: mark + nav (two columns), commission meta hidden.
- Hero: name and art stack vertically.
- Gallery: pair becomes single-column, crops become single-column, contact items stack.

- [ ] **Step 6: Confirm AGENTS.md and docs are present**

```bash
grep -A1 "BEGIN:design-system-rules" AGENTS.md | head
ls -l docs/design-system.md
```

- [ ] **Step 7: If anything failed in steps 2–5, open a fresh task to fix it**

Add the fix as a follow-up commit on the same branch.

- [ ] **Step 8: Stop the dev server**

```bash
# In the terminal running npm run dev
# Ctrl+C
```

- [ ] **Step 9: Final summary commit (if no fixes were needed, skip this step)**

If all checks passed clean, no commit is needed — the previous commits already capture the work. The branch `fb/ft-redesign` is ready for review/merge.

---

## Self-review (post-write)

**Spec coverage:**
- ✓ Tokens via `@theme` block — Task 5
- ✓ Cormorant + Archivo + JetBrains Mono via `next/font` — Task 6
- ✓ `data-paper="cream" data-accent="rust"` on body — Task 6
- ✓ All 7 plates seeded with editorial-order metadata — Task 3
- ✓ Six gallery row components — Task 11
- ✓ Gallery composer driven by data — Task 12
- ✓ Home (`/`) — Task 13
- ✓ Plate index (`/projects`) — Task 14
- ✓ Plate spread (`/projects/[slug]`) with prev/next — Task 15
- ✓ Motion primitives + reduced-motion — Tasks 7, plus CSS in Task 5
- ✓ Skip link + a11y — Tasks 8, 11, 15
- ✓ AGENTS.md rule + `docs/design-system.md` — Task 17
- ✓ Final verification — Task 18

**Placeholder scan:** Searched for "TBD", "TODO", "fill in", "similar to", "as needed". None found in plan steps. Code blocks include full file contents for every changed file. Doc paths are exact and verified to exist.

**Type consistency:**
- `Plate` type defined Task 2; used unchanged in Tasks 3, 4, 9, 10, 11, 12, 13, 14, 15.
- `getPlates`/`getPlateBySlug`/`getPlateSlugs`/`getAdjacentPlates`/`getGalleryRows` defined Task 4; consumed in Tasks 13, 14, 15. Aliases `getProjects` etc. retained transitionally and removed in Task 16.
- `<RevealRoot>` defined Task 7, used Task 6 (layout). `<Reveal>` defined Task 7, used Tasks 10, 11, 15. `<Parallax>` defined Task 7 (with `mode` prop), `mode="crop"` used in Task 11's `PlateCrops`.
- `PlateTitle` component + `plateTitleString` defined Task 10, consumed in Tasks 11 and 15.
- Heading variants `"hero-name" | "section" | "plate" | "spread"` defined Task 9 — note: actual usage in sections renders the design's class names directly (`hero-name`, `head-title`, `work-title`, `spread-title`) rather than going through `<Heading variant=…>`. This is consistent with the design's HTML structure and avoids forcing every header through a wrapper. The `Heading` component remains available for new headings authored in this style.

**Scope:** Single feature on a single branch. No infra/test framework added. No "phase 2" deferred work.

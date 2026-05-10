# Editorial Art-Book Design System — Implementation Spec

_2026-05-09 · branch: `fb/ft-redesign`_

## Goal

Replace the placeholder portfolio scaffold with the editorial art-book design delivered via Claude Design (handoff bundle, ID `g35kjeQFz9d_CAQlkuVL4w`). The site becomes the public portfolio for **Leticia Villaverde Sicairos**, a background painter for animation, film, and games.

The visual target is a printed art-book on the web: cream paper, oxidized ink, generous asymmetric editorial grids, Cormorant Garamond italics doing the emotional work, Archivo for tracked-out captions. Painterly motion (parallax, brushstroke reveal, paper grain) layered over a static structure.

This spec captures the implementation plan agreed in brainstorming. The pixel-level visual decisions live in the source files of the bundle (`/tmp/design-extract/lety-s-porfotlio/project/`); this document does **not** restate them — it describes how to translate them into Next.js 16 + Tailwind v4 + React 19.

## Decisions agreed in brainstorming

| Question | Decision |
|---|---|
| Treat design content (name, bio, plates) | Adopt all of it — Leticia is the real subject; 7 plates ship as production content |
| Routing | Keep `/`, `/projects`, `/projects/[slug]` |
| Plate click in home gallery | Navigate to `/projects/[slug]` (no modal overlay) |
| Tweaks panel (paper/accent/motion switcher) | Skip — bake `cream` paper + `rust` accent as the production theme |
| CSS strategy | Approach A — design tokens via Tailwind v4 `@theme`, layout/section CSS ported into `@layer components` |

## What ships

### Routes

- **`/`** — single-page composition: TopBar, Hero (with featured plate), Section head, Gallery (7 plates in 6 mixed layouts), Section head, About, Contact, Colophon.
- **`/projects`** — full plate index. Reuses the same `Gallery` component, no hero. Section head reads "All plates".
- **`/projects/[slug]`** — single-plate spread page. Image + studio notes side-by-side (mirroring the design's overlay-spread layout), prev/next links to adjacent plates by editorial order. `generateStaticParams` from plate slugs.

### File structure

```
src/app/
  layout.tsx                          REWRITE  (next/font Cormorant + Archivo + JetBrains Mono;
                                                <html data-paper="cream" data-accent="rust">; mount RevealRoot)
  globals.css                         REWRITE  (tokens + @theme + ported components layer)
  page.tsx                            REWRITE  (home composition)
  projects/page.tsx                   REWRITE  (plate index)
  projects/[slug]/page.tsx            REWRITE  (plate spread)

src/components/
  layout/
    TopBar.tsx                        NEW client (scroll hide/show)
    PaperNoise.tsx                    NEW server (inline SVG turbulence)
    Colophon.tsx                      NEW server
    SkipLink.tsx                      NEW server (a11y skip-to-main)
  sections/
    Hero.tsx                          NEW server (uses Parallax for art)
    SectionHead.tsx                   NEW server (eyebrow + title + meta tri-grid)
    About.tsx                         NEW server
    Contact.tsx                       NEW server
  gallery/
    Gallery.tsx                       NEW server (composes rows from data via getGalleryRows)
    rows/
      PlateBleed.tsx                  NEW server
      PlatePair.tsx                   NEW server (renders the 2-up wide+narrow row)
      PlateBleedTall.tsx              NEW server
      PlateCrops.tsx                  NEW server
      PlateOffset.tsx                 NEW server
      PlateTail.tsx                   NEW server
  motion/
    RevealRoot.tsx                    NEW client (mounts shared IntersectionObserver)
    Reveal.tsx                        NEW client wrapper (adds data-reveal)
    Parallax.tsx                      NEW client wrapper (registers with shared scroll loop)
  ui/
    Heading/index.tsx                 REWRITE  (variants: hero-name | section | plate | spread)
    Text/index.tsx                    REWRITE  (variants: cap-num | work-meta | eyebrow | blurb | tagline | body | colophon)
    RichText.tsx                      NEW server ({{emphasis}}-marker resolver for notes paragraphs)

src/data/projects.json                REWRITE  (7 plates, extended schema, editorial order)
src/types/project.ts                  REWRITE  (Plate type)
src/lib/projects.ts                   REWRITE  (getPlates, getPlateBySlug, getAdjacentPlates, getGalleryRows)

public/images/projects/
  01-cinder-and-bloom.svg             NEW  (copied from bundle)
  02-the-last-coast.svg               NEW
  03-hollow-light.svg                 NEW
  04-saltwater-hymn.svg               NEW
  05-embers-above.svg                 NEW
  06-quiet-country.svg                NEW
  07-northern-static.svg              NEW
  aurora.svg, meridian.svg,
  habitat.svg, echo.svg               DELETE

docs/
  design-system.md                    NEW  (~250 lines: tokens, type scale, layout primitives, motion, do/don't)

AGENTS.md                             EDIT  (append BEGIN:design-system-rules / END block — see Section 5)
```

### Tokens & Tailwind theme

`globals.css` becomes:

1. `:root { --paper, --paper-shade, --paper-edge, --ink, --ink-soft, --ink-mute, --rule, --rust, --teal, --magenta, --ochre, --plum, --accent, --pad-x, --pad-y, --max }`
2. `@theme inline { … }` aliases the above into Tailwind utility namespaces (`--color-paper`, `--color-ink`, `--color-accent`, `--color-rule`, `--font-serif`, `--font-sans`, `--font-mono`).
3. `@layer components { … }` ports `styles.css` selectors verbatim except:
   - drop `[data-paper="bone|charcoal|sage"]` and `[data-accent="..."]` variant blocks
   - drop the entire `.overlay-*` block (no modal in this build)
   - add a `@media (prefers-reduced-motion: reduce)` block that disables `transition`/`transform` on `[data-reveal]`, `.work-art::after`, `.scroll-cue .cue-arrow`, `.meta-dot`, and short-circuits parallax in JS
4. Body still gets `data-paper="cream" data-accent="rust"` for clarity even with one fixed theme — keeps the door open for token swaps later without a rewrite.

### Data schema

```ts
type PlateLayout =
  | "bleed" | "pair-wide" | "pair-narrow" | "bleed-tall"
  | "crops" | "offset" | "tail";

type PlateTitle = { before?: string; emphasis: string; after?: string };

type Plate = {
  slug: string;            // url segment + lookup key
  id: string;              // "01" — matches SVG filename
  number: string;          // "I", "II" — display roman
  title: PlateTitle;
  meta: string;            // production credit line
  date: string;            // sortable "2024" / "2024-09"
  notes: string[];         // paragraphs; inline emphasis encoded as {{emphasis}}
  blurb?: string;          // side-caption text (offset layout only)
  thumbnail: string;
  layout: PlateLayout;
  rowGroup: number;        // gallery composition: groups paired plates
  parallax: number;        // 0.06 — 0.18, per design
  crops?: Array<{ ox: string; oy: string; scale: number; caption: string }>; // crops layout only
};
```

**Editorial gallery order** (`rowGroup` ASC):

| Group | Plate | Layout |
|---|---|---|
| 1 | II — *The Last Coast* | bleed |
| 2 | III — *Quiet Country* | pair-wide |
| 2 | IV — *Hollow Light* | pair-narrow |
| 3 | V — *Saltwater Hymn* | bleed-tall |
| 4 | VI — *Embers Above* | crops |
| 5 | VII — *Northern Static* | offset |
| 6 | I — *Cinder & Bloom* | tail |

The hero on `/` reads the *Cinder & Bloom* plate directly (Plate I) for its featured artwork — same record, used twice on the home page (hero + tail), once on `/projects/[slug]`.

**Inline emphasis convention:** notes paragraphs use `{{like this}}` markers. `<RichText>` (server) splits on the marker and wraps matched spans in `<em>` with accent styling. Avoids `dangerouslySetInnerHTML`. Plate titles use the structured `PlateTitle` shape for the same reason.

### Motion

Single shared listener per concern, all rAF-throttled, all reduced-motion-aware:

- **`<RevealRoot>`** — mounted once in `layout.tsx`. Owns one `IntersectionObserver` shared by every `<Reveal>` descendant. Threshold `0.12`, `rootMargin: '0px 0px -8% 0px'`, unobserves on intersect. Under reduced-motion: marks every `[data-reveal]` as `is-in` immediately on mount.
- **`<Parallax intensity={0.x}>`** — registers its inner image with a shared scroll handler. The handler runs at most once per frame, computes `dy = -offset * intensity * 80` per node, applies `transform: translate3d(0, dy, 0) scale(1.06)`. Crops layout uses a separate code path that preserves the static `--ox/--oy/--scale` mask transform and adds the dy on top. Under reduced-motion: handler is a no-op and the inner `transform` is left at its CSS default.
- **`<TopBar>`** — owns its own scroll listener (cheap; just compares `lastY`). Adds/removes `is-hidden` class with the design's threshold (`y > 200 && y > lastY + 4` to hide).
- **Brushy mask reveal** — pure CSS via `.work-art::after` keyed off `.is-in` (set by `<Reveal>`). Reduced-motion CSS collapses the transition to instant.
- **Paper grain** — static SVG, no JS.

### Accessibility

- Skip-to-main link before `<TopBar>`.
- Plate triggers become real `<Link>`s wrapping the figure (not the design's empty-name `<button class="work-trigger">`). Accessible name = full plate title (joined `before` + `emphasis` + `after`).
- `<em>` in headings remains decorative; screen readers get the joined string.
- Focus ring per design (`outline: 2px solid var(--accent); outline-offset: 4px`).
- Color contrast: `--ink` on `--paper` ~14:1; `--ink-mute` on `--paper` ~5.6:1 — AA-large only for `--ink-mute`. Documented in `docs/design-system.md`; we keep `--ink-mute` only on tertiary captions and metadata, never on body text.
- All scroll-driven motion respects `prefers-reduced-motion: reduce`.

### Components — Heading / Text replacement

Old generic `xs|sm|md|lg|xl|2xl` size variants are replaced by design-semantic variants:

```ts
<Heading variant="hero-name">…</Heading>     // 64–200px Cormorant, italic accent in line 1 & 3
<Heading variant="section">…</Heading>       // 56–144px head-title
<Heading variant="plate">…</Heading>         // 28–52px work-title (default for gallery cards)
<Heading variant="spread">…</Heading>        // 40–72px overlay-title sized (used by /projects/[slug])

<Text variant="eyebrow">…</Text>             // 11px archivo tracked uppercase
<Text variant="cap-num">…</Text>             // 11px archivo tracked uppercase, ink-mute
<Text variant="work-meta">…</Text>           // 14px sans, ink-mute
<Text variant="tagline">…</Text>             // 22–32px cormorant italic
<Text variant="blurb">…</Text>               // 20px cormorant italic, side captions
<Text variant="body">…</Text>                // 20–26px cormorant body (about / spread notes)
<Text variant="colophon">…</Text>            // 11px archivo tracked uppercase, footer
```

The `as` prop and `Omit<ComponentPropsWithoutRef<…>>` pattern from the existing components is preserved.

### The rule (governance)

**`AGENTS.md`** gets a new fenced section appended after the existing nextjs-agent-rules block:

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

**`docs/design-system.md`** (new, ~250 lines) — full reference: token table, type scale, layout primitives (one section per gallery row variant with usage + rules), motion guidelines, accessibility notes, do/don't examples. This is the file the AGENTS rule sends agents to.

## Out of scope

- The runtime tweaks panel (`tweaks.jsx`, `tweaks-panel.jsx`) and its alternate paper/accent themes.
- The art-book modal overlay (`#overlay`, prev/next within modal). The spread layout it described is reused as the `/projects/[slug]` page instead.
- Replacing the SVG plates with real artwork — they ship as production content; later swaps are file-only at the same path.
- New routes beyond the three already in the project.
- Dark mode, theme toggling, internationalization.

## Verification (what "done" means)

- `npm run build` succeeds.
- `npm run lint` clean.
- All three routes render: `/`, `/projects`, `/projects/[slug]` (each of 7 slugs).
- Visual diff against the design's `index.html` for the home page is pixel-tight at 1440×900 and reflows correctly at 880px breakpoint.
- Keyboard nav: tab cycles through TopBar nav, plate links, contact links; focus ring visible.
- Reduced-motion check: with the OS toggle on, no parallax, no brushy mask animation, content visible from first paint.
- AGENTS.md contains the design-system-rules block; `docs/design-system.md` exists and is referenced from it.

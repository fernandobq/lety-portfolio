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

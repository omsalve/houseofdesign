# Design System

Base: the questionnaire app's tokens (`../hodquestionnaire/src/app/globals.css`, DESIGN.md) — the founders have already seen and approved that look. Extended for a marketing site using Atelier Noua's patterns. Everything here is **swappable** once the real identity arrives; change tokens, not components.

## Colour

### From the questionnaire (CONFIRMED source)

| Token | Hex | Use |
| --- | --- | --- |
| `paper` | `#ffffff` | Page background |
| `paper-2` | `#f8f6f4` | Alt sections, hover rows |
| `ink` | `#24201e` | Text, **dark full-bleed sections** (replaces Noua's `#101010`) |
| `ink-2` | `#5b5450` | Secondary text |
| `ink-3` | `#6f6762` | Tertiary text, captions |
| `rule` | `#e4dfda` | Hairlines |
| `dot` | `#c9c1ba` | Dotted rules, disabled, ghost text on dark |
| `clay` | `#8f553f` | **The one accent** (replaces Noua's `#E15B3A`): eyebrows, labels, links, focus ring |
| `clay-deep` | `#6f3f2d` | Accent hover / pressed |
| `clay-wash` | `#f6eeea` | Selection, soft tint panels |
| `danger` | `#a33a2a` | Form errors |

### Additions for the website (ASSUMED, derived from the above)

| Token | Hex | Why |
| --- | --- | --- |
| `stone` | `#efe8e1` | Image placeholder wells and a warmer alt-section (clay on it 4.89:1) |
| `clay-light` | `#d4a189` | Accent on `ink` sections — `clay` on `ink` is only 2.72:1, this is 7.12:1. Also the "highlight word" role (Noua's tan `#BC9B73`) |

### Their current brand colours (CONFIRMED from houseofdesignstudios.com, not adopted yet)

| Token (candidate) | Hex | Note |
| --- | --- | --- |
| `gold` | `#AE8B31` | Current headings / brand gold. 3.0:1 on white → large text and graphics only. Candidate **secondary accent** (e.g. the logo ring, thin rules) if the client keeps the identity (q11) |
| — | `#C5A47E` | Current body gold; too faint for text (fails contrast). Don't use for text |
| — | `#FFFFF0` | Current ivory bg; ours is `paper #ffffff` / `paper-2 #f8f6f4` |

Clay `#8f553f` stays primary: it matches the terracotta/rust that recurs in their projects. Decide clay vs. clay + gold once q11 is answered.

### Contrast (computed)

| Pair | Ratio |
| --- | --- |
| ink / paper | 16.15 |
| ink-2 / paper | 7.42 |
| ink-3 / paper-2 | 5.14 |
| clay / paper | 5.93 |
| clay / paper-2 | 5.50 |
| paper / clay (button text) | 5.93 |
| clay-light / ink | 7.12 |
| rule / ink | 12.20 |
| clay / ink | **2.72 — never for text** |

### Ratio of use

~80% paper/paper-2, ~15% ink (1–2 dark sections per page + footer), ≤5% clay. Clay only on small things: eyebrows, numbers, a drawn rule, a highlighted word, hover states.

## Typography

From the questionnaire (CONFIRMED source): **Source Serif 4** (display/headings) + **Lato** (body/UI).

Noua uses a geometric sans (Jost) for display; we keep the serif — it's warmer, reads "luxury", and the founders already know it. Revisit when the identity arrives.

| Role | Font | Size (clamp) | Weight | Leading | Tracking | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| Display XL (hero) | Source Serif 4 | `clamp(3.5rem, 10vw, 9rem)` | 400 | 0.95 | -0.02em | lowercase allowed; ≤ 6 words |
| Display L (section) | Source Serif 4 | `clamp(2.5rem, 6vw, 6rem)` | 400 | 1.0 | -0.015em | |
| H2 | Source Serif 4 | `clamp(2rem, 4vw, 3.5rem)` | 400 | 1.1 | -0.01em | |
| H3 | Source Serif 4 | `clamp(1.5rem, 2.4vw, 2rem)` | 500 | 1.2 | 0 | |
| Pull quote | Source Serif 4 *italic* | `clamp(1.5rem, 3vw, 2.5rem)` | 400 | 1.3 | 0 | |
| Body L | Lato | `1.125rem` | 400 | 1.7 | 0 | intros |
| Body | Lato | `1rem` | 400 | 1.75 | 0 | Noua uses 1.8 |
| Eyebrow / label | Lato | `0.75rem` | 700 | 1.4 | 0.14em | UPPERCASE, clay |
| Wordmark | Lato | `0.6875rem`–`0.875rem` | 700 | 1 | 0.32em | "HOUSE OF DESIGN", as in the questionnaire |
| Numbers / counters | Source Serif 4 | Display L | 400 | 1 | -0.02em | tabular-nums |
| Ghost watermark | Source Serif 4 | `clamp(6rem, 18vw, 16rem)` | 400 | 0.8 | -0.03em | transparent fill, 1px stroke `ink/7%` (Noua: `#00000011`) |

Loading (`next/font/google`): load Source Serif 4 as a **variable font with `axes: ['opsz']`** (optical sizing makes the 9rem display cut sharper; confirm the axis name in the Google Fonts list), styles normal + italic; Lato 400/700. Hierarchy from **size, not weight** — same rule as both the questionnaire and Noua.

## Space & layout

- Grid: 12 columns, `max-width: 1440px`, gutters `clamp(1rem, 2vw, 2rem)`, page padding `clamp(1.25rem, 4vw, 4rem)`.
- Section rhythm: `padding-block: clamp(5rem, 12vw, 10rem)`. Generous — the reference breathes.
- Text measure: 60–68ch body; hero copy is allowed to run wide.
- Image ratios: hero 16:9 (desktop) / 4:5 (mobile); project cards 4:5; product cards 1:1 or 4:5; founder portraits 3:4; editorial pairs 4:5 + 4:5 or 3:2 + 4:5 asymmetric.

## Shape

- Corners: **square** (2px max) for buttons, inputs and images — questionnaire rule; deliberately unlike Noua's pills. Only round thing: the cursor dot and the play button.
- **Arch motif (from their own work):** arched niches, doors and mirrors recur across their projects and their studio. Use an arch mask (`border-radius: 999px 999px 0 0` or an SVG clip-path) on **founder portraits, the Studio hero and 1–2 feature images per page**. Motion: images reveal by the arch "rising" (clip-path from the bottom). Keep it rare so it stays a signature.
- **Monogram:** their logo is an "H" inside a circular lattice ring. Until we get vector files, use the text wordmark plus a simple "H in a ring" SVG placeholder (replacing the questionnaire's square-H favicon).
- Lines: 1px `rule` hairlines; a clay rule that "draws" (scaleX 0→1) under section titles.

## Motion

One grammar, from the questionnaire: things **focus in** — `blur(8px) → 0`, rise `0.45em`, `opacity 0 → 1`, ~1000ms, `cubic-bezier(0.16, 1, 0.3, 1)` (expo out). Layered with Noua's scroll behaviours:

| Pattern | Spec | Where |
| --- | --- | --- |
| Preloader | Wordmark tracks in from `letter-spacing 0.9em → 0.32em` (questionnaire `track-in`), then a clay panel wipes up (`clip-path`). Once per session, < 1.8s, skippable | First visit |
| Smooth scroll | Lenis, `lerp ≈ 0.1` | Global, off on touch + reduced motion |
| Split-text reveal | Words (not chars) focus in, 26ms stagger (questionnaire `reveal-word`) | Display headings on enter |
| Image reveal | `clip-path: inset(100% 0 0 0) → inset(0)` + inner image scale 1.15 → 1 | Every large image |
| Parallax | Inner image `yPercent -10 → 10` scrubbed | Hero, editorial images |
| Counters | Count up once on enter, serif tabular numbers | Stats band |
| Drag strip | Horizontal project/product strip, drag + wheel, custom cursor label "drag" | Selected work, collection |
| Custom cursor | 8px ink dot; grows to 80px clay-wash disc with label ("view", "drag") over media | Pointer: fine only |
| Ghost watermark | Outline word drifts on scroll (x ±5%) | Behind founders / manifesto |
| Page transition | Clay panel wipe (questionnaire chapter-card) | Route changes, keep < 600ms |

`prefers-reduced-motion`: no smooth scroll, no parallax, no cursor, reveals become a 1ms fade, preloader skipped.

## Components (inventory)

`Wordmark` · `Header` (transparent over hero → paper on scroll, hides on scroll down) · `MenuOverlay` (full-screen, big serif links) · `Eyebrow` · `DisplayHeading` (split reveal) · `RevealImage` · `Placeholder` (see assets doc) · `Button` (primary ink→clay-deep, outline, text-link with drawn underline) · `StatCounter` · `FounderCard` (portrait + hover swap + one-word strength + bio drawer) · `ProjectCard` · `ProductCard` · `DragStrip` · `SpecSheet` (project details table) · `PullQuote` · `Testimonial` · `LogoWall` · `CTASection` · `Footer` · `Cursor` · `Preloader` · `ContactForm`.

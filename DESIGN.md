---
name: House of Design
description: Affordable luxury, designed by two best friends. A lit-niche world of warm rooms seen through arches.
colors:
  paper: "#ffffff"
  paper-2: "#f8f6f4"
  stone: "#efe8e1"
  ink: "#24201e"
  ink-deep: "#1b1816"
  ink-2: "#5b5450"
  ink-3: "#6f6762"
  rule: "#e4dfda"
  dot: "#c9c1ba"
  clay: "#8f553f"
  clay-deep: "#6f3f2d"
  clay-wash: "#f6eeea"
  clay-light: "#d4a189"
  tone-paper-bg: "#fbf9f7"
  tone-stone-fg-2: "#554e4a"
  tone-stone-fg-3: "#675f5a"
  tone-stone-accent: "#8a503b"
  tone-stone-line: "#d8cdc3"
  tone-ink-fg: "#f7f2ee"
  tone-ink-fg-2: "#cfc6bf"
  tone-ink-fg-3: "#9c928b"
  tone-ink-line: "#423b37"
  tone-clay-fg: "#fdf7f3"
  tone-clay-fg-2: "#f6e8e0"
  tone-clay-fg-3: "#f2e0d6"
  tone-clay-accent: "#f6dac9"
  tone-clay-line: "#a8735f"
  tone-deep-fg-2: "#c7beb7"
  tone-deep-fg-3: "#968c85"
  tone-deep-line: "#35302d"
typography:
  display-xl:
    fontFamily: "Source Serif 4, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(3.25rem, 8.4vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  display-l:
    fontFamily: "Source Serif 4, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(2.4rem, 5.6vw, 5rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.025em"
  heading-2:
    fontFamily: "Source Serif 4, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(2rem, 3.6vw, 3.25rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.018em"
  body:
    fontFamily: "Lato, Segoe UI, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
  lead:
    fontFamily: "Lato, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.05rem, 1.25vw, 1.2rem)"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Lato, Segoe UI, system-ui, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.16em"
  meta:
    fontFamily: "Lato, Segoe UI, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.6
  cursor-label:
    fontFamily: "Lato, Segoe UI, system-ui, sans-serif"
    fontSize: "0.64rem"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "0.16em"
  row:
    fontFamily: "Source Serif 4, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(1.5rem, 2.7vw, 2.35rem)"
    fontWeight: 400
    lineHeight: 1.2
rounded:
  none: "0px"
  button: "2px"
  arch: "999px"
spacing:
  gutter: "clamp(1.25rem, 4vw, 4rem)"
  wrap: "1440px"
  section: "clamp(6rem, 13vw, 11rem)"
components:
  button-solid:
    textColor: "{colors.tone-paper-bg}"
    rounded: "{rounded.button}"
    padding: "0 1.6rem"
    height: "3.25rem"
  button-accent:
    backgroundColor: "{colors.clay}"
    rounded: "{rounded.button}"
    padding: "0 1.6rem"
    height: "3.25rem"
  header-solid:
    height: "4.75rem"
---

# Design System: House of Design

## Overview

The world is a lit niche: a warm room seen through an arch, the way the studio's own projects frame pooja alcoves and backlit wall recesses. The page has no bands with hard edges. It has one colour, the **page tone**, that blends from section to section like light on a dimmer: ink evening (hero), paper morning (the founders), clay (the motto), ink (the work), stone (services), paper (process and notes), ink (the invitation), deep ink (footer). Photography does the persuading. Type is a single old-style serif at one weight, set large and quiet.

Every section owns one scene at the hero's scale, so the cinema doesn't stop after the first viewport (see Components → Scenes).

Tokens live in `app/globals.css` (`@theme`). The extended reasoning, contrast table and component inventory are in `docs/design-system.md`.

## Colors

### Primary
- **Clay `#8f553f`**: the studio's accent from the questionnaire. Used for numbers, rules, the manifesto band, one solid button. 5.93:1 on white; never as text on ink (2.72:1).

### Secondary
- **Clay-light `#d4a189`**: the accent on dark grounds (labels, monogram, cursor, button hover). 7.12:1 on ink.

### Neutral
- **Ink `#24201e` / ink-deep `#1b1816`**: evening grounds, body text on light. Ink-deep is the footer and preloader.
- **Paper `#ffffff` / paper-2 `#f8f6f4` / stone `#efe8e1`**: daylight grounds. Stone is the warmest and used for Services.
- **Ink-2 / ink-3**: secondary text on light. **Rule / dot**: hairlines.

### Page tone (`app/globals.css`, `PageMotion.tsx`)
Sections declare `data-tone`; when a section's top reaches 55% of the viewport, `html[data-tone]` changes and six registered properties (`--tone-bg`, `--tone-fg`, `--tone-fg-2`, `--tone-fg-3`, `--tone-accent`, `--tone-line`) transition over 1.3s. Components use the Tailwind colours `tone`, `fg`, `fg-2`, `fg-3`, `accent`, `line`, never fixed colours, except text set on photographs (paper).

| Tone | bg | fg | fg-3 (≥4.5:1) | accent |
| --- | --- | --- | --- | --- |
| ink | #24201e | #f7f2ee | #9c928b | #d4a189 |
| paper | #fbf9f7 | #24201e | #6f6762 | #8f553f |
| stone | #efe8e1 | #24201e | #675f5a | #8a503b |
| clay | #8f553f | #fdf7f3 | #f2e0d6 | #f6dac9 |
| deep | #1b1816 | #f7f2ee | #968c85 | #d4a189 |

### Named Rules
- **One accent per tone.** `accent` is clay on light tones and clay-light on dark ones; never hard-code either.
- **No hard colour edges between sections.** If two neighbours differ, the tone blends; image edges may dissolve into the tone (the hero's lower edge does).

## Typography

Source Serif 4 (optical sizes on, regular and italic) for everything you look at; Lato 400/700 for everything you read.

### Hierarchy
- `display-xl` (hero, service panels): up to 6rem, -0.03em.
- `display-l` (hero closing line, invitation, section titles): up to 5rem.
- `heading-2` (section titles, project names): up to 3.25rem.
- `lead` and body: Lato, 1.7 line height, max ~60ch.
- `label`: Lato 700 caps, 0.16em tracking, for nav, buttons, metadata. Never placed above a heading.

### Named Rules
- **Hierarchy by size, not weight.** The serif stays at 400 everywhere.
- **No ghost words.** Outlined watermark words were tried and removed: they drifted, got cut at section edges and added noise.
- **Masked type never clips.** Every masked rise goes through `splitMasked()` (`lib/gsap.ts`); its masks are padded (`.split-*-mask`, `.mask`) so descenders and ascenders survive tight display leading. Start hidden pieces at `yPercent: HIDDEN` (130).
- **Wordmark.** The footer sets "House of Design" across the full width (15.2vw), letter by letter.

## Layout

- `.wrap`: max 1440px, gutter `clamp(1.25rem, 4vw, 4rem)`.
- Sections run tall (`py-[var(--section)]`, clamp 6–11rem) with asymmetric two-column splits; the second column is often offset down (`md:mt-40`).
- **Two pins only:** the hero (arch opens, `+=100%`) and the Work track (sideways). Every other scene plays while its section scrolls past: the image gesture is scrubbed to the section's entry (`top 70–85%` → `top 0–8%`), the words arrive once on their own clock when the text itself is in view. Back-to-back pins made the page feel stuck and chaotic.
- Desktop layouts switch at 900px. Phones get the same scenes, recomposed vertically (names above and below the arch, moodboard as a strip, panels full-bleed).

## Elevation & Depth

No shadows. Depth comes from photography, the veil gradient over the hero image, parallax on images (`data-parallax`, ±6%) and the moodboard's depth parallax.

## Shapes

- **Square corners** everywhere (buttons 2px).
- **The arch** (`.arch`, radius 999px 999px 0 0) is the only curve. It frames the hero window, the founders' portrait and the studio photo. Don't use it on more than one element per viewport.

## Components

### Buttons
`.btn` with `.btn-solid` (tone fg on tone bg), `.btn-accent` (tone accent), `.btn-line` (hairline in currentColor). All three read on any tone. Min height 3.25rem, 2px radius, Lato label type, SVG arrow that nudges 4px on hover.

### Header
Fixed, in the tone's fg. Transparent over the hero; from `#studio` on it becomes a blurred bar of the current tone at 85%, so it blends with whatever section is under it. Hides while scrolling down, returns on scroll up.

### Scenes
| Section | Scene |
| --- | --- |
| Hero | Arch window opens to full-bleed; the promise line gives way to "Two best friends." |
| Friends | As the section rises, a slit of light opens between the two names into the arch portrait; handles and the title follow once. |
| Manifesto | The sentence lights word by word as you read it; six photos sit around it at different depths (parallax) and wipe in once; facts count up once. Phones: a sideways strip under the text. |
| Work | Pinned horizontal track (`scrub: 0.6`); lead photos wipe in from the right, details from below, names rise letter by letter. |
| Services | Two full-height rooms in flow. Homes opens from a framed picture to full-bleed, Workplaces from a narrow column; titles and copy arrive once each room is open. |
| Process | An open list: each row draws its rule, rolls up its numeral, then its words and photo, once. |
| Notes | Rows draw their hairline and rise; on a mouse, a photo follows the pointer behind the text. |
| Invitation | The studio photo arrives full-screen and closes into an arch as the section rises (the hero reversed); the invitation follows. |
| Footer | Rises from under the page; the wordmark sets letter by letter. |

### Preloader
Monogram ring draws, "H" focuses in, wordmark tracks in, then the panel wipes up and calls `finishIntro()`, which starts Lenis and every entrance.

### Motion grammar (`components/motion/PageMotion.tsx`)
Between scenes, data attributes: `data-split` (masked line rise), `data-reveal` (focus-in: blur 8px→0, rise), `data-clip` (clip wipe + image settle), `data-parallax`. Scene gestures are scrubbed directly (`scrub: true`; Lenis `lerp: 0.1` already smooths, so no double lag) and built inside `gsap.matchMedia` with an `all` condition. Ease is `expo.out`, 1.1s default. Reduced motion turns all of it off and shows final states; the tone still changes, instantly.

### Cursor
A 104px clay-light disc follows on fine pointers only and shows the project name over Work frames. The native cursor stays visible.

## Do's and Don'ts

- **Do** let one photograph own each viewport.
- **Do** pass elements, not selector strings, to GSAP inside `useGSAP({ scope })` when the target is outside the component.
- **Do** give every new section a `data-tone` and a scene, but don't pin it: the hero and Work are the only pins.
- **Do** pin `y: 0` alongside `yPercent` on elements a scene reuses, so a remount can't leave a pixel offset behind.
- **Don't** put eyebrow labels above headings, number sections 01/02, or build stat tiles; facts go in a sentence.
- **Don't** use unicode arrows or emoji as icons; use `components/Icons.tsx`.
- **Don't** add a second accent colour or a rounded card.

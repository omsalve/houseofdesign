# memory.md — House of Design website

Running knowledge base. Update after every task. Details live in [docs/](docs/README.md); the built visual system is in [DESIGN.md](DESIGN.md), product context in [PRODUCT.md](PRODUCT.md).

## Project

- Client: **House of Design Studio** (Instagram `@houseofdesignstudio`, old site houseofdesignstudios.com). Interior design, residential + commercial. Studio in Thane, Mumbai; works in Mumbai, Pune, Akola. 5 years, 35+ projects. No product range visible yet (Collection is phase 2, behind a flag).
- Founders: **Dhanshree** (`@dhanshree_bhansali`) and **Mahek** (`@ohmyhek`), two women, best friends. The friendship is the site's main story.
- Positioning: **"affordable luxury"**.
- Reference site they like: **ateliernoua.com** (4-founder architecture/design firm, Pune).
- Sibling repo `../hodquestionnaire`: discovery questionnaire app (34 questions). Source of our colours + type. Answers live in a private Vercel Blob, not in the repo.

## Decisions

| Date | Decision |
| --- | --- |
| 2026-12-17 | Colours + type taken from the questionnaire (clay `#8f553f` accent, ink `#24201e`, Source Serif 4 + Lato). Added `stone #efe8e1`, `clay-light #d4a189` (accent on dark). |
| 2026-12-17 | Keep serif display (not Noua's Jost). Square corners (not Noua's pills). |
| 2026-12-17 | Motion: GSAP (ScrollTrigger, SplitText) + Lenis; questionnaire "focus-in" grammar as signature. |
| 2026-12-17 | Content in typed `content/site.ts`; brand name only there. |
| 2026-12-17 | Landing page built: signature is the hero **arch window** that opens to full-bleed on scroll (pinned, scrubbed). Arch is the only curve in the system. |
| 2026-12-17 | Photos are **hotlinked** from their old site (`MEDIA_BASE` in `content/site.ts`, `unoptimized` next/image) until copied into `public/images/hod/`. The scripted download was refused by the permission classifier (site blocks non-browser user agents). |
| 2026-12-17 | No eyebrow labels above headings, no 01/02 section numbers, facts in a sentence not stat tiles (impeccable floor). |
| 2026-12-17 | User feedback: rest of page didn't match the hero; colour changes between sections were harsh; manifesto too empty. → **Page tone** system (one blending colour, `data-tone` per section) and **one scene per section** (table in DESIGN.md → Scenes). Manifesto now assembles a moodboard of six project photos. |
| 2026-12-17 | User feedback: page felt chaotic and some text was cut off. → **Pins cut to two** (hero, Work); other scenes play while scrolling past. Ghost words removed. Masks padded via `splitMasked`/`HIDDEN`. Lenis lerp 0.1, scrubs direct. |

## Copy to confirm with the client (authored, not from them)

- Friends: "5 years on we still work on every project as a pair" and "You get both of us, the whole way through." (a service promise; the "handed down to a junior" line was dropped).
- Manifesto sentence; hero lines "luxury, made livable." / "Two best friends. One house of design."
- Project one-liners and leads (Komorebi, Atelier Noir, House 3, Workplaces): written from the photos.
- "Our studio in Thane." caption on the Office photo (the HOD logo is on the wall; location assumed).
- Process: their 8 steps condensed to 5. Notes: 6 topics paraphrased from their reels. Photos for each step and note are paired by mood, not taken at that stage.
- Monogram: redrawn SVG approximation of their H-in-lattice-ring logo, not the original file.

## Atelier Noua key facts

White + `#101010` + accent `#E15B3A` + tan `#BC9B73`; Jost (display, 9rem hero) + DM Sans (body 16/1.8); WordPress/Elementor "Gactur" theme; GSAP ScrollSmoother/SplitText/ScrollTrigger, parallax, custom cursor, preloader, drag strip, counters, ghost outline watermark text.

## Gotchas

- Next 16.5: read `node_modules/next/dist/docs/` first. `cacheComponents` + `partialPrefetching` on; `generateStaticParams` must return ≥ 1; `PageProps<'/route'>`; middleware = `proxy.ts`; routes stay mounted in `<Activity hidden>` → clean up GSAP/Lenis in effects.
- Tailwind v4 runs through the `@tailwindcss/turbopack` loader, not PostCSS.
- `clay` on `ink` fails contrast (2.72) — use `clay-light` on dark.
- **GSAP scope:** inside `useGSAP({ scope })`, selector strings resolve inside that component. Targets outside it (`#studio`) must be passed as elements. Callbacks from tweens created elsewhere (the preloader's `onStart` → `finishIntro`) run in *that* context, so use element refs there too.
- **`gsap.matchMedia({ a, b }, fn)`** only calls `fn` when at least one condition matches; include `all: "all"` when the timeline must run everywhere.
- `className.includes("is-solid")` is true from the Tailwind variant names; test with `classList.contains`.
- **Tone:** never hard-code section colours; use `bg-tone`, `text-fg`, `text-fg-2/3`, `text-accent`, `bg-line`. Text on photographs stays `text-paper`. Query sections with `body [data-tone]` (html carries `data-tone` too).
- **yPercent on reused elements:** after a dev remount GSAP can read an old `translate(…%)` back as pixels (`y`). Clear transforms at scene start and pass `y: 0` with every `yPercent` tween (Process numerals showed this).
- **Stacked layers:** give each layer `isolate`, or a child's `z-10` leaks above the next layer.
- **SplitText masks clip descenders** at display leading (0.95–1.1): "luxury", "g". Always split with `splitMasked(el, kind)` from `lib/gsap.ts` (padded `.split-*-mask`) and start at `yPercent: HIDDEN`. For a hand-made mask use the `.mask` class.
- **`overflow-hidden` + big type:** the footer wordmark's "g" hung below the footer box; give the last line real bottom padding (3.5vw), not leading tricks.
- **Trigger text reveals on the text,** not the section: a section-based `start` fired while the words were still below the fold.
- Lenis is stopped until the preloader calls `finishIntro()`; dev tools: `window.__lenis.scrollTo(y, { immediate: true })`.

## Pending / blocked

- Copy their photos into `public/images/hod/` and set `MEDIA_BASE = "/images/hod"` (needs approval for the download, or the user saves them).
- Founders' questionnaire answers not yet read (may change copy above).
- Next pages: project detail (`/work/[slug]`), Notes, Studio. See `docs/site-plan.md`.

## FAQ

- *Where are the tokens?* `app/globals.css` `@theme`; documented in `DESIGN.md`.
- *Where is the page plan?* `docs/site-plan.md`.
- *How do animations get wired?* Each section's scene lives in its own component (built in `gsap.matchMedia` with an `all` condition). Only the hero and Work pin; the rest scrub to their section's entry and reveal text once. Small reveals between scenes use data attributes read by `components/motion/PageMotion.tsx` (`data-split`, `data-reveal`, `data-clip`, `data-parallax`).
- *How does the colour blending work?* `data-tone` on each section → PageMotion sets `html[data-tone]` when the section's top reaches 55% → registered `--tone-*` properties in `globals.css` transition for 1.3s.
- *Run it:* `npx next dev --port 3100`.

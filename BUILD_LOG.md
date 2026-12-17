# Build Log

## 2026-12-17 — Discovery & planning docs

**Task:** Analyse ateliernoua.com and the HOD Instagram, extract the questionnaire's colours/type, write planning docs for the website build.

**Done**
- Analysed ateliernoua.com: 7 pages (content) + homepage HTML and 8 Elementor CSS files (tokens, fonts, scripts). Not read: /nirmaan, /awards, /careers.
- Extracted tokens, fonts and motion grammar from `../hodquestionnaire` (globals.css, layout.tsx, DESIGN.md, PRODUCT.md, questions.ts, founders.ts).
- Computed contrast for the palette; added `stone` and `clay-light`.
- Read Next 16 docs on cacheComponents, partialPrefetching, generateStaticParams, PageProps, fonts, Tailwind loader.
- Wrote `docs/` (README, brand-brief, reference-atelier-noua, design-system, site-plan, assets-and-placeholders, build-plan), `memory.md`, `CLAUDE.md`.

**Not done / blocked**
- Instagram `@houseofdesignstudio`: automated fetch blocked by the session's permission mode; web search returned no public info. Brand-brief Instagram section is a checklist, not findings.

**No code changed.** Next step: Phase 0 in `docs/build-plan.md`.

## 2026-12-17 — Instagram + current site analysis

**Done**
- Read `@houseofdesignstudio` through the user's logged-in browser (Claude in Chrome): profile, 138 of 280 posts, highlights, founders' handles.
- Read houseofdesignstudios.com in the browser: projects, process, contact, logo, colours, image folders.
- Wrote `docs/instagram-and-current-site.md`; updated brand-brief, design-system, site-plan, assets docs.

## 2026-12-17 — Landing page (phase 1)

**Done**
- Installed gsap 3.15, @gsap/react, lenis. Lenis synced to the GSAP ticker, held until the preloader finishes.
- Built `/`: preloader (monogram draw), header, hero arch window that opens on scroll, Friends, Manifesto (clay band, scrubbed words, counters), Work (pinned horizontal track ≥900px), Services, Process, Notes, Invitation, footer. Cursor follower with project names.
- Content in `content/site.ts`; photos hotlinked from the old site.
- Wrote `PRODUCT.md`, `DESIGN.md`; review captures in `.impeccable/review/` (gitignored).
- Fixed after browser review: hero meta row invisible (selector scoped to the preloader), header never turning solid (scoped `#hero`/`#studio` selector), hero scroll scene not running on phones (`matchMedia` needs a matching condition), CTA wrapping on mobile, eyebrow label above project names.

**Checks:** eslint, tsc, `next build` pass (all routes static). Impeccable detector: no findings. Desktop 1280×718 and mobile 390 reviewed section by section.

**Not done**
- Copying photos into `public/images/hod/` (download refused by the permission classifier).
- Client sign-off on authored copy (list in `memory.md`).

## 2026-12-17 — Cinematic scenes across the page + blended tones

**Feedback:** the hero was great but the rest didn't match it; section colour changes felt harsh and repetitive; the "affordable luxury" section was empty and text-only.

**Done**
- Page tone system: sections declare `data-tone`; `html[data-tone]` drives six registered `--tone-*` colour properties that transition 1.3s, so the whole page (text, lines, header, buttons) blends from one tone to the next. Hero's lower edge dissolves into the tone.
- New scenes: Friends (names meet, a door of light opens into their portrait), Manifesto (moodboard of six photos assembles around the sentence; counters scrub), Work (wipe reveals, outlined names drifting behind), Services (framed picture opens to full-bleed, second panel wipes over), Process (pinned step-through with rolling numerals and photos), Notes (line-draw rows, pointer-following photo), Invitation (photo closes into an arch, the hero reversed), Footer (rises from under the page, full-width wordmark).
- Phones get the same scenes recomposed; reduced motion falls back to static layouts.
- Header bar now takes the current tone. Buttons are tone-aware (`btn-solid`, `btn-accent`).
- DESIGN.md updated (tone table, scenes); dead `media-dark`/`dark` prop removed.

**Fixed during review:** Services title leaking through the next panel (`isolate`), Process numerals stuck with a pixel offset (cleared transforms, `y: 0`), Process layer pushed down 56px (margin collapse), Notes preview hiding the hovered text (moved behind the list), footer monogram clipped on phones, manifesto watermark reading as stray "1"s on phones.

**Checks:** eslint, tsc, `next build` pass. Impeccable detector: 0 findings. Desktop 1280×718 and phone 390 checked scene by scene; no console errors.

## 2026-12-17 — Calmer scroll, no clipped type

**Feedback:** lovely but a little chaotic; the sticky sections made scrolling feel bad; some text was cut off inside its own box.

**Done**
- Pins cut from seven to two: the hero (now `+=100%`, `scrub: 0.6`) and the Work track (`scrub: 0.6`). Friends, Manifesto, Services, Process and Invitation now play while their section scrolls past: the image gesture is scrubbed to the section's entry, the words arrive once when the text is in view.
- Manifesto: no pin; the read-along sentence lights as you read, the six photos hold their places with depth parallax and wipe in once (section 125svh). Phones keep the sideways strip.
- Services: two full-height rooms in flow (framed → full, then a column → full). Process: an open numbered list with rule, numeral, words and photo per row.
- Removed every ghost/outline word (Manifesto, Work, Invitation).
- Clipped text fixed: one helper `splitMasked()` + `HIDDEN` for every masked rise (hero, Friends, Work, Services, Process, Notes, Invitation, footer, `data-split`), with padded masks in CSS. Footer wordmark "g" no longer cut (bottom padding). Invitation title balanced.
- Lenis `lerp` 0.085 → 0.1; scene scrubs direct (`scrub: true`) so there is one layer of smoothing, not two. Work image drift ±7% → ±4.5%.
- Deleted dead staged CSS (Services, Process, Manifesto stage).

**Checks:** eslint, tsc, `next build` pass. Impeccable detector: 0 findings. Desktop 1280×718 and phone 390 checked; only the hero and Work create pin spacers.

# Build Plan

## Stack (as scaffolded)

- **Next.js 16.5.2**, React 19.3, TypeScript, App Router, no `src/` dir (`app/` at root).
- **Tailwind v4.3** via the `@tailwindcss/turbopack` loader in `next.config.ts` (not PostCSS). Tokens in `app/globals.css` `@theme`.
- `next.config.ts`: `cacheComponents: true`, `partialPrefetching: true`, `experimental.agentFeedback: true`.
- Deploy target: Vercel (same as the questionnaire).

## Next 16 rules that bite (from `node_modules/next/dist/docs/`)

AGENTS.md says: **read the bundled docs before writing code** — this Next differs from training data.

| Rule | Doc |
| --- | --- |
| `partialPrefetching` requires `cacheComponents`; keep both on | `app/api-reference/config/next-config-js/partialPrefetching.md` |
| Cache Components: data is dynamic by default; cache with `'use cache'` + `cacheLife` / `cacheTag`. Uncached dynamic reads need `<Suspense>` | `.../cacheComponents.md`, `app/api-reference/directives/use-cache.md` |
| No `runtime` segment export (Node only) | `cacheComponents.md` |
| `generateStaticParams` must return **≥ 1 param** with Cache Components; `dynamicParams` not available | `app/api-reference/functions/generate-static-params.md` |
| Typed props via global helpers: `LayoutProps<'/'>`, `PageProps<'/work/[slug]'>` (`params` is a Promise) | `app/api-reference/file-conventions/page.md` |
| Middleware is now `proxy.ts` | `app/api-reference/file-conventions/proxy.md` |
| Navigation keeps previous routes in React `<Activity hidden>` — effects unmount/remount; GSAP/Lenis must clean up in effect cleanup | `cacheComponents.md` § Navigation with Activity |
| `next/font/google` variable fonts: extra axes via `axes: [...]` | `app/api-reference/components/font.md` |

Our content is static TS → pages are fully prerendered; mark content getters `'use cache'`.

## Libraries to add

| Package | Why |
| --- | --- |
| `gsap` (+ ScrollTrigger, SplitText) | Same engine as the reference; all plugins are free since 2025. Use `@gsap/react` `useGSAP` for scoped cleanup |
| `lenis` | Smooth scroll (lighter than ScrollSmoother, works with ScrollTrigger) |
| `zod` | Contact form validation (already used in the questionnaire) |
| `clsx` | Class joining |

Skip: Swiper (drag strip is ~80 lines with pointer events + GSAP), jQuery-era plugins, Framer Motion (one animation system only).

Contact delivery: Server Action → email via Resend (free tier) or a Google Sheet webhook — **decide with client** (questionnaire app had a zero-cost constraint; assume the same).

## Folder structure

```
app/
  layout.tsx            fonts, <Header/>, <Footer/>, <SmoothScroll/>, <Cursor/>, <Preloader/>
  globals.css           @theme tokens, base, keyframes (port from questionnaire)
  page.tsx              home
  studio/page.tsx
  work/page.tsx
  work/[slug]/page.tsx
  collection/page.tsx
  contact/page.tsx  contact/actions.ts
  not-found.tsx  sitemap.ts  robots.ts  opengraph-image.tsx  icon.svg
components/
  layout/   Header, MenuOverlay, Footer, Wordmark
  motion/   SmoothScroll, Reveal, SplitHeading, RevealImage, Parallax, Cursor, Preloader, DragStrip
  ui/       Button, Eyebrow, Placeholder, PullQuote, SpecSheet, StatCounter
  sections/ Hero, Founders, Promise, Stats, SelectedWork, Services, Collection, Process, Testimonials, Invitation
content/    site.ts founders.ts projects.ts products.ts testimonials.ts services.ts
lib/        content getters ('use cache'), seo.ts, motion.ts (shared eases/durations)
public/     images/, placeholder/
docs/       these files
```

## Phases

| Phase | Deliverable | Done when |
| --- | --- | --- |
| 0 | Tokens, fonts, layout shell, Header/Footer, Placeholder, content stubs | `/` renders with real tokens, lint + build pass |
| 1 | Home (all sections), Studio, Work index + project template, Collection index, Contact (form works), 404 | Every route prerenders; Lighthouse ≥ 90 perf / 100 a11y on mobile |
| 2 | Motion layer: preloader, Lenis, split reveals, image reveals, parallax, drag strip, cursor, page wipe; reduced-motion path | Smooth on mid-range Android; no CLS from animations |
| 3 | Swap real assets/copy from questionnaire + Instagram; SEO, OG images, JSON-LD, analytics | No `placeholder: true` left |
| 4 | Journal, product detail pages, optional CMS | Client sign-off |

## Quality bar

- Server Components by default; client components only for motion/interactive leaves.
- `next/image` with explicit sizes; hero `priority`; AVIF/WebP.
- One motion system; every animation has a reduced-motion branch.
- Keyboard: visible clay focus ring, skip link, menu overlay traps focus, cursor never hides the real pointer for a11y tools.
- Run `npm run lint` and `npm run build` before calling any phase done.

## Open questions (for client / user)

1. Primary goal of the site: enquiries, product sales or portfolio? (q21) — decides whether Collection gets a cart.
2. City / cities served (q05).
3. Is the name staying "House of Design"? (q11)
4. Prices on products: shown, bands, or on request? (q07, q30)
5. Domain, hosting account, and where form enquiries should land (email / WhatsApp / sheet).
6. Can we use Instagram images as interim placeholders?
7. Is a CMS needed (who edits after launch)?

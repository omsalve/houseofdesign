# Reference Teardown — ateliernoua.com

Analysed 2026-12-17 from rendered pages (/, /portfolio_page/, /about/, /contact/, /insights/, 2 project pages) and the raw homepage HTML + Elementor CSS. Not read: /nirmaan/, /awards/, /careers/.

## Who they are

- Architecture & design company, **Pune** (offices in Pimpri and Nigdi).
- **Four founders**: Ar. Akanksha Mishra, Ar. Ojas Kulkarni, ID. Nikhilesh Garud, ID. Utkarsha Mahajan. Framed as "a powerful confluence of four visionary minds" / "collective vision" / "Conscious Collaboration model". **The word "friends" does not appear** — the friendship angle is something HOD can own outright.
- Tone: calm, human-first, lowercase hero lines. Samples: "we co-create / we care."; "Our Design is a response to its people, its place, and its purpose."; CTA "Let's connect over coffee, ideas, and possibilities."

## Sitemap

Nav: Home · Portfolio · Insights · Nirmaan · About · Awards · Careers · Contact.
No services page (services sit on home as "Discipline"); no team page (founders on About as "MeetTheMinds"). Projects at `/portfolio/{slug}/`, portfolio paginated (3 pages), filterable by category.

## Homepage, in order

1. **Preloader** (`loader-wrap` with a heading) → page.
2. **Hero:** full-bleed portrait photo, two-line lowercase statement at **9rem Jost, white**, badge "ARCHITECTURE & DESIGN COMPANY", white logo.
3. **The Company:** one pull quote, a short founders paragraph, **stat counters** (25+ years combined, 7 urban, 22 villas, 9 hospitality, 189 luxury interiors, 75 commercial), then "Backed by a USD 100 Million+ Global Network" + a logo wall (22 logos).
4. **Discipline:** 5 services, each image + title + 2–4 sentences (Interior, Architecture, Liaisoning, Urban, PMC).
5. **Our Portfolio:** "We provide the best solutions for your dream home", 5 project cards in a **"Hold And Drag"** horizontal strip.
6. **What Our Client Says:** 4 testimonials (company + contact person).
7. **Closing CTA:** "Let's connect / over coffee, ideas, and possibilities." → "Schedule Appointment", "Contact Us".
8. **Footer:** CTA button, tagline "We build comfortable future for our clients.", sales + careers emails, two office addresses, one phone, socials, ©.

## About page

"MeetTheMinds" grid: each founder has a portrait (default + hover image swap), a **one-word strength tag** (Execution Excellence / People & Relationship Building / Strategic Thinking & Planning / Leadership with Empathy), a credential line, and a bio that opens in a panel (× close).

## Project page

Title → hero image → "Description" → pull quote → alternating image/text blocks with **editorial subheads** ("Designing for Presence", "Aisle of Elegance") → image groups 2–3 up → **Project Details** spec sheet: *Built-up area · Year · Location · Project type · Scope* → related projects strip with category tabs → contact footer. No "next project" link, no photographer credit.

## Visual tokens (from raw CSS)

| Role | Value |
| --- | --- |
| Background | `#FFFFFF` (dominant) |
| Ink / dark sections | `#101010`, `#151515`, `#000` |
| Muted text | `#999999` |
| Accent (eyebrows, small labels) | `#E15B3A` warm orange-red |
| Highlight word in headings | `#BC9B73` tan |
| Display font | **Jost** 400, 9rem hero / 100px / 50px, `line-height 1–1.1`, capitalised or lowercase |
| Body / labels | **DM Sans** 400, 16px, `line-height 1.8` |
| Watermark text | DM Sans 141px / 86px, transparent fill, 1px stroke at `#00000011` (ghost outline words behind sections) |
| Buttons | pill (`border-radius: 50rem`), some 30px radius cards |
| Weights | almost all 400 — hierarchy from size, not weight |

## Motion & interaction (from scripts loaded)

- **GSAP** + **ScrollTrigger** + **ScrollSmoother** (smooth scroll) + **SplitText** (heading reveals) + ScrollTo.
- Image parallax (`parallaxie`, `jarallax`, `simpleParallax`, `image-parallax.js`), image scroll-trigger reveals.
- **Custom cursor** (inner/outer dot) and a **floating cursor label** (`float-cursor`) — likely "Drag"/"View" over sliders/cards.
- Swiper/Slick sliders, draggable strips, Isotope filtering, count-up numbers, animated headline, scroll-to-top progress ring, preloader, lightbox (Magnific / Lity).
- Built on **WordPress + Elementor + "Gactur" theme (ThemesCamp)**. ~60 JS files → heavy. We get the same feel with a fraction of the weight.

## What makes it feel premium — replicate

1. Huge, light-weight display type with few words (hero = 4 words).
2. Full-bleed photography, generous white space, one accent colour used sparingly on small labels.
3. Smooth scroll + split-text reveals + parallax images: slow, continuous motion.
4. Founders presented as people: portrait, one-word strength, credential.
5. Proof by numbers (counters) and by names (logo wall, named testimonials).
6. Project pages as editorial spreads with a clean spec sheet.
7. Drag-to-explore project strip with a custom cursor label.
8. Soft CTA ("over coffee") instead of a hard sell; contact block repeated everywhere.
9. Ghost outline watermark words adding depth behind sections.

## What to do better

- Typos and inconsistencies (e.g. "Commericial", "Liasoning", two different addresses, Instagram icon linking to Facebook) — proof everything.
- No "next project" path; add one (full-bleed next-project teaser).
- No credits; add photographer/stylist credit line on projects.
- Contact form needs JS to render; ours is server-rendered with progressive enhancement.
- Performance: theme + plugin stack is heavy; we ship one smooth-scroll lib + GSAP only.
- Reduced-motion users get nothing special; we honour `prefers-reduced-motion` throughout.

# Site Plan

## Implemented editorial structure

- Studio pairs the founders’ portrait with a material study and their process. Atelier Noua gives its founders a dedicated page and explains their roles there. [Atelier Noua studio](https://ateliernoua.com/about/)
- Work filters residences and commercial spaces. Each case study connects a room view to its palette, two details and the next project. Studio Lotus groups interiors by use, while Atelier Noua combines project facts with a photographic walkthrough. [Studio Lotus](https://www.studiolotus.in/) · [Atelier Noua project](https://ateliernoua.com/portfolio/one-nation/)
- Notes gives each of the six homepage topics a readable article and a link back to a related room. Studio McGee similarly places editorial reading alongside its project portfolio. [Studio McGee](https://www.studio-mcgee.com/)
- Contact prepares a brief for the visitor to review and send through the studio’s WhatsApp or email. The optional Collection uses three illustrative object studies. Set `NEXT_PUBLIC_SHOW_COLLECTION=true` at build time to preview it.
- The interior pages reuse the homepage’s serif headings, clay accent, photographic wipes and scroll-driven palette. The reading and enquiry pages use normal document flow. The pinning and horizontal walkthrough belong to the home sequence.

## Original planning brief

Story spine: **the friendship → the promise (affordable luxury) → the proof (work, products, clients) → an invitation.**
All copy below is **placeholder** (ASSUMED) unless marked. Replace from questionnaire answers (question ids in brackets).

## Sitemap

| Route | Page | Phase |
| --- | --- | --- |
| `/` | Home | 1 |
| `/studio` | The two of them, the story, the approach, process | 1 |
| `/work` | Projects index, filter by type | 1 |
| `/work/[slug]` | Project case study | 1 |
| `/collection` | Products index. **Behind a flag**: no products seen on Instagram; ship only if q07/q09 confirm | 2 |
| `/collection/[slug]` | Product detail | 2 |
| `/contact` | Enquiry form, studio details | 1 |
| `/journal`, `/journal/[slug]` | "Notes from the studio": their tips reels as short posts (video + 150 words). Their strongest content pillar, so pull it forward | 1.5 |
| `/not-found` | Branded 404 | 1 |

Nav: **Work · Studio · Notes · Contact** (+ Collection if enabled). Wordmark left, "Let's talk" text button right, menu overlay on mobile.

## Home

| # | Section | Content (placeholder) | Reference |
| --- | --- | --- | --- |
| 0 | Preloader | Wordmark tracks in → clay wipe | Noua loader + questionnaire `track-in` |
| 1 | Hero | Full-bleed image or a muted reel loop of the two founders in the studio. Display XL: **"luxury, / made livable."** Eyebrow: `INTERIOR DESIGN STUDIO · MUMBAI · PUNE · AKOLA`. Small line bottom-left: "By Mahek & Dhanshree". Scroll cue. [q02] | Noua hero |
| 2 | Two friends, one house | Two portraits in **arch masks** (3:4), names, one-word strength each (Noua tag pattern), a two-voice paragraph: *"We met at ___. We've finished each other's sentences ever since — now we finish each other's rooms."* Link → `/studio`. Ghost watermark "together" behind. [q01, q03] | Noua MeetTheMinds, moved to home because the friendship is the point |
| 3 | The promise | Eyebrow `AFFORDABLE LUXURY`. Pull quote: *"Luxury isn't a price. It's how a room makes you feel when you walk in."* + 3 pillars (e.g. *Considered materials · Honest budgets · Pieces made for you*). [q08] | Noua pull quote |
| 4 | Numbers | Counters (CONFIRMED from their site/bio, refresh with q04): `5+ years together · 35+ projects · 3 cities · award-winning`. Optional "Collaborated with Birla Opus" line. | Noua counters |
| 5 | Selected work | Display L "rooms we've loved". Drag strip of 5–6 project cards (4:5, title, type, city). "All work →" | Noua "Hold and drag" |
| 6 | What we do | Services, image + title + 2 lines: *Residential interiors (homes, bungalows, single rooms) · Commercial interiors (cafés, offices, retail) · Custom furniture within projects · Styling* (CONFIRMED residential + commercial; refine with q04) | Noua "Discipline" |
| 7 | The collection **(behind a flag, off by default)** | Instagram shows no product line. Turn on only if q07/q09 confirm one. Eyebrow `MADE BY HOUSE OF DESIGN`, 4–8 product cards (1:1), "Enquire". | — (HOD-specific) |
| 7b | Notes from the studio | 3 cards from their strongest pillar, the tips/education reels (e.g. proportion & scale, one bold accent, lighting temperature), each linking to a Journal post or the reel. | — |
| 8 | How we work | Condense their 8-step process to 5 on a hairline timeline: *Consultation → Concept & presentation → Detailed planning → Procurement & execution → Styling & reveal*, with "transparent updates throughout" as a strip under it. | Their current site |
| 9 | Kind words | 3–4 testimonials, client name + project type. Optional press/brand logo row. [q12] | Noua testimonials + logo wall |
| 10 | Invitation (ink section) | Display L: **"let's talk / over chai."** Two buttons: "Start a project", "WhatsApp us". | Noua "over coffee" CTA, localised |
| 11 | Footer | Wordmark, one-line tagline, houseofdesignstudio7@gmail.com, +91 79776 26270 (call + WhatsApp), Thane · Mumbai, cities served, Instagram / Threads / founders' handles, ©. Contact details are from the current site; confirm before launch. | Noua footer, fixed |

**Seed projects:** Komorebi, Atelier Noir, House 3 (real names from their site; details TBD). Add the café and the bungalow from the feed once named.

## Studio (`/studio`)

1. Hero: Display L **"two friends, / one house of design."** + wide portrait of both.
2. The story: long-form, alternating image/text, told in both voices (pull quotes attributed "— Mahek", "— Dhanshree"). [q01]
3. Founder cards: portrait (hover swap to candid), strength tag, credential, bio drawer, LinkedIn link each. [q01, q24]
4. What "affordable luxury" means to us (expanded manifesto). [q08, q34]
5. Process (full version of home §8).
6. Studio / workshop / craftspeople strip (if q29 allows).
7. CTA.

## Work (`/work`)

Display heading + filter tabs (*All · Residential · Commercial · Styling · Products in situ* — confirm via q04). Grid: alternating 2-up / 1 full-width rhythm, cards 4:5 with title, type, city, year. Hover: image scales 1.04, cursor "view".

## Project (`/work/[slug]`)

1. Title (Display L) + eyebrow `[TYPE] · [CITY]`.
2. Hero image 16:9 with parallax.
3. **Spec sheet** (hairline table): *Area · Year · Location · Type · Scope · Budget band (optional, only if q30 allows) · Photography credit*.
4. Intro paragraph + pull quote.
5. Editorial blocks: subhead + 2–3 sentences + image pair / full-bleed, 3–5 blocks.
6. Optional: before/after slider; "pieces in this home" (links to collection).
7. Next project — full-bleed teaser, click to go (Noua lacks this).

## Collection (`/collection`)

Intro line + category chips (*Furniture · Lighting · Decor · Soft furnishings* — ASSUMED until q07). Grid of product cards. Card → detail (phase 2) or enquiry modal-less inline form. Price: hidden by default ("on request") unless q07/q30 say show bands.

## Contact (`/contact`)

Display: **"tell us about your space."** Form: *Name · Phone/WhatsApp · Email · City · Project type (select) · Approx. area · Budget band (select) · Timeline · Message · How did you hear about us*. Server Action, works without JS. Side column: email, phone, WhatsApp, address, map link, hours. Success state in-page (no modal).

## Content model (`content/*.ts`, typed; CMS later if needed)

```ts
// content/site.ts — single source for name, contacts, socials, stats
type Site = { name: string; tagline: string; city: string; email: string; phone: string;
  whatsapp: string; address: string; socials: { instagram: string; pinterest?: string; linkedin: { mahek?: string; dhanshree?: string } };
  stats: { label: string; value: number; suffix?: string }[] };

type Founder = { id: "mahek" | "dhanshree"; name: string; strength: string; credential: string;
  bio: string; portrait: Img; portraitAlt?: Img; linkedin?: string };

type Project = { slug: string; title: string; type: "residential" | "commercial" | "hospitality" | "styling";
  city: string; year: number; areaSqft?: number; scope: string; budgetBand?: string; summary: string;
  quote?: string; hero: Img; cover: Img; blocks: { heading?: string; body?: string; images: Img[]; layout: "full" | "pair" | "offset" }[];
  credits?: { photography?: string; styling?: string }; featured: boolean; productSlugs?: string[] };

type Product = { slug: string; name: string; category: string; materials: string[]; summary: string;
  priceNote?: string; images: Img[]; featured: boolean; madeBy: "in-house" | "partner" | "curated" };

type Testimonial = { quote: string; name: string; context: string /* "3BHK, Pune" */ };

type Img = { src: string; alt: string; width: number; height: number; placeholder?: PlaceholderKey };
```

Seed with 6 projects, 8 products, 3 testimonials, 2 founders — all placeholder, flagged `placeholder: true` so we can list what's still fake before launch.

## SEO basics

Per-route `metadata` / `generateMetadata`; OG image per project; `LocalBusiness` + `InteriorDesigner`-style JSON-LD with city (once known); sitemap.ts + robots.ts; alt text on every image.

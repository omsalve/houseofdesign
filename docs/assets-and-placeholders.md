# Assets & Placeholders

No logo, photos or testimonials supplied yet (PRODUCT.md). Instagram not yet analysed. Build everything against placeholders that hold the final layout, so swapping assets changes files, not code.

## Placeholder strategy

1. **`<Placeholder>` component** (default): a block at the exact aspect ratio, filled with a soft gradient from the palette, a 1px `rule` frame, and a tiny Lato label in the corner (`HERO · 16:9 · living room, warm daylight`). Zero network, zero licensing, reads as intentional.
   - Tones, cycled per slot: `stone #efe8e1`, `clay-wash #f6eeea`, `paper-2 #f8f6f4`, and for dark slots `ink #24201e` → `#3a332f`.
2. **Interim photography (optional, phase 1.5):** licensed stock (Unsplash/Pexels) or AI-generated stills matching the art direction below. Store under `public/placeholder/`, flagged `placeholder: true`. Never use the client's Instagram images without their OK.
3. **Final:** client photography in `public/images/{projects|products|founders}/…` or a CDN; `next/image` everywhere.

One flag (`NEXT_PUBLIC_SHOW_PLACEHOLDER_LABELS`) hides the corner labels for client previews.

## Art direction (from their actual feed, 2026-12-17)

- Their own projects first: warm modern Indian homes with **arches and backlit niches**, cove lighting, fluted wood, marble, cane shutters and scenic wallpapers.
- Palette in frame: warm white/ivory, beige, **terracotta/rust**, oxblood, sage/teal, walnut, with brass accents.
- Founders: they're comfortable on camera. Use studio shots of the two together (their studio has a white arch wall with gold figurines and the 3D "HOUSE OF DESIGN" letters).
- Stock or AI imagery only to fill gaps, matched to the above. Avoid cool greys, neon and stark minimalism.

## Interim assets in use

The landing page uses images from **their current website** (houseofdesignstudios.com). For now they are **hotlinked** (`MEDIA_BASE` in `content/site.ts`); copy them into `public/images/hod/` and switch `MEDIA_BASE` to `/images/hod` before launch. These are the client's own photos; replace with high-res originals when supplied. Instagram media is not downloadable at usable quality from the grid, so ask the client for originals of the posts listed in [instagram-and-current-site.md](instagram-and-current-site.md).

## Slot inventory

| Slot | Ratio (desktop / mobile) | Count | Notes |
| --- | --- | --- | --- |
| Home hero | 16:9 / 4:5 | 1 (or a 10–15s muted loop) | Best room they've done; space for type at left/bottom |
| Founder portraits | 3:4 | 2 + 2 hover alternates | Same light, same background |
| Founders together | 3:2 | 1–2 | Home §2 and Studio hero |
| Promise / manifesto | 4:5 | 1 | Material close-up |
| Project covers | 4:5 | 6 | Work strip + index |
| Project hero | 16:9 | 1 per project | |
| Project editorial | 4:5, 3:2, 16:9 | 6–12 per project | Mix of wide + details |
| Before / after | 4:3 pair | optional | Same angle |
| Services | 4:5 | 3–4 | |
| Product cards | 1:1 | 8+ | Plain background, consistent angle |
| Product details | 4:5 | 3 per product | Styled in-room + close-up |
| Process steps | 3:2 | 4–5 | Moodboards, site, workshop |
| Studio / craftspeople | 3:2 | 3–6 | If allowed (q29) |
| CTA background | 16:9 | 1 | Dark, moody, optional |
| OG / share image | 1200×630 | 1 + per project | Generated from title + cover |
| Logo | SVG (light + dark) | 1 | Until then: text wordmark `HOUSE OF DESIGN` + clay square "H" monogram from the questionnaire favicon |

## Client asset checklist (to send)

- [ ] Logo files (SVG/AI/PDF), or confirmation that a new identity is coming
- [ ] Top 6 projects: all photos (highest res), city, year, area, scope, a 2–3 line story each, photographer name
- [ ] Product list: names, categories, materials, made in-house/partner/curated, photos, price policy
- [ ] Founder portraits (or a shoot date), each founder's 1-line credential + short bio
- [ ] 3–5 client testimonials with permission to name
- [ ] Contact details: email, phone, WhatsApp, studio address, hours, cities served
- [ ] Social links: Instagram, Pinterest, LinkedIn (both), YouTube
- [ ] Any press, awards, brand collaborations (logo wall)
- [ ] Domain name and who holds it

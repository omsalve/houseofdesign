# House of Design — Website Docs

Working docs for building the House of Design Studio website. Read in this order before writing code.

| File | What it holds |
| --- | --- |
| [brand-brief.md](brand-brief.md) | Who the client is, what we know, what we don't, positioning |
| [instagram-and-current-site.md](instagram-and-current-site.md) | Their Instagram feed and current website: facts, signature, logo, colours |
| [reference-atelier-noua.md](reference-atelier-noua.md) | Teardown of the site the founders like (structure, tokens, motion, tech) |
| [design-system.md](design-system.md) | Colors, type, spacing, motion, components (from the questionnaire app) |
| [site-plan.md](site-plan.md) | Sitemap, page-by-page sections, content model, placeholder copy |
| [assets-and-placeholders.md](assets-and-placeholders.md) | Every image/video slot, its ratio, placeholder rules, client asset checklist |
| [build-plan.md](build-plan.md) | Stack, Next 16 rules, folder structure, phases, open questions |

Also: [../memory.md](../memory.md) (running knowledge base) and [../BUILD_LOG.md](../BUILD_LOG.md) (what was done, when).

## Status (2026-12-17)

- Reference site analysed: yes (page content + raw CSS/JS).
- Questionnaire tokens extracted: yes.
- Instagram + current website analysed: yes (via the user's logged-in browser).
- Founders' questionnaire answers: not read (stored in the questionnaire's private Vercel Blob; not in this repo).
- Landing page (`/`): built. Visual system in `../DESIGN.md`, product context in `../PRODUCT.md`. Photos hotlinked from the old site for now.

## Rules of thumb

1. Every fact marked **[CONFIRMED]** came from a source; **[ASSUMED]** is a placeholder decision to swap when the client answers; **[TBD]** is unknown.
2. Brand name, founders, contact details and stats live in one content file (`content/site.ts`), never hard-coded — the name itself may change (questionnaire q11 asks about a rename).
3. Tokens live only in `app/globals.css` `@theme`. No raw hex in components.

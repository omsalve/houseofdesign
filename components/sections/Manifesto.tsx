"use client";

import { useRef } from "react";
import { gsap, useGSAP, SplitText } from "@/lib/gsap";
import { media, site } from "@/content/site";
import { Media } from "../Media";

/** The moodboard: details from their own rooms, each at its own depth. */
const board = [
  { image: media.komorebiNiches, cls: "mf-a", ratio: "aspect-[3/4]", arch: true, depth: 1.25 },
  { image: media.noirNiche, cls: "mf-b", ratio: "aspect-[3/4]", arch: false, depth: 0.85 },
  { image: media.pooja, cls: "mf-c", ratio: "aspect-[3/4]", arch: true, depth: 1.5 },
  { image: media.komorebiSage, cls: "mf-d", ratio: "aspect-[3/2]", arch: false, depth: 1.05 },
  { image: media.noirLiving2, cls: "mf-e", ratio: "aspect-[3/2]", arch: false, depth: 1.15 },
  { image: media.house3Living2, cls: "mf-f", ratio: "aspect-[16/10]", arch: false, depth: 0.75 },
];

/**
 * The motto, drenched in clay. The sentence lights up as you read it while a
 * moodboard of their own details drifts past at different depths: the "hundred
 * small decisions". Nothing pins; the board moves with the scroll.
 * Phones: the board runs as a strip under the sentence.
 */
export function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const sentence = el.querySelector<HTMLElement>("[data-sentence]")!;
      const facts = el.querySelectorAll<HTMLElement>("[data-fact]");
      const counts = el.querySelectorAll<HTMLElement>("[data-count-to]");
      const items = gsap.utils.toArray<HTMLElement>(el.querySelectorAll("[data-item]"));
      const strip = el.querySelector<HTMLElement>("[data-collage]")!;
      const mm = gsap.matchMedia();

      mm.add({ all: "all", wide: "(min-width: 900px)", reduce: "(prefers-reduced-motion: reduce)" }, (ctx) => {
        const { wide, reduce } = ctx.conditions!;
        if (reduce) return;

        // Read-along: each word warms up as the eye reaches it.
        const words = SplitText.create(sentence, { type: "words" });
        gsap.fromTo(
          words.words,
          { opacity: 0.18 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: sentence, start: "top 82%", end: "bottom 48%", scrub: true },
          },
        );

        if (wide) {
          // One calm parallax per photo; deeper ones travel further. Each settles in once.
          items.forEach((it) => {
            const depth = Number(it.dataset.depth);
            gsap.fromTo(
              it,
              { y: () => window.innerHeight * 0.1 * depth },
              {
                y: () => -window.innerHeight * 0.1 * depth,
                ease: "none",
                scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
              },
            );
            gsap.fromTo(
              it,
              { clipPath: "inset(100% 0% 0% 0%)" },
              { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: it, start: "top 92%" } },
            );
            gsap.fromTo(
              it.querySelector("[data-img]"),
              { scale: 1.25 },
              { scale: 1, duration: 1.8, ease: "expo.out", scrollTrigger: { trigger: it, start: "top 92%" } },
            );
          });
        } else {
          gsap.fromTo(
            strip,
            { x: () => window.innerWidth * 0.1 },
            {
              x: () => -(strip.scrollWidth - window.innerWidth * 0.9),
              ease: "none",
              scrollTrigger: { trigger: strip, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
            },
          );
        }

        const n = { v: 0 };
        const paintCounts = () =>
          counts.forEach((c) => {
            c.textContent = String(Math.round(n.v * Number(c.dataset.countTo)));
          });
        paintCounts();
        gsap
          .timeline({ scrollTrigger: { trigger: facts[0], start: "top 88%" } })
          .fromTo(facts, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.12 }, 0)
          .to(n, { v: 1, duration: 1.6, ease: "power2.out", onUpdate: paintCounts }, 0);
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      data-tone="clay"
      aria-labelledby="promise-title"
      className="relative overflow-x-clip py-[clamp(7rem,16vw,10rem)] min-[900px]:flex min-[900px]:min-h-[125svh] min-[900px]:items-center"
    >
      <div className="wrap relative z-10 flex flex-col items-center text-center">
        <h2
          id="promise-title"
          data-sentence
          className="max-w-[21ch] font-serif text-[clamp(1.75rem,4vw,3.9rem)] leading-[1.14] tracking-[-0.02em] min-[900px]:max-w-[19ch]"
        >
          Affordable luxury isn&rsquo;t a price tag. It&rsquo;s light that falls the right way, proportions that feel calm, and a hundred small
          decisions made with care.
        </h2>

        <p data-fact className="mt-[clamp(1.75rem,4vw,3rem)] max-w-[30ch] font-serif text-[clamp(1.15rem,1.8vw,1.6rem)] leading-[1.3]">
          <span data-count-to={site.stats.years} className="tabular-nums">
            {site.stats.years}
          </span>{" "}
          years.{" "}
          <span data-count-to={site.stats.projects} className="tabular-nums">
            {site.stats.projects}
          </span>
          + homes and workplaces.{" "}
          <span data-count-to={site.stats.cities} className="tabular-nums">
            {site.stats.cities}
          </span>{" "}
          cities: {site.cities.join(", ")}.
        </p>
        <p data-fact className="mt-3 text-sm text-fg-2">
          An award-winning studio, featured by Birla Opus Create in 2026.
        </p>
      </div>

      <div data-collage className="mf-collage">
        {board.map((b, i) => (
          <div
            key={i}
            data-item
            data-depth={b.depth}
            className={`mf-item ${b.cls} ${b.ratio} overflow-hidden ${b.arch ? "arch" : ""}`}
          >
            <Media image={b.image} sizes="(min-width: 900px) 17vw, 34vw" className="absolute inset-0" />
          </div>
        ))}
      </div>
    </section>
  );
}

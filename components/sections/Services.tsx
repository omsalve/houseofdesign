"use client";

import { useRef } from "react";
import { gsap, useGSAP, splitMasked, HIDDEN } from "@/lib/gsap";
import { media } from "@/content/site";
import { Media } from "../Media";

const services = [
  {
    title: "Homes",
    body: "Whole homes and single rooms: living and dining, bedrooms, kitchens, study corners and pooja spaces, with custom furniture where it counts.",
    spaces: ["Apartments", "Bungalows", "Single rooms"],
    image: media.komorebiDining,
  },
  {
    title: "Workplaces",
    body: "Offices, receptions and cafés that carry your brand and still feel good to spend a whole day in.",
    spaces: ["Offices", "Receptions", "Cafés"],
    image: media.work1,
  },
];

/**
 * Two rooms, one after the other, in the page's own flow. Homes opens from a
 * framed picture to the whole screen (the hero's gesture, again); Workplaces
 * opens from a narrow column, like a door. Words arrive once each room is open.
 */
export function Services() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const panels = Array.from(el.querySelectorAll<HTMLElement>("[data-panel]"));
      const mm = gsap.matchMedia();

      mm.add({ all: "all", wide: "(min-width: 900px)", reduce: "(prefers-reduced-motion: reduce)" }, (ctx) => {
        const { wide, reduce } = ctx.conditions!;
        if (reduce) return;
        const closed = [
          wide ? "inset(14% 24% 14% 24%)" : "inset(16% 8% 16% 8%)",
          wide ? "inset(0% 37% 0% 37%)" : "inset(0% 24% 0% 24%)",
        ];

        panels.forEach((p, i) => {
          const frame = p.querySelector<HTMLElement>("[data-frame]")!;
          const img = p.querySelector<HTMLElement>("[data-img]")!;
          const title = p.querySelector<HTMLElement>("[data-panel-title]")!;
          const copy = p.querySelectorAll<HTMLElement>("[data-panel-copy] > *");

          gsap
            .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: p, start: "top 85%", end: "top 8%", scrub: true } })
            .fromTo(frame, { clipPath: closed[i] }, { clipPath: "inset(0% 0% 0% 0%)", ease: "power1.inOut" }, 0)
            .fromTo(img, { scale: 1.25 }, { scale: 1 }, 0);

          const words = splitMasked(title, "words");
          gsap.set(words.words, { yPercent: HIDDEN });
          gsap.set(copy, { opacity: 0, y: 18 });
          gsap
            .timeline({ scrollTrigger: { trigger: title, start: "bottom 97%", toggleActions: "play none none reverse" } })
            .to(words.words, { yPercent: 0, duration: 1.2, stagger: 0.06 })
            .to(copy, { opacity: 1, y: 0, duration: 1, stagger: 0.1 }, 0.25);
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} data-tone="stone" aria-labelledby="services-title" className="relative">
      <div className="wrap grid gap-8 pb-[clamp(3rem,7vw,6rem)] pt-[var(--section)] md:grid-cols-12 md:items-end">
        <h2 id="services-title" data-split className="display-l md:col-span-7">
          Homes, and the places you work.
        </h2>
        <p data-reveal className="lead text-fg-2 md:col-span-4 md:col-start-9">
          Concept, drawings, execution and styling under one roof, from a single bedroom to a whole office floor.
        </p>
      </div>

      <div>
        {services.map((s, i) => (
          <article key={s.title} data-panel aria-labelledby={`svc-${i}`} className="relative isolate h-svh min-h-[560px] overflow-hidden text-paper">
            <div data-frame className="absolute inset-0 bg-ink">
              <Media image={s.image} sizes="100vw" className="absolute inset-0" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(27,24,22,0)_35%,rgba(27,24,22,0.78)_100%)]" />
            </div>
            <div className="relative z-10 flex h-full flex-col justify-end">
              <div className="wrap grid items-end gap-6 pb-[9svh] md:grid-cols-12">
                <h3 id={`svc-${i}`} data-panel-title className="display-xl md:col-span-7">
                  {s.title}
                </h3>
                <div data-panel-copy className="md:col-span-4 md:col-start-9">
                  <p className="label text-clay-light">{s.spaces.join(" · ")}</p>
                  <p className="mt-4 max-w-[42ch] leading-relaxed text-paper/85">{s.body}</p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

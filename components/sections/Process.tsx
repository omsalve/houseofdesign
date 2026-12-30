"use client";

import { useRef } from "react";
import { gsap, useGSAP, splitMasked, HIDDEN } from "@/lib/gsap";
import { projectStages } from "@/content/site";
import { Media } from "../Media";

/**
 * Their process (condensed from eight steps on the old site) as an open list.
 * Each row draws its rule, rolls up its numeral, then its words and photograph,
 * once, as you reach it. Without motion it is an ordinary numbered list.
 */
export function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const title = el.querySelector<HTMLElement>("[data-title]")!;
      const rows = Array.from(el.querySelectorAll<HTMLElement>("[data-step]"));
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const head = splitMasked(title, "words");
        gsap.from(head.words, { yPercent: HIDDEN, duration: 1.3, stagger: 0.06, scrollTrigger: { trigger: title, start: "top 85%", once: true } });

        rows.forEach((row) => {
          const num = row.querySelector<HTMLElement>("[data-step-num]")!;
          const frame = row.querySelector<HTMLElement>("[data-step-img]")!;
          // Clean transforms first: a remount must not leave GSAP reading an old translate as pixels.
          gsap.set(num, { clearProps: "transform" });
          gsap
            .timeline({ scrollTrigger: { trigger: row, start: "top 84%", once: true } })
            .from(row.querySelector("[data-line]"), { scaleX: 0, duration: 1.4, ease: "expo.inOut" }, 0)
            .from(num, { yPercent: HIDDEN, y: 0, duration: 1.2 }, 0.25)
            .from(row.querySelectorAll("[data-step-copy] > *"), { opacity: 0, y: 20, duration: 1, stagger: 0.1 }, 0.35)
            .fromTo(frame, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut" }, 0.2)
            .from(frame.querySelector("[data-img]"), { scale: 1.25, duration: 1.8 }, 0.3);
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="process" data-tone="paper" aria-labelledby="process-title" className="relative py-[var(--section)]">
      <div className="wrap">
        <h2 id="process-title" data-title className="display-l max-w-[13ch]">
          How a home comes together.
        </h2>

        <ol className="mt-[clamp(3rem,6vw,5rem)]">
          {projectStages.map((step, i) => (
            <li
              key={step.title}
              data-step
              className="relative grid grid-cols-[auto_1fr] gap-x-6 gap-y-6 py-[clamp(1.75rem,3.5vw,2.75rem)] md:grid-cols-12 md:items-start md:gap-x-8"
            >
              <span data-line aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-line" />
              <span className="mask block md:col-span-2">
                <span
                  data-step-num
                  className="block font-serif text-[clamp(3.25rem,6.5vw,6rem)] leading-[0.9] tracking-[-0.04em] text-accent tabular-nums"
                >
                  {i + 1}
                </span>
              </span>
              <div data-step-copy className="pt-1 md:col-span-5 md:col-start-3 md:pt-2">
                <h3 className="font-serif text-[clamp(1.5rem,2.3vw,2.2rem)] leading-tight tracking-[-0.015em]">{step.title}</h3>
                <p className="mt-3 max-w-[36ch] leading-relaxed text-fg-2">{step.body}</p>
              </div>
              <div
                data-step-img
                className="relative col-span-2 aspect-[16/10] overflow-hidden md:col-span-4 md:col-start-9"
              >
                <Media image={step.image} sizes="(min-width: 768px) 32vw, 100vw" className="absolute inset-0" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

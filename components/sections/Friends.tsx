"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP, splitMasked, HIDDEN } from "@/lib/gsap";
import { media, site } from "@/content/site";
import { Media } from "../Media";
import { ArrowUpRight } from "../Icons";

/**
 * The point of the brand. The two names arrive side by side; as the section
 * scrolls into place a door of light opens between them and becomes their portrait.
 * Desktop: names either side of the arch. Phones: above and below it.
 */
export function Friends() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const stage = el.querySelector<HTMLElement>("[data-stage]")!;
      const arch = stage.querySelector<HTMLElement>("[data-arch]")!;
      const img = arch.querySelector<HTMLElement>("[data-img]")!;
      const [a, b] = Array.from(stage.querySelectorAll<HTMLElement>("[data-name]"));
      const handles = stage.querySelectorAll<HTMLElement>("[data-handle]");
      const title = stage.querySelector<HTMLElement>("[data-title]")!;
      const mm = gsap.matchMedia();

      // Where each name block must start so the two names touch at the arch's centre line.
      const text = (blk: HTMLElement) => blk.querySelector<HTMLElement>("[data-name-text]")!;
      const meetX = (blk: HTMLElement, side: -1 | 1) => {
        const cx = stage.clientWidth / 2;
        return side < 0 ? cx - 10 - (blk.offsetLeft + blk.offsetWidth) : cx + 10 - blk.offsetLeft;
      };
      const meetY = (blk: HTMLElement, side: -1 | 1) => {
        const cy = arch.offsetTop + arch.offsetHeight / 2;
        const t = text(blk);
        return side < 0 ? cy - 4 - (blk.offsetTop + t.offsetTop + t.offsetHeight) : cy + 4 - (blk.offsetTop + t.offsetTop);
      };

      mm.add({ all: "all", wide: "(min-width: 900px)", reduce: "(prefers-reduced-motion: reduce)" }, (ctx) => {
        const { wide, reduce } = ctx.conditions!;
        if (reduce) return;
        const words = splitMasked(title, "words");
        const axis = wide ? "x" : "y";
        const meet = wide ? meetX : meetY;

        // The door opens while the section scrolls up into place; nothing holds the page.
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: stage, start: "top 70%", end: "top top", scrub: true, invalidateOnRefresh: true },
          })
          .fromTo(arch, { clipPath: "inset(0% 49.4% 0% 49.4%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "power1.inOut" }, 0)
          .fromTo(img, { scale: 1.35 }, { scale: 1 }, 0)
          .fromTo(a, { [axis]: () => meet(a, -1) }, { [axis]: 0, ease: "power1.inOut" }, 0)
          .fromTo(b, { [axis]: () => meet(b, 1) }, { [axis]: 0, ease: "power1.inOut" }, 0);

        // Words arrive on their own clock once the door is open, so they never hang half-risen.
        gsap.set(words.words, { yPercent: HIDDEN });
        gsap.set(handles, { opacity: 0, y: 14 });
        gsap
          .timeline({ scrollTrigger: { trigger: title, start: "top 82%", toggleActions: "play none none reverse" } })
          .to(handles, { opacity: 1, y: 0, duration: 1, stagger: 0.1 })
          .to(words.words, { yPercent: 0, duration: 1.2, stagger: 0.04 }, 0.1);
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const [one, two] = site.founders;

  return (
    <section ref={root} id="studio" data-tone="paper" aria-labelledby="studio-title" className="relative">
      <div data-stage className="fr-stage">
        <div data-arch className="fr-arch arch">
          <Media image={media.founders} sizes="(min-width: 900px) 32vw, 60vw" className="absolute inset-0" imgClassName="object-[50%_20%]" />
        </div>

        {[one, two].map((f, i) => (
          <div key={f.handle} data-name className={`fr-name ${i === 0 ? "fr-name-a" : "fr-name-b"}`}>
            <p data-name-text className="font-serif text-[clamp(2.4rem,5.6vw,6rem)] leading-[0.95] tracking-[-0.025em]">
              {f.name}
            </p>
            <a
              data-handle
              href={`https://www.instagram.com/${f.handle}/`}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm text-accent md:mt-5"
            >
              <span className="link-draw">@{f.handle}</span> <ArrowUpRight className="size-3" />
            </a>
          </div>
        ))}

        <div className="fr-title">
          <div className="wrap">
            <h2 id="studio-title" data-title className="mx-auto max-w-[22ch] font-serif text-[clamp(1.6rem,3vw,2.9rem)] leading-[1.12] tracking-[-0.018em] md:max-w-none">
              Best friends first. Then designers, side by side.
            </h2>
          </div>
        </div>
      </div>

      <div className="wrap pb-[clamp(5rem,11vw,10rem)] pt-[clamp(3rem,7vw,6rem)]">
        <p data-split className="mx-auto max-w-[34ch] text-center font-serif text-[clamp(1.3rem,2.1vw,1.95rem)] leading-[1.35] text-fg-2">
          We started House of Design together, and {site.stats.years} years on we still work on every project as a pair, from the first
          conversation to the last cushion. You get both of us, the whole way through.
        </p>
        <div className="mt-6 text-center"><Link href="/studio" className="label link-draw text-accent">Meet the studio ↗</Link></div>
      </div>
    </section>
  );
}

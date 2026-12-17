"use client";

import { useRef } from "react";
import { gsap, useGSAP, splitMasked, HIDDEN, onIntro } from "@/lib/gsap";
import { media, site } from "@/content/site";
import { Media } from "../Media";
import { ArrowRight } from "../Icons";

/**
 * Signature moment. The first viewport is one of the studio's own arched niches,
 * lit from inside. Scrolling opens the arch until the room fills the screen,
 * and the line under it changes from the promise to the people behind it.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const win = el.querySelector<HTMLElement>("[data-window]")!;
      const img = win.querySelector<HTMLElement>("[data-img]")!;
      const frame = win.querySelector<HTMLElement>(".media")!;
      // Element refs, not selector strings: the entrance runs inside the preloader's callback, where selectors would be scoped to the preloader.
      const metas = el.querySelectorAll<HTMLElement>("[data-hero-meta]");
      const mm = gsap.matchMedia();

      const heads = splitMasked(el.querySelectorAll("[data-hero-line]"), "words");
      const second = splitMasked(el.querySelector("[data-hero-after]"), "words");

      // Entrance, after the curtain lifts.
      gsap.set(heads.words, { yPercent: HIDDEN });
      gsap.set(metas, { opacity: 0, y: 16 });
      gsap.set(win, { yPercent: 18, opacity: 0 });
      gsap.set(img, { scale: 1.35 });
      gsap.set(second.words, { yPercent: HIDDEN });

      const off = onIntro(() => {
        gsap
          .timeline()
          .to(win, { yPercent: 0, opacity: 1, duration: 1.8 }, 0)
          .to(img, { scale: 1, duration: 2.4 }, 0)
          .to(heads.words, { yPercent: 0, duration: 1.4, stagger: 0.08 }, 0.25)
          .to(metas, { opacity: 1, y: 0, duration: 1.2, stagger: 0.1 }, 0.9);
      });

      mm.add(
        {
          // matchMedia only calls back when a condition matches, so "all" keeps phones in.
          all: "all",
          desktop: "(min-width: 768px)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { desktop, reduce } = ctx.conditions!;
          if (reduce) {
            gsap.set(second.words, { yPercent: 0 });
            return;
          }
          const start = desktop ? { top: 16, side: 34, r: 16 } : { top: 36, side: 12, r: 38 };
          const s = { ...start };
          const paint = () => {
            win.style.clipPath = `inset(${s.top}% ${s.side}% 0% ${s.side}% round ${s.r}vw ${s.r}vw 0px 0px)`;
          };

          gsap
            .timeline({
              scrollTrigger: { trigger: el, start: "top top", end: "+=100%", scrub: 0.6, pin: true, anticipatePin: 1 },
              defaults: { ease: "none" },
            })
            .to(s, { top: 0, side: 0, r: 0, duration: 1, onUpdate: paint }, 0)
            .fromTo(frame, { scale: 1.14 }, { scale: 1, duration: 1 }, 0)
            .to("[data-hero-left]", { xPercent: -40, opacity: 0, duration: 0.55 }, 0)
            .to("[data-hero-right]", { xPercent: 40, opacity: 0, duration: 0.55 }, 0)
            .fromTo("[data-hero-metabar]", { opacity: 1 }, { opacity: 0, duration: 0.3 }, 0)
            .to("[data-veil]", { opacity: 1, duration: 0.5 }, 0.45)
            .to(second.words, { yPercent: 0, duration: 0.35, stagger: 0.04, ease: "power2.out" }, 0.62);
        },
      );

      return () => {
        off();
        mm.revert();
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} id="hero" data-tone="ink" aria-labelledby="hero-title" className="relative h-svh min-h-[620px] overflow-hidden bg-ink text-paper">
      {/* The arch window */}
      <div data-window className="hero-window absolute inset-0">
        <Media image={media.komorebiMoon2} sizes="100vw" eager className="absolute inset-0" imgClassName="will-change-transform" />
        <div data-veil className="absolute inset-0 bg-[linear-gradient(180deg,rgba(27,24,22,0.2)_0%,rgba(27,24,22,0.35)_40%,rgba(27,24,22,0.88)_100%),linear-gradient(90deg,rgba(27,24,22,0.55)_0%,rgba(27,24,22,0)_60%)] opacity-0" />
      </div>
      {/* The room's lower edge dissolves into whatever tone the page has moved on to. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[13%] bg-linear-to-b from-transparent to-tone" />

      <h1 id="hero-title" className="display-xl pointer-events-none absolute inset-x-0 top-[15%] z-10 md:top-[30%]">
        <span className="wrap block">
          <span data-hero-left data-hero-line className="block md:w-[34%]">
            luxury,
          </span>
          <span data-hero-right data-hero-line className="block text-right md:-mt-1 md:ml-auto md:w-[34%]">
            made livable.
          </span>
        </span>
      </h1>

      {/* After the arch opens */}
      <div className="absolute inset-x-0 bottom-[16%] z-10 md:bottom-[18%]">
        <div className="wrap">
          <p data-hero-after className="display-l max-w-[12ch]">
            Two best friends. One house of design.
          </p>
        </div>
      </div>

      {/* Meta row */}
      <div data-hero-metabar className="absolute inset-x-0 bottom-0 z-20 pb-7">
        <div className="wrap flex items-end justify-between gap-8">
          <p data-hero-meta className="max-w-[34ch] text-[0.95rem] leading-relaxed text-paper/80 max-md:hidden">
            An interior design studio by {site.founders.map((f) => f.name).join(" & ")}. Homes and workplaces across {site.cities.join(", ")}.
          </p>
          <div data-hero-meta className="flex items-center gap-5 max-md:w-full max-md:justify-between">
            <a href="#contact" className="btn btn-solid whitespace-nowrap max-sm:px-5">
              Start your project <ArrowRight />
            </a>
            <a href="#work" className="label link-draw text-paper/85">
              See the work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

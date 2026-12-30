"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP, splitMasked, HIDDEN } from "@/lib/gsap";
import { projects, site } from "@/content/site";
import { Media } from "../Media";
import { ArrowUpRight } from "../Icons";

/**
 * Pinned horizontal walk through four projects on ink, like moving room to room.
 * Each spread: one large lead photograph, two details, the name in serif.
 * Below 900px (or with reduced motion) it becomes a vertical stack.
 */
export function Work() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const track = el.querySelector<HTMLElement>("[data-track]")!;
      const bar = el.querySelector<HTMLElement>("[data-progress]")!;
      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const distance = () => track.scrollWidth - window.innerWidth;
        const move = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => gsap.set(bar, { scaleX: self.progress }),
          },
        });

        el.querySelectorAll<HTMLElement>("[data-slide-img]").forEach((frame) => {
          gsap.fromTo(
            frame.querySelector("[data-img]"),
            { xPercent: -4.5, scale: 1.1 },
            {
              xPercent: 4.5,
              scale: 1.1,
              ease: "none",
              scrollTrigger: { trigger: frame, containerAnimation: move, start: "left right", end: "right left", scrub: true },
            },
          );
        });

        // Lead photos wipe open from the right edge as they arrive; details follow from below.
        el.querySelectorAll<HTMLElement>("[data-slide-img]").forEach((frame) => {
          gsap.fromTo(
            frame,
            { clipPath: "inset(0% 0% 0% 100%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "power2.out",
              scrollTrigger: { trigger: frame, containerAnimation: move, start: "left 98%", end: "left 52%", scrub: true },
            },
          );
        });
        el.querySelectorAll<HTMLElement>("[data-slide-detail]").forEach((frame) => {
          gsap.fromTo(
            frame,
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "power2.out",
              scrollTrigger: { trigger: frame, containerAnimation: move, start: "left 92%", end: "left 60%", scrub: true },
            },
          );
        });

        el.querySelectorAll<HTMLElement>("[data-slide-name]").forEach((name) => {
          const split = splitMasked(name, "chars");
          gsap.from(split.chars, {
            yPercent: HIDDEN,
            duration: 1.1,
            stagger: 0.035,
            scrollTrigger: { trigger: name, containerAnimation: move, start: "left 85%" },
          });
        });
      });

      // Phones and narrow screens: the same wipes, driven by vertical scroll.
      mm.add("(max-width: 899px) and (prefers-reduced-motion: no-preference)", () => {
        el.querySelectorAll<HTMLElement>("[data-slide-img], [data-slide-detail]").forEach((frame) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: frame, start: "top 88%", once: true } });
          tl.fromTo(frame, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "power4.inOut" }).from(
            frame.querySelector("[data-img]"),
            { scale: 1.25, duration: 2, ease: "expo.out" },
            0.15,
          );
        });
      });

      // The heading rises as the section arrives, before the strip pins.
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const head = splitMasked(el.querySelector<HTMLElement>("[data-work-title]")!, "lines");
        gsap.from(head.lines, { yPercent: HIDDEN, duration: 1.4, stagger: 0.09, scrollTrigger: { trigger: el, start: "top 70%", once: true } });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="work" aria-labelledby="work-title" data-tone="ink" className="relative overflow-hidden motion-safe:min-[900px]:h-svh">
      <div data-track className="flex h-full flex-col gap-24 py-[var(--section)] will-change-transform motion-safe:min-[900px]:w-max motion-safe:min-[900px]:flex-row motion-safe:min-[900px]:items-center motion-safe:min-[900px]:gap-[8vw] motion-safe:min-[900px]:py-0 motion-safe:min-[900px]:pr-[8vw]">
        {/* Intro panel */}
        <div className="wrap shrink-0 motion-safe:min-[900px]:w-[38vw] motion-safe:min-[900px]:max-w-none motion-safe:min-[900px]:pr-0">
          <h2 id="work-title" data-work-title className="display-l">
            Rooms we&rsquo;ve made, one door at a time.
          </h2>
          <p className="lead mt-8 max-w-[38ch] text-fg-2">
            {site.stats.projects}+ homes and workplaces so far. Here are four we keep coming back to.
          </p>
          <p className="label mt-12 flex items-center gap-4 text-accent max-[899px]:hidden motion-reduce:hidden">
            Keep scrolling <span className="block h-px w-14 bg-current" />
          </p>
        </div>

        {projects.map((p, i) => (
          <article
            key={p.slug}
            aria-labelledby={`p-${p.slug}`}
            className="wrap grid shrink-0 gap-6 motion-safe:min-[900px]:w-auto motion-safe:min-[900px]:max-w-none motion-safe:min-[900px]:grid-cols-[auto_auto] motion-safe:min-[900px]:items-end motion-safe:min-[900px]:gap-x-10 motion-safe:min-[900px]:px-0"
          >
            <Link
              href={`/work/${p.slug}`}
              aria-label={`View ${p.name}`}
              data-slide-img
              data-cursor={p.name}
              className={`relative aspect-[4/3] w-full overflow-hidden motion-safe:min-[900px]:aspect-[5/4] ${i % 2 ? "motion-safe:min-[900px]:w-[calc(64svh*1.25)]" : "motion-safe:min-[900px]:w-[calc(74svh*1.25)]"}`}
            >
              <Media image={p.lead} sizes="(min-width: 900px) 60vw, 100vw" className="absolute inset-0" />
            </Link>

            <div className="flex flex-col gap-6 motion-safe:min-[900px]:w-[22vw] motion-safe:min-[900px]:max-w-[360px]">
              <div className="grid grid-cols-2 gap-3 motion-safe:min-[900px]:grid-cols-1">
                {p.details.slice(0, 2).map((d, k) => (
                  <div key={k} data-slide-detail className={`relative overflow-hidden ${k === 0 ? "aspect-[4/5]" : "aspect-[4/3]"} ${k === 1 ? "motion-safe:min-[900px]:hidden" : ""}`}>
                    <Media image={d} sizes="(min-width: 900px) 22vw, 50vw" className="absolute inset-0" />
                  </div>
                ))}
              </div>
              <div>
                <h3 id={`p-${p.slug}`} data-slide-name className="heading-2">
                  <Link href={`/work/${p.slug}`}>{p.name}</Link>
                </h3>
                <p className="mt-4 text-[0.98rem] leading-relaxed text-fg-2">{p.line}</p>
                <p className="label mt-5 text-accent">{p.kind}</p>
              </div>
            </div>
          </article>
        ))}

        {/* Close of the strip */}
        <div className="wrap shrink-0 motion-safe:min-[900px]:w-[30vw] motion-safe:min-[900px]:max-w-none motion-safe:min-[900px]:px-0">
          <p className="heading-2 max-w-[14ch]">Step inside the projects.</p>
          <Link href="/work" className="btn btn-line mt-10">
            Explore all work <ArrowUpRight />
          </Link>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-8 max-[899px]:hidden motion-reduce:hidden">
        <div className="wrap">
          <div className="h-px bg-line">
            <div data-progress className="h-px origin-left scale-x-0 bg-accent" />
          </div>
        </div>
      </div>
    </section>
  );
}

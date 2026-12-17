"use client";

import { useRef } from "react";
import { gsap, useGSAP, splitMasked, HIDDEN } from "@/lib/gsap";
import { media, notes, site } from "@/content/site";
import { Media } from "../Media";
import { ArrowUpRight } from "../Icons";

/**
 * Their strongest content: tips from site. Rows draw in line by line; on a
 * mouse, a photograph follows the pointer and changes with the row.
 * Each row opens their Instagram.
 */
export function Notes() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const rows = Array.from(el.querySelectorAll<HTMLElement>("[data-row]"));
      const list = el.querySelector<HTMLElement>("[data-list]")!;
      const preview = el.querySelector<HTMLElement>("[data-preview]")!;
      const shots = Array.from(preview.querySelectorAll<HTMLElement>("[data-shot]"));
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        rows.forEach((row) => {
          const line = row.querySelector<HTMLElement>("[data-line]")!;
          const text = row.querySelector<HTMLElement>("[data-row-text]")!;
          const arrow = row.querySelector<HTMLElement>(".arrow")!;
          const split = splitMasked(text, "lines");
          gsap
            .timeline({ scrollTrigger: { trigger: row, start: "top 92%", once: true } })
            .from(line, { scaleX: 0, duration: 1.4, ease: "expo.inOut" })
            .from(split.lines, { yPercent: HIDDEN, duration: 1.2, stagger: 0.08 }, 0.35)
            .from(arrow, { opacity: 0, x: -12, duration: 0.8 }, 0.6);
        });
      });

      mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        gsap.set(preview, { xPercent: -50, yPercent: -50, scale: 0.6, opacity: 0 });
        const x = gsap.quickTo(preview, "x", { duration: 0.7, ease: "power3" });
        const y = gsap.quickTo(preview, "y", { duration: 0.7, ease: "power3" });
        let current = -1;

        const move = (e: PointerEvent) => {
          x(e.clientX);
          y(e.clientY);
        };
        const show = (e: PointerEvent) => {
          gsap.set(preview, { x: e.clientX, y: e.clientY });
          gsap.to(preview, { scale: 1, opacity: 1, duration: 0.6, ease: "expo.out", overwrite: "auto" });
        };
        const hide = () => {
          gsap.to(preview, { scale: 0.6, opacity: 0, duration: 0.45, ease: "power3.in", overwrite: "auto" });
          current = -1;
        };
        const pick = (i: number) => {
          if (i === current) return;
          current = i;
          shots.forEach((s, k) => {
            if (k === i) {
              gsap.set(s, { zIndex: 2 });
              gsap.fromTo(s, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "expo.out" });
              gsap.fromTo(s.querySelector("[data-img]"), { scale: 1.25 }, { scale: 1, duration: 1, ease: "expo.out" });
            } else {
              gsap.set(s, { zIndex: 1 });
            }
          });
        };

        const enters = rows.map((row, i) => {
          const fn = () => pick(i);
          row.addEventListener("pointerenter", fn);
          return () => row.removeEventListener("pointerenter", fn);
        });
        list.addEventListener("pointermove", move);
        list.addEventListener("pointerenter", show);
        list.addEventListener("pointerleave", hide);

        return () => {
          enters.forEach((off) => off());
          list.removeEventListener("pointermove", move);
          list.removeEventListener("pointerenter", show);
          list.removeEventListener("pointerleave", hide);
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="notes" data-tone="paper" aria-labelledby="notes-title" className="relative py-[var(--section)]">
      <div className="wrap grid gap-16 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <h2 id="notes-title" data-split className="display-l">
            Notes from site.
          </h2>
          <p data-reveal className="lead mt-8 max-w-[36ch] text-fg-2">
            On Instagram we share what we learn on site: the small decisions that make a room feel expensive.
          </p>
          <a data-reveal href={site.instagram} target="_blank" rel="noreferrer" className="btn btn-accent mt-10">
            Follow along <ArrowUpRight />
          </a>
          <div data-clip data-parallax className="arch relative mt-16 aspect-[3/4] w-2/3 max-md:hidden">
            <Media image={media.pooja} sizes="20vw" bleed className="absolute inset-0" />
          </div>
        </div>

        <ul data-list className="relative z-10 md:col-span-7 md:col-start-6 md:self-start">
          {notes.map((n) => (
            <li key={n.title} data-row className="relative">
              <span aria-hidden data-line className="absolute inset-x-0 bottom-0 h-px origin-left bg-line" />
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-6 py-[clamp(1.4rem,2.4vw,2.1rem)]"
              >
                <span
                  data-row-text
                  className="font-serif text-[clamp(1.5rem,2.7vw,2.35rem)] leading-tight tracking-[-0.015em] transition-[transform,color] duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-3 group-hover:text-accent"
                >
                  {n.title}
                </span>
                <ArrowUpRight className="shrink-0 text-fg-3 transition-[transform,color] duration-700 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Follows the pointer over the list (fine pointers only). */}
      <div
        aria-hidden
        data-preview
        className="pointer-events-none fixed left-0 top-0 z-0 hidden aspect-[4/5] w-[min(19vw,280px)] overflow-hidden opacity-0 [@media(pointer:fine)]:block"
      >
        {notes.map((n) => (
          <div key={n.title} data-shot className="absolute inset-0">
            <Media image={n.image} sizes="280px" className="absolute inset-0" />
          </div>
        ))}
      </div>
    </section>
  );
}

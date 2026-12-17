"use client";

import { useRef } from "react";
import { gsap, useGSAP, splitMasked, HIDDEN } from "@/lib/gsap";
import { media, site } from "@/content/site";
import { Media } from "../Media";
import { ArrowUpRight, WhatsApp } from "../Icons";

/**
 * The close, and the hero in reverse: the studio arrives filling the screen and
 * folds back into its arch as the section scrolls into place; the invitation
 * then settles beside it. Nothing pins.
 */
export function Invitation() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const stage = el.querySelector<HTMLElement>("[data-stage]")!;
      const win = stage.querySelector<HTMLElement>("[data-window]")!;
      const img = win.querySelector<HTMLElement>("[data-img]")!;
      const veil = stage.querySelector<HTMLElement>("[data-veil]")!;
      const caption = el.querySelector<HTMLElement>("[data-caption]")!;
      const title = el.querySelector<HTMLElement>("[data-title]")!;
      const after = el.querySelectorAll<HTMLElement>("[data-after] > *");
      const mm = gsap.matchMedia();

      mm.add({ all: "all", wide: "(min-width: 900px)", reduce: "(prefers-reduced-motion: reduce)" }, (ctx) => {
        const { wide, reduce } = ctx.conditions!;
        if (reduce) {
          win.style.clipPath = "";
          return;
        }
        const words = splitMasked(title, "words");
        const s = { t: 0, r: 0, b: 0, l: 0, R: 0 };
        const arch = wide ? { t: 13, r: 6, b: 8, l: 56, R: 19 } : { t: 11, r: 10, b: 46, l: 10, R: 40 };
        const paint = () => {
          win.style.clipPath = `inset(${s.t}% ${s.r}% ${s.b}% ${s.l}% round ${s.R}vw ${s.R}vw 0vw 0vw)`;
        };
        paint();

        // The room folds into its arch while the section rises into place.
        gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: stage, start: "top 80%", end: "top top", scrub: true } })
          .fromTo(s, { t: 0, r: 0, b: 0, l: 0, R: 0 }, { ...arch, ease: "power1.inOut", onUpdate: paint }, 0)
          .fromTo(img, { scale: 1.12 }, { scale: 1 }, 0)
          .fromTo(veil, { opacity: 1 }, { opacity: 0 }, 0.3);

        // Then the words, once, on their own clock.
        gsap.set(words.words, { yPercent: HIDDEN });
        gsap.to(words.words, {
          yPercent: 0,
          duration: 1.2,
          stagger: 0.05,
          scrollTrigger: { trigger: title, start: "top 80%", toggleActions: "play none none reverse" },
        });
        gsap.from(caption, { opacity: 0, y: 10, duration: 1, scrollTrigger: { trigger: caption, start: "top 95%", once: true } });
        after.forEach((n, i) =>
          gsap.from(n, { opacity: 0, y: 24, duration: 1.1, delay: wide ? i * 0.1 : 0, scrollTrigger: { trigger: n, start: "top 92%", once: true } }),
        );

        return () => {
          win.style.clipPath = "";
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="contact" data-tone="ink" aria-labelledby="contact-title" className="inv-section relative">
      <div data-stage className="inv-stage">
        <div data-window className="absolute inset-0 z-[1]">
          <Media image={media.studio} sizes="100vw" className="absolute inset-0" />
          <div
            data-veil
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(27,24,22,0.78)_0%,rgba(27,24,22,0.35)_65%,rgba(27,24,22,0.2)_100%)]"
          />
        </div>

        <div className="inv-head">
          <div className="wrap">
            <h2 id="contact-title" data-title className="display-l max-w-[12ch] text-balance text-paper">
              Let&rsquo;s make your home feel like yours.
            </h2>
          </div>
        </div>

        <p data-caption className="inv-caption text-sm text-fg-3">
          Our studio in Thane.
        </p>
      </div>

      <div className="inv-after">
        <div data-after className="wrap py-[clamp(3rem,8vw,5rem)] min-[900px]:max-w-[1440px] min-[900px]:py-0 min-[900px]:[&>*]:max-w-[44%]">
          <p className="lead max-w-[44ch] text-fg-2">
            Tell us about your space, your plans and your budget. Message us on WhatsApp, write to us, or come and see the studio in Thane.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={site.whatsapp} target="_blank" rel="noreferrer" className="btn btn-solid">
              <WhatsApp /> WhatsApp us
            </a>
            <a href={`mailto:${site.email}`} className="btn btn-line">
              Email the studio <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

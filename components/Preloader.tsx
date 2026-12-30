"use client";

import { useRef } from "react";
import { gsap, useGSAP, finishIntro, prefersReducedMotion } from "@/lib/gsap";
import { Monogram } from "./Monogram";

/**
 * The curtain: the lattice ring draws itself, the wordmark tracks in from wide
 * spacing, then the ink panel lifts off the hero. Under 2s; any key or click skips it.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      if (prefersReducedMotion() || document.documentElement.dataset.intro === "done") {
        el.style.display = "none";
        finishIntro();
        return;
      }

      const strokes = el.querySelectorAll<SVGGeometryElement>("[data-ring] *");
      strokes.forEach((s) => {
        const len = s.getTotalLength();
        gsap.set(s, { strokeDasharray: len, strokeDashoffset: len });
      });

      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.to(strokes, { strokeDashoffset: 0, duration: 1.2, stagger: 0.012, ease: "power2.inOut" }, 0)
        .from("[data-mono-h]", { opacity: 0, filter: "blur(8px)", scale: 0.9, duration: 1 }, 0.35)
        .fromTo("[data-word]", { opacity: 0, letterSpacing: "0.9em", filter: "blur(4px)" }, { opacity: 1, letterSpacing: "0.32em", filter: "blur(0px)", duration: 1.3 }, 0.3)
        .to("[data-pre-inner]", { opacity: 0, y: -24, duration: 0.6, ease: "power2.in" }, 1.55)
        .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.05, ease: "power4.inOut", onStart: finishIntro }, 1.75)
        .set(el, { display: "none" });

      const skip = () => tl.progress(1);
      window.addEventListener("keydown", skip, { once: true });
      el.addEventListener("click", skip, { once: true });
      return () => window.removeEventListener("keydown", skip);
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className="preloader fixed inset-0 z-[70] grid place-items-center bg-ink-deep text-clay-light"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      aria-hidden="true"
    >
      <div data-pre-inner className="flex flex-col items-center gap-7">
        <div className="relative size-24">
          <Monogram className="absolute inset-0 size-full [&_text]:opacity-0" />
          <span data-mono-h className="absolute inset-0 grid place-items-center pb-1 font-serif text-[2.35rem] leading-none">
            H
          </span>
        </div>
        <span data-word className="label text-paper" style={{ letterSpacing: "0.32em" }}>
          House of Design
        </span>
      </div>
    </div>
  );
}

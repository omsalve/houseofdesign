"use client";

import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger, onIntro } from "@/lib/gsap";
import { site } from "@/content/site";
import { Monogram } from "./Monogram";

const nav = [
  { href: "#studio", label: "Studio" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#notes", label: "Notes" },
];

/**
 * Light over the dark hero, then a paper bar once the page turns light.
 * Hides while reading down, returns on the way up.
 */
export function Header() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      gsap.set(el, { yPercent: -100, opacity: 0 });
      const off = onIntro(() => gsap.to(el, { yPercent: 0, opacity: 1, duration: 1.2, delay: 0.5 }));

      // Active from the first light section to the end of the page, so a jump
      // (anchor link, refresh mid-page) can never skip past the whole range.
      // Element, not "#studio": selector strings resolve inside this component's scope.
      const solid = ScrollTrigger.create({
        trigger: document.getElementById("studio"),
        start: "top 80px",
        end: "max",
        toggleClass: { targets: el, className: "is-solid" },
      });

      let shown = true;
      const hide = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate(self) {
          const past = self.scroll() > window.innerHeight * 0.9;
          const want = !past || self.direction < 0;
          if (want !== shown) {
            shown = want;
            gsap.to(el, { yPercent: want ? 0 : -100, duration: 0.7, ease: want ? "expo.out" : "power3.in" });
          }
        },
      });

      return () => {
        off();
        solid.kill();
        hide.kill();
      };
    },
    { scope: root },
  );

  return (
    <header
      ref={root}
      className="group fixed inset-x-0 top-0 z-50 border-b border-transparent text-fg transition-[background-color,border-color,backdrop-filter] duration-700 [&.is-solid]:border-line [&.is-solid]:bg-tone/85 [&.is-solid]:backdrop-blur-md"
    >
      <div className="wrap flex h-[4.75rem] items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3" aria-label={`${site.name}, back to top`}>
          <Monogram className="size-9 text-accent" />
          <span className="label tracking-[0.32em] max-sm:hidden">{site.name}</span>
        </a>
        <nav aria-label="Primary" className="max-md:hidden">
          <ul className="flex items-center gap-9">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="label link-draw">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#contact" className="btn btn-line min-h-11 px-5">
          Start a project
        </a>
      </div>
    </header>
  );
}

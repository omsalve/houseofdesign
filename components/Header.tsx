"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP, ScrollTrigger, onIntro } from "@/lib/gsap";
import { navigation, site } from "@/content/site";
import { Monogram } from "./Monogram";

/**
 * Light over the dark hero, then a paper bar once the page turns light.
 * Hides while reading down, returns on the way up.
 */
export function Header({ interior = false, active }: { interior?: boolean; active?: string }) {
  const root = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      if (interior || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        el.classList.add("is-solid");
        return;
      }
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
          const want = !past || self.direction < 0 || !!menu.current?.open || el.contains(document.activeElement);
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
      className={`group fixed inset-x-0 top-0 z-50 border-b border-transparent text-fg transition-[background-color,border-color,backdrop-filter] duration-700 focus-within:translate-y-0! [&.is-solid]:border-line [&.is-solid]:bg-tone/90 [&.is-solid]:backdrop-blur-md ${interior ? "is-solid" : ""}`}
    >
      <div className="wrap flex h-[4.75rem] items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-3" aria-label={`${site.name}, home`}>
          <Monogram className="size-9 text-accent" />
          <span className="label tracking-[0.32em] max-sm:hidden">{site.name}</span>
        </Link>
        <nav aria-label="Primary" className="max-md:hidden">
          <ul className="flex items-center gap-9">
            {navigation.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={active === n.href ? "page" : undefined}
                  className="label link-draw aria-[current=page]:text-accent"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/contact" className="btn btn-line ml-auto min-h-11 px-5 md:ml-0">
          Start a project
        </Link>
        <details
          ref={menu}
          className="mobile-nav md:hidden"
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false;
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape" && menu.current?.open) {
              menu.current.open = false;
              menu.current.querySelector("summary")?.focus();
            }
          }}
        >
          <summary className="label cursor-pointer list-none p-3">Menu</summary>
          <nav aria-label="Mobile" className="absolute inset-x-0 top-full border-y border-line bg-tone px-[var(--gutter)] py-4 shadow-md">
            {navigation.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => {
                  if (menu.current) menu.current.open = false;
                }}
                aria-current={active === n.href ? "page" : undefined}
                className="block border-b border-line py-3 font-serif text-2xl last:border-0"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}

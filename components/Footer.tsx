"use client";

import { useRef } from "react";
import { gsap, useGSAP, splitMasked, HIDDEN } from "@/lib/gsap";
import { site } from "@/content/site";
import { Monogram } from "./Monogram";

const links = [
  { href: "#studio", label: "Studio" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#notes", label: "Notes" },
  { href: "#contact", label: "Contact" },
];

/** The footer rises out from under the page; the name sets itself letter by letter along the bottom. */
export function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const inner = el.querySelector<HTMLElement>("[data-footer-inner]")!;
      const mark = el.querySelector<HTMLElement>("[data-wordmark]")!;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const chars = splitMasked(mark, "chars").chars;
        gsap.fromTo(inner, { y: -80 }, { y: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 30%", scrub: true } });
        gsap.fromTo(
          chars,
          { yPercent: HIDDEN },
          { yPercent: 0, ease: "power2.out", stagger: 0.04, scrollTrigger: { trigger: mark, start: "top bottom", end: "bottom bottom", scrub: true } },
        );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <footer ref={root} data-tone="deep" className="relative overflow-hidden text-fg-2">
      <div data-footer-inner>
        <div className="wrap grid gap-14 pb-16 pt-24 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Monogram className="size-16 text-accent" />
            <p className="mt-8 max-w-[20ch] font-serif text-[clamp(1.6rem,2.4vw,2.1rem)] leading-tight text-fg">
              Affordable luxury, designed by two best friends.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-2 md:col-start-7">
            <p className="label text-accent">Explore</p>
            <ul className="mt-5 space-y-3">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="link-draw">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="label text-accent">Contact</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a href={`mailto:${site.email}`} className="link-draw break-all">
                  {site.email}
                </a>
              </li>
              <li>
                <a href={site.phoneHref} className="link-draw">
                  {site.phoneDisplay}
                </a>
              </li>
              <li>{site.studioCity}</li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="label text-accent">Follow</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a href={site.instagram} target="_blank" rel="noreferrer" className="link-draw">
                  Instagram
                </a>
              </li>
              <li>
                <a href={site.threads} target="_blank" rel="noreferrer" className="link-draw">
                  Threads
                </a>
              </li>
              {site.founders.map((f) => (
                <li key={f.handle}>
                  <a href={`https://www.instagram.com/${f.handle}/`} target="_blank" rel="noreferrer" className="link-draw">
                    {f.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="wrap flex flex-wrap justify-between gap-4 border-t border-line py-7 text-xs text-fg-3">
          <p>© 2026 {site.legalName}</p>
          <p>{site.cities.join(" · ")}</p>
        </div>
      </div>

      <p
        aria-hidden
        data-wordmark
        className="whitespace-nowrap px-[var(--gutter)] pb-[3.5vw] text-center font-serif text-[15.2vw] leading-[1.08] tracking-[-0.045em] text-fg"
      >
        House of Design
      </p>
    </footer>
  );
}

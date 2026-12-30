"use client";

import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger, splitMasked, HIDDEN, prefersReducedMotion, type SplitText } from "@/lib/gsap";

/**
 * Page-wide motion, rendered last so its triggers are created after every pinned scene.
 *
 * Tone: each section declares data-tone (ink, paper, stone, clay, deep). When a
 * section's top reaches 55% of the viewport, html[data-tone] changes and the
 * registered colour properties in globals.css blend the whole page into it.
 *
 * Declarative hooks for the quieter moments between scenes:
 *   data-split     heading lines rise out of a mask
 *   data-reveal    focus in: blur 8px → 0, rise, fade (the questionnaire's grammar)
 *   data-clip      frame wipes open from the bottom, photo settles from 1.22×
 *   data-parallax  photo drifts inside its frame (needs Media bleed)
 * Content is visible without JS; GSAP sets the hidden start states.
 */
export function PageMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    const html = document.documentElement;
    const page = marker.current?.closest<HTMLElement>("[data-page]");
    if (!page) return;
    const q = (s: string) => Array.from(page.querySelectorAll<HTMLElement>(s));
    const toned = q("[data-tone]");
    const setTone = (t?: string) => {
      if (t && html.dataset.tone !== t) html.dataset.tone = t;
    };
    const toneTriggers = toned.map((sec, i) =>
      ScrollTrigger.create({
        trigger: sec,
        start: i === 0 ? "top top" : "top 55%",
        onEnter: () => setTone(sec.dataset.tone),
        onLeaveBack: () => setTone((toned[i - 1] ?? sec).dataset.tone),
      }),
    );
    // After a refresh or a mid-page reload, take the tone of the last section already reached.
    const syncTone = () => {
      const y = window.scrollY;
      let tone = toned[0]?.dataset.tone;
      toneTriggers.forEach((st, i) => {
        if (y >= st.start) tone = toned[i].dataset.tone;
      });
      setTone(tone);
    };

    if (!prefersReducedMotion()) {
      q("[data-split]").forEach((el) => {
        splitMasked(el, "lines", {
          autoSplit: true,
          onSplit: (self: SplitText) =>
            gsap.from(self.lines, {
              yPercent: HIDDEN,
              duration: 1.4,
              stagger: 0.09,
              scrollTrigger: { trigger: el, start: "top 86%", once: true },
            }),
        });
      });

      const reveals = q("[data-reveal]");
      if (reveals.length) gsap.set(reveals, { opacity: 0, y: 28, filter: "blur(8px)" });
      ScrollTrigger.batch(reveals, {
        start: "top 90%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.2, stagger: 0.1, overwrite: true }),
      });

      q("[data-clip]").forEach((frame) => {
        const img = frame.querySelector("[data-img]");
        const tl = gsap.timeline({ scrollTrigger: { trigger: frame, start: "top 88%", once: true } });
        tl.fromTo(frame, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "power4.inOut" });
        if (img) tl.from(img, { scale: 1.22, duration: 2.2, ease: "expo.out" }, 0.15);
      });

      q("[data-parallax]").forEach((frame) => {
        const img = frame.querySelector("[data-img]");
        if (!img) return;
        gsap.fromTo(
          img,
          { yPercent: -6 },
          { yPercent: 6, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
    }

    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    syncTone();
    ScrollTrigger.addEventListener("refresh", syncTone);

    // Filtering the archive, opening a process step or preparing a brief moves the footer.
    const main = page.querySelector("main");
    const resize = new ResizeObserver(() => ScrollTrigger.refresh());
    if (main && page.classList.contains("editorial")) resize.observe(main);

    return () => {
      resize.disconnect();
      ScrollTrigger.removeEventListener("refresh", syncTone);
      delete html.dataset.tone;
    };
  });

  return <span hidden ref={marker} />;
}

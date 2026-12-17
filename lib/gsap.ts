"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/** One motion grammar for the whole site: things focus in, settling on an exponential ease. */
gsap.defaults({ ease: "expo.out", duration: 1.1 });

export const EASE = {
  out: "expo.out",
  inOut: "power4.inOut",
} as const;

/**
 * Split text for a masked rise. The masks get a class (.split-*-mask in globals.css)
 * that pads the clip box, so ascenders and descenders (the y in "luxury") are never cut.
 * Start hidden pieces at yPercent HIDDEN, which clears the padded mask.
 */
export const HIDDEN = 130;
type SplitKind = "lines" | "words" | "chars";
const splitClass: Record<SplitKind, string> = { lines: "split-line", words: "split-word", chars: "split-char" };
export function splitMasked(target: gsap.DOMTarget, kind: SplitKind, vars: Omit<Partial<SplitText.Vars>, "type" | "mask"> = {}) {
  return SplitText.create(target, { ...vars, type: kind, mask: kind, [`${kind}Class`]: splitClass[kind] });
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The preloader hands over to the hero once. Anything that must wait for the
 * curtain (the hero entrance) subscribes here; late subscribers run immediately.
 */
let introDone = false;
const waiting = new Set<() => void>();

export function onIntro(cb: () => void) {
  if (introDone) {
    cb();
    return () => {};
  }
  waiting.add(cb);
  return () => waiting.delete(cb);
}

export function finishIntro() {
  if (introDone) return;
  introDone = true;
  document.documentElement.dataset.intro = "done";
  window.dispatchEvent(new Event("hod:intro"));
  waiting.forEach((cb) => cb());
  waiting.clear();
}

export { gsap, ScrollTrigger, SplitText, useGSAP };

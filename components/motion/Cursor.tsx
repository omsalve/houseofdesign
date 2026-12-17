"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * A clay disc that follows the pointer and names the project under it.
 * The system cursor stays visible. Fine pointers only.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = ref.current!;
    if (prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) {
      el.style.display = "none";
      return;
    }
    const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "expo.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "expo.out" });
    let current: Element | null = null;

    const move = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
      const target = (e.target as Element | null)?.closest?.("[data-cursor]") ?? null;
      if (target !== current) {
        current = target;
        if (target) el.textContent = target.getAttribute("data-cursor");
        gsap.to(el, { scale: target ? 1 : 0, duration: target ? 0.7 : 0.4, ease: target ? "expo.out" : "power3.in" });
      }
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  });

  return <div ref={ref} className="cursor" aria-hidden="true" />;
}

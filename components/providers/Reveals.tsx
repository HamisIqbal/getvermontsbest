"use client";

import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";

/**
 * The page's one quiet, shared motion: anything marked [data-reveal]
 * fades and rises once as it enters. Rendered last so section pins exist first.
 */
export function Reveals() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, { opacity: 1, y: 0, duration: 1.1, stagger: 0.09, ease: "power3.out", overwrite: true }),
      });
    });
    return () => mm.revert();
  });
  return null;
}

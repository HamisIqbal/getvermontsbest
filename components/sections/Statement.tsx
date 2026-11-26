"use client";

import { useRef } from "react";
import { STATEMENT } from "@/content/site";
import { Seal } from "@/components/brand/Seal";
import { gsap, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap";

export function Statement() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Signature: the statement darkens word by word with the scroll.
        const split = SplitText.create("[data-statement]", { type: "words" });
        gsap.fromTo(
          split.words,
          { opacity: 0.14 },
          {
            opacity: 1,
            stagger: 0.12,
            ease: "none",
            scrollTrigger: { trigger: "[data-statement]", start: "top 80%", end: "bottom 45%", scrub: true },
          },
        );
        // Ambient: the seal ring turns slowly as the page moves.
        gsap.to("[data-seal-ring]", {
          rotate: 140,
          svgOrigin: "100 100",
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 1 },
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-tallow pb-28 pt-24 md:pb-40 md:pt-32">
      <div className="shell grid grid-cols-12 items-center gap-x-6 gap-y-14">
        <div className="col-span-12 flex justify-start md:col-span-4 md:justify-center">
          <Seal className="w-40 text-pine md:w-56 lg:w-64" />
        </div>
        <div className="col-span-12 md:col-span-8">
          <h2 data-statement className="max-w-[14ch] font-display text-[clamp(3rem,7.2vw,7rem)] leading-[0.95] tracking-[-0.025em] text-pine">
            {STATEMENT.title}
          </h2>
          <p data-reveal className="eyebrow mt-8 text-base text-ochre md:text-lg">
            {STATEMENT.body}
          </p>
          <p data-reveal className="mt-6 max-w-[46ch] text-lg leading-relaxed text-ink/70">
            {STATEMENT.support}
          </p>
        </div>
      </div>
    </section>
  );
}

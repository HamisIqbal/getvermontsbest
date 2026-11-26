"use client";

import { useRef } from "react";
import { FOUNDER, STORE } from "@/content/site";
import { Button, Arrow } from "@/components/ui/Button";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

export function Founder() {
  const root = useRef<HTMLElement>(null);

  // Signature: the timeline rule grows with the scroll.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-rule]",
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-timeline]", start: "top 75%", end: "bottom 60%", scrub: true } },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="story" className="relative bg-tallow py-28 md:py-40">
      <div className="shell grid grid-cols-12 gap-x-6 gap-y-16">
        <div className="col-span-12 lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p data-reveal className="eyebrow text-ochre">Our story</p>
            <h2 data-reveal className="mt-5 font-display text-[clamp(2.6rem,5vw,4.8rem)] leading-[0.98] tracking-[-0.02em] text-pine">
              From Manhattan to Killington.
            </h2>
            <p data-reveal className="mt-8 max-w-[36ch] text-lg leading-relaxed text-ink/70">
              James Sherman is a certified Israeli Krav Maga instructor and wellness entrepreneur based in Killington, Vermont.
            </p>
          </div>
        </div>

        <ol data-timeline className="relative col-span-12 lg:col-span-6 lg:col-start-7">
          <span aria-hidden className="absolute bottom-2 left-[0.3125rem] top-2 w-px bg-pine/15" />
          <span aria-hidden data-rule className="absolute bottom-2 left-[0.3125rem] top-2 w-px origin-top bg-ochre" />
          {FOUNDER.timeline.map((t) => (
            <li key={t.place} data-reveal className="relative pb-14 pl-12 last:pb-0">
              <span aria-hidden className="absolute left-0 top-[0.55rem] h-[0.6875rem] w-[0.6875rem] rounded-full border border-ochre bg-tallow" />
              <h3 className="font-stamp text-[2.4rem] font-bold leading-none text-pine">{t.place}</h3>
              <p className="mt-3 max-w-[44ch] text-lg leading-relaxed text-ink/70">{t.text}</p>
            </li>
          ))}
        </ol>

        <div className="col-span-12 mt-10 border-t border-pine/15 pt-16 md:mt-20 md:pt-24">
          <div className="grid grid-cols-12 items-end gap-x-6 gap-y-10">
            <p data-reveal className="col-span-12 font-display text-[clamp(2.2rem,4.6vw,4.4rem)] leading-[1.02] tracking-[-0.02em] text-pine md:col-span-9">
              {FOUNDER.pull}
            </p>
            <div data-reveal className="col-span-12 md:col-span-3 md:justify-self-end">
              <Button href={`${STORE}/pages/contact`} variant="pine">
                Get in touch <Arrow />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

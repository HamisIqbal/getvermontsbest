"use client";

import Image from "next/image";
import { useRef } from "react";
import { HERO } from "@/content/site";
import { FAR_MOUNTAIN, MID_RIDGE, RidgeLayer, pineRowPath } from "@/components/brand/Ridgeline";
import { Button, Arrow } from "@/components/ui/Button";
import { gsap, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap";

const NEAR_PINES = pineRowPath({ seed: 7, base: 330, minH: 70, maxH: 150, gap: 34 });
const MID_PINES = pineRowPath({ seed: 3, base: 300, minH: 40, maxH: 90, gap: 26 });

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const split = SplitText.create("[data-hero-title] .line", { type: "words", mask: "words" });
        gsap
          .timeline({ delay: 0.15 })
          .from(split.words, { yPercent: 110, duration: 1.3, stagger: 0.08, ease: "expo.out" })
          .from("[data-arch]", { clipPath: "inset(100% 0 0 0)", duration: 1.5, ease: "expo.inOut" }, 0)
          .from("[data-arch] img", { scale: 1.25, duration: 2, ease: "expo.out" }, 0.3)
          .to("[data-hero-fade]", { opacity: 1, duration: 1, stagger: 0.1 }, 0.7)
          .from("[data-layer]", { yPercent: 18, duration: 1.8, stagger: 0.08, ease: "expo.out" }, 0.1);

        // Scroll: layers drift at their own depths as the hero leaves.
        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-layer='far']", { yPercent: -16, ease: "none", scrollTrigger: st });
        gsap.to("[data-layer='mid']", { yPercent: -9, ease: "none", scrollTrigger: st });
        gsap.to("[data-arch-wrap]", { yPercent: -14, ease: "none", scrollTrigger: st });
        gsap.to("[data-hero-copy]", { yPercent: -22, opacity: 0.2, ease: "none", scrollTrigger: st });

        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-pine text-tallow">
      {/* Layered landscape */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[58%] min-h-[22rem]">
        <RidgeLayer d={FAR_MOUNTAIN} className="absolute inset-0 h-full w-full text-forest" />
      </div>

      <div className="shell relative grid flex-1 grid-cols-12 items-center gap-x-6 pb-[18vh] pt-28 lg:pb-[14vh]">
        <div data-hero-copy className="col-span-12 lg:col-span-7">
          <p data-hero-fade className="eyebrow text-tallow/60">{HERO.eyebrow}</p>
          <h1 data-hero-title className="mt-6 font-display text-[clamp(3.4rem,8.6vw,8.75rem)] leading-[0.92] tracking-[-0.025em]">
            {HERO.title.map((t) => (
              <span key={t} className="line block">
                {t}
              </span>
            ))}
          </h1>
          <p data-hero-fade className="mt-8 max-w-[34ch] text-lg leading-relaxed text-tallow/75">
            {HERO.body}
          </p>
          <div data-hero-fade className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button href="#shop" variant="gold" magnetic>
              {HERO.cta} <Arrow />
            </Button>
            <a href="#why-tallow" className="group inline-flex items-center gap-2 text-[0.95rem] font-medium text-tallow/85 hover:text-tallow">
              Why tallow?
              <span className="h-px w-6 bg-current transition-all duration-500 group-hover:w-10" />
            </a>
          </div>
        </div>

        <div data-arch-wrap className="col-span-12 mt-14 flex justify-center lg:col-span-5 lg:mt-0 lg:justify-end">
          <div className="relative w-[min(78vw,22rem)] lg:w-[min(100%,24rem)]">
            <div aria-hidden className="absolute -inset-3 rounded-[999px_999px_0.6rem_0.6rem] border border-tallow/20" />
            <div data-arch className="arch relative aspect-[577/860] bg-forest">
              <Image
                src="/media/hero-jar.webp"
                alt="Jar of Vermont's Best Healthy Skin Moisturizer with a wooden bowl of whipped tallow and olives, pine forest behind"
                fill
                priority
                sizes="(min-width: 1024px) 24rem, 78vw"
                className="object-cover object-[50%_70%]"
              />
            </div>
            <p data-hero-fade className="eyebrow absolute -right-9 top-1/2 hidden origin-center -translate-y-1/2 rotate-90 whitespace-nowrap text-[0.65rem] text-tallow/45 xl:block">
              Net wt 2 oz (57 g) · Made in USA
            </p>
          </div>
        </div>
      </div>

      {/* Foreground ridges sit over the arch base; the nearest row melts into the next section. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[30vh] min-h-[11rem]">
        <RidgeLayer d={MID_RIDGE} className="absolute inset-0 h-full w-full text-moss/70" />
        <div data-layer="far" className="absolute inset-0">
          <RidgeLayer d={MID_PINES} className="absolute inset-0 h-full w-full text-forest" />
        </div>
        <div data-layer="mid" className="absolute inset-0 translate-y-[6%]">
          <RidgeLayer d={NEAR_PINES} className="absolute inset-0 h-full w-full text-tallow" />
        </div>
      </div>
    </section>
  );
}

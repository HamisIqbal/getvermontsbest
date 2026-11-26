"use client";

import { useRef } from "react";
import { REASONS } from "@/content/site";
import { ReasonIcon } from "@/components/brand/Icons";
import { gsap, useGSAP, MOTION_OK, DESKTOP } from "@/lib/gsap";

// Trail up the mountain: waypoints in the same 0..400 x 0..300 space as the outline.
const MOUNTAIN = "M0 300L70 232L112 250L176 150L214 182L262 74L300 112L340 60L400 300Z";
const TRAIL = "M44 292C90 284 110 262 132 246C160 228 150 206 182 190C214 176 222 160 236 138C252 116 270 118 286 104C300 92 318 80 336 66";
const WAYPOINTS: [number, number][] = [
  [44, 292],
  [132, 246],
  [182, 190],
  [236, 138],
  [336, 66],
];

const pad = (n: number) => String(n).padStart(2, "0");

export function Reasons() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop: the page's one pinned sequence.
      mm.add(`${MOTION_OK} and ${DESKTOP}`, () => {
        const panels = gsap.utils.toArray<HTMLElement>("[data-panel]");
        const dots = gsap.utils.toArray<SVGCircleElement>("[data-waypoint]");
        gsap.set(panels.slice(1), { autoAlpha: 0, yPercent: 30 });
        gsap.set(dots.slice(1), { attr: { r: 3 }, fill: "var(--color-tallow)" });
        gsap.set("[data-trail]", { drawSVG: "0%" });

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut", duration: 1 },
          scrollTrigger: {
            trigger: "[data-pin]",
            start: "top top",
            end: () => `+=${window.innerHeight * 3.2}`,
            pin: true,
            scrub: 0.8,
            snap: { snapTo: "labels", duration: { min: 0.2, max: 0.6 }, ease: "power2.inOut" },
            invalidateOnRefresh: true,
          },
        });

        tl.addLabel("r0");
        panels.forEach((panel, i) => {
          if (i === 0) return;
          const at = `r${i - 1}+=0.2`;
          tl.to(panels[i - 1], { autoAlpha: 0, yPercent: -30 }, at)
            .to(panel, { autoAlpha: 1, yPercent: 0 }, at)
            .to("[data-trail]", { drawSVG: `${(i / (panels.length - 1)) * 100}%`, ease: "none" }, at)
            .to(dots[i], { attr: { r: 6 }, fill: "var(--color-ochre)", duration: 0.4 }, `${at}+=0.6`)
            .fromTo(panel.querySelectorAll("[data-draw]"), { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.8 }, `${at}+=0.3`)
            .addLabel(`r${i}`);
        });
        tl.to({}, { duration: 0.3 });
      });

      // Mobile and tablet: a quiet stack, icons draw as rows enter.
      mm.add(`${MOTION_OK} and (max-width: 1023px)`, () => {
        gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row) => {
          gsap.from(row.querySelectorAll("[data-draw]"), {
            drawSVG: "0%",
            duration: 1.2,
            scrollTrigger: { trigger: row, start: "top 85%", once: true },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="why-tallow" className="relative bg-tallow">
      {/* Desktop pinned stage */}
      <div data-pin className="hidden h-[100svh] lg:block motion-reduce:lg:hidden">
        <div className="shell grid h-full grid-cols-12 items-center gap-x-6">
          <div className="col-span-5">
            <p className="eyebrow text-ochre">Why tallow</p>
            <h2 className="mt-5 font-display text-[clamp(2.6rem,4.4vw,4.6rem)] leading-[1] tracking-[-0.02em] text-pine">
              5 reasons your skin needs tallow, not lotion.
            </h2>
            <svg viewBox="0 0 400 300" className="mt-12 w-full max-w-[26rem] text-pine" aria-hidden>
              <path d={MOUNTAIN} fill="currentColor" opacity="0.06" />
              <path d={MOUNTAIN} fill="none" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
              <path d={TRAIL} fill="none" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1.5" strokeDasharray="2 6" strokeLinecap="round" />
              <path data-trail d={TRAIL} fill="none" stroke="var(--color-ochre)" strokeWidth="2" strokeLinecap="round" />
              {WAYPOINTS.map(([x, y], i) => (
                <circle key={i} data-waypoint cx={x} cy={y} r={i === 0 ? 6 : 3} fill={i === 0 ? "var(--color-ochre)" : "var(--color-tallow)"} stroke="var(--color-ochre)" strokeWidth="1.5" />
              ))}
            </svg>
          </div>

          <div className="relative col-span-6 col-start-7 h-[22rem]">
            {REASONS.map((r, i) => (
              <article key={r.title} data-panel className={`absolute inset-0 flex flex-col justify-center ${i > 0 ? "invisible opacity-0" : ""}`}>
                <div className="flex items-center gap-6">
                  <span className="font-stamp text-[7.5rem] font-bold leading-none text-ochre">{pad(i + 1)}</span>
                  <ReasonIcon name={r.icon} className="h-14 w-14 text-pine" />
                </div>
                <h3 className="mt-6 max-w-[16ch] font-display text-[clamp(2.4rem,3.8vw,3.8rem)] leading-[1.02] tracking-[-0.015em] text-pine">
                  {r.title}
                </h3>
                <p className="eyebrow mt-8 text-stone">
                  {pad(i + 1)} / {pad(REASONS.length)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile and tablet stack */}
      <div className="shell py-24 lg:hidden motion-reduce:lg:block">
        <p className="eyebrow text-ochre">Why tallow</p>
        <h2 className="mt-5 max-w-[16ch] font-display text-[clamp(2.4rem,8vw,3.6rem)] leading-[1] tracking-[-0.02em] text-pine">
          5 reasons your skin needs tallow, not lotion.
        </h2>
        <ol className="mt-14 border-t border-pine/15">
          {REASONS.map((r, i) => (
            <li key={r.title} data-row className="flex items-center gap-5 border-b border-pine/15 py-7">
              <span className="font-stamp w-12 text-4xl font-bold text-ochre">{pad(i + 1)}</span>
              <h3 className="flex-1 font-display text-2xl leading-tight text-pine">{r.title}</h3>
              <ReasonIcon name={r.icon} className="h-10 w-10 shrink-0 text-pine" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

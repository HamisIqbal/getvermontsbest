"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { USES } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";

const pad = (n: number) => String(n).padStart(2, "0");

export function Uses() {
  const root = useRef<HTMLElement>(null);
  const float = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  // Signature: on fine pointers an arch image follows the cursor over the list.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(hover: hover) and (pointer: fine)", () => {
        const el = float.current!;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const d = reduce ? 0 : 0.6;
        const x = gsap.quickTo(el, "x", { duration: d, ease: "power3.out" });
        const y = gsap.quickTo(el, "y", { duration: d, ease: "power3.out" });
        const list = root.current!.querySelector<HTMLElement>("[data-uses]")!;
        const move = (e: PointerEvent) => {
          const r = list.getBoundingClientRect();
          x(e.clientX - r.left);
          y(e.clientY - r.top);
        };
        list.addEventListener("pointermove", move);
        return () => list.removeEventListener("pointermove", move);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-tallow pb-28 md:pb-40">
      <div className="shell">
        <div className="grid grid-cols-12 items-end gap-x-6 gap-y-6 border-t border-pine/15 pt-20 md:pt-28">
          <h2 data-reveal className="col-span-12 font-display text-[clamp(2.6rem,5.4vw,5.2rem)] leading-[0.98] tracking-[-0.02em] text-pine md:col-span-7">
            For the whole family.
          </h2>
          <p data-reveal className="col-span-12 max-w-[30ch] text-lg text-ink/70 md:col-span-4 md:col-start-9">
            Simple enough for sensitive skin. One jar for every member of the family.
          </p>
        </div>

        <div data-uses className="relative mt-14" onPointerLeave={() => setActive(null)}>
          <ul>
            {USES.map((u, i) => (
              <li
                key={u.label}
                data-reveal
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                className="group flex items-center gap-6 border-b border-pine/15 py-6 md:py-8"
              >
                <span className="eyebrow w-8 text-stone">{pad(i + 1)}</span>
                <span
                  className={`flex-1 font-display text-[clamp(2.2rem,6vw,5.5rem)] leading-none tracking-[-0.02em] transition-[color,transform] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                    active === null || active === i ? "text-pine" : "text-pine/25"
                  } ${active === i ? "md:translate-x-4" : ""}`}
                >
                  {u.label}
                </span>
                {/* Touch and small screens: a static thumbnail instead of the floating image. */}
                <span className="arch relative h-20 w-16 shrink-0 bg-cream [@media(hover:hover)_and_(pointer:fine)]:hidden">
                  <Image src={u.image} alt="" fill sizes="64px" className="object-cover" />
                </span>
              </li>
            ))}
          </ul>

          <div
            ref={float}
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 z-10 hidden [@media(hover:hover)_and_(pointer:fine)]:block"
          >
            <div
              className={`arch relative -ml-[7.5rem] -mt-[10rem] h-[20rem] w-[15rem] bg-cream shadow-[0_30px_60px_-20px_rgba(18,41,31,0.35)] transition-[opacity,transform] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                active === null ? "scale-90 opacity-0" : "scale-100 opacity-100"
              }`}
            >
              {USES.map((u, i) => (
                <Image
                  key={u.label}
                  src={u.image}
                  alt=""
                  fill
                  sizes="240px"
                  className={`object-cover transition-opacity duration-500 ${active === i ? "opacity-100" : "opacity-0"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

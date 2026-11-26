"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { VITAMINS } from "@/content/site";

export function Vitamins() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const next = e.key === "Home" ? 0 : e.key === "End" ? VITAMINS.length - 1 : (active + dir + VITAMINS.length) % VITAMINS.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  const v = VITAMINS[active];

  return (
    <section className="relative overflow-hidden bg-pine py-28 text-tallow md:py-40">
      <div className="shell grid grid-cols-12 items-center gap-x-6 gap-y-16">
        <div className="col-span-12 lg:col-span-5">
          <div data-reveal className="arch relative mx-auto aspect-[690/721] w-[min(80vw,26rem)] bg-forest lg:mx-0">
            <Image
              src="/media/swipe.webp"
              alt="A swipe of tallow moisturizer being rubbed into the back of a hand"
              fill
              sizes="(min-width: 1024px) 26rem, 80vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <p data-reveal className="eyebrow text-tallow/55">Vitamins A, D, E &amp; K, naturally</p>
          <h2 data-reveal className="mt-5 font-display text-[clamp(2.6rem,5.4vw,5.2rem)] leading-[0.98] tracking-[-0.02em]">
            Absorbed, not just applied.
          </h2>

          <div data-reveal role="tablist" aria-label="Vitamins in tallow" onKeyDown={onKey} className="mt-14 flex items-end gap-2 border-b border-tallow/15 sm:gap-6">
            {VITAMINS.map((x, i) => {
              const on = i === active;
              return (
                <button
                  key={x.letter}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  id={`vit-tab-${x.letter}`}
                  aria-selected={on}
                  aria-controls="vit-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  className={`relative flex-1 pb-4 text-left font-stamp text-[clamp(4.5rem,11vw,8.5rem)] font-bold leading-[0.8] transition-colors duration-500 ${
                    on ? "text-gold" : "text-tallow/20 hover:text-tallow/45"
                  }`}
                >
                  {x.letter}
                  <span className={`absolute inset-x-0 -bottom-px h-0.5 origin-left bg-gold transition-transform duration-500 ${on ? "scale-x-100" : "scale-x-0"}`} />
                </button>
              );
            })}
          </div>

          <div id="vit-panel" role="tabpanel" aria-labelledby={`vit-tab-${v.letter}`} className="relative mt-8 min-h-[6.5rem]" aria-live="polite">
            <div key={v.letter} className="animate-[vit-in_.6s_cubic-bezier(.22,1,.36,1)]">
              <p className="eyebrow text-tallow/55">{v.name}</p>
              <p className="mt-3 font-display text-[clamp(1.7rem,2.6vw,2.4rem)] leading-tight">{v.benefit}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

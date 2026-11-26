"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { PRODUCTS, STORE, type FormulaId } from "@/content/site";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/components/cart/CartProvider";
import { QtyStepper } from "@/components/ui/QtyStepper";
import { Button, Arrow } from "@/components/ui/Button";
import { gsap, MOTION_OK } from "@/lib/gsap";

export function Shop() {
  const { add, open } = useCart();
  const [formula, setFormula] = useState<FormulaId>("olive");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const jar = useRef<HTMLDivElement>(null);
  const product = PRODUCTS.find((p) => p.id === formula)!;

  const onAdd = () => {
    add(formula, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);

    const target = document.querySelector<HTMLElement>("[data-cart-target]");
    const from = jar.current?.getBoundingClientRect();
    const to = target?.getBoundingClientRect();
    const motion = window.matchMedia(MOTION_OK).matches;
    // Only fly to the cart when the header is actually on screen.
    if (!motion || !from || !to || to.bottom <= 0) {
      window.setTimeout(open, 250);
      return;
    }

    const dot = document.createElement("div");
    dot.className = "pointer-events-none fixed z-[80] h-10 w-8 rounded-t-full bg-ochre";
    Object.assign(dot.style, { left: `${from.left + from.width / 2 - 16}px`, top: `${from.top + from.height / 2 - 20}px` });
    document.body.appendChild(dot);
    gsap
      .timeline({ onComplete: () => (dot.remove(), open()) })
      .to(dot, {
        x: to.left + to.width / 2 - (from.left + from.width / 2),
        duration: 0.8,
        ease: "power2.inOut",
      })
      .to(dot, { y: to.top + to.height / 2 - (from.top + from.height / 2), duration: 0.8, ease: "back.in(1.4)" }, 0)
      .to(dot, { scale: 0.3, opacity: 0.4, duration: 0.8, ease: "power1.in" }, 0);
  };

  return (
    <section id="shop" className="relative scroll-mt-0 bg-cream py-28 md:py-40">
      <div className="shell grid grid-cols-12 items-center gap-x-6 gap-y-14">
        <div className="col-span-12 lg:col-span-5">
          <div ref={jar} data-reveal className="relative mx-auto w-[min(82vw,26rem)] lg:mx-0">
            <div className="arch relative aspect-[535/734] bg-tallow">
              <Image
                src="/media/jar-stone.webp"
                alt="Open-lid jar of Vermont's Best Healthy Skin tallow moisturizer on a stone ledge"
                fill
                sizes="(min-width: 1024px) 26rem, 82vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-x-6 bottom-6 flex items-center gap-3 rounded-full bg-cream/90 px-4 py-2.5 backdrop-blur-sm">
              <span className="h-2.5 w-2.5 rounded-full transition-colors duration-500" style={{ background: product.accent }} aria-hidden />
              <span key={product.id} className="animate-[vit-in_.5s_cubic-bezier(.22,1,.36,1)] text-sm font-medium text-pine">
                {product.name}
              </span>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <p data-reveal className="eyebrow text-ochre">Vermont&rsquo;s Best Tallow Skin Moisturizer</p>
          <h2 data-reveal className="mt-5 font-display text-[clamp(2.6rem,5vw,4.8rem)] leading-[0.98] tracking-[-0.02em] text-pine">
            Two formulas. One honest jar.
          </h2>

          <fieldset data-reveal className="mt-12">
            <legend className="eyebrow mb-4 text-stone">Choose your formula</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {PRODUCTS.map((p) => {
                const on = p.id === formula;
                return (
                  <label
                    key={p.id}
                    className={`relative cursor-pointer rounded-2xl border p-5 transition-colors duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold ${
                      on ? "border-pine bg-tallow" : "border-pine/15 hover:border-pine/40"
                    }`}
                  >
                    <input type="radio" name="formula" value={p.id} checked={on} onChange={() => setFormula(p.id)} className="sr-only" />
                    <span className="flex items-start justify-between gap-3">
                      <span className="font-display text-xl leading-snug text-pine">{p.name}</span>
                      <span
                        aria-hidden
                        className={`mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full border transition-colors ${on ? "border-pine bg-pine" : "border-pine/30"}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full bg-tallow transition-transform ${on ? "scale-100" : "scale-0"}`} />
                      </span>
                    </span>
                    <span className="mt-3 flex flex-wrap gap-1.5">
                      {p.ingredients.map((ing) => (
                        <span key={ing} className="rounded-full border border-pine/15 px-2.5 py-1 text-xs text-ink/70">
                          {ing}
                        </span>
                      ))}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div data-reveal className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-5">
            <p className="font-display text-4xl tabular-nums text-pine">{formatPrice(product.priceCents)}</p>
            <QtyStepper value={qty} onChange={(q) => setQty(Math.max(1, q))} label={product.name} min={1} />
            <Button variant="pine" onClick={onAdd} className="min-w-[12.5rem]" aria-live="polite">
              {added ? (
                <>
                  <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden>
                    <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Added to cart
                </>
              ) : (
                <>Add to cart</>
              )}
            </Button>
          </div>

          <p data-reveal className="eyebrow mt-10 text-stone">Net wt 2 oz (57 g) · Grass-fed tallow · Made in USA</p>
          <a data-reveal href={`${STORE}/collections/all`} className="group mt-5 inline-flex items-center gap-2 font-medium text-pine">
            View all products <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}

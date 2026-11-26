"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { PRODUCTS } from "@/content/site";
import { checkoutUrl } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { useCart } from "./CartProvider";
import { useLenis, scrollToId } from "@/components/providers/SmoothScroll";
import { Button, Arrow } from "@/components/ui/Button";
import { QtyStepper } from "@/components/ui/QtyStepper";

export function CartDrawer() {
  const { lines, isOpen, close, setQty, remove, subtotal, count } = useCart();
  const lenis = useLenis();
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    returnTo.current = document.activeElement as HTMLElement | null;
    lenis?.stop();
    const t = window.setTimeout(() => closeBtn.current?.focus(), 60);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab" || !panel.current) return;
      const f = panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])');
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      lenis?.start();
      returnTo.current?.focus?.();
    };
  }, [isOpen, close, lenis]);

  return (
    <div className={`fixed inset-0 z-[70] ${isOpen ? "" : "pointer-events-none"}`} aria-hidden={!isOpen} inert={!isOpen}>
      <div
        className={`absolute inset-0 bg-pine/45 backdrop-blur-[2px] transition-opacity duration-500 ${isOpen ? "opacity-100" : "opacity-0"}`}
        onClick={close}
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className={`absolute right-0 top-0 flex h-full w-full max-w-[26rem] flex-col bg-cream transition-[transform,box-shadow] duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${
          isOpen ? "translate-x-0 shadow-[-20px_0_60px_rgba(18,41,31,0.18)]" : "translate-x-full shadow-none"
        }`}
      >
        <div className="flex items-center justify-between border-b border-pine/10 px-6 py-5">
          <h2 id="cart-title" className="font-display text-2xl text-pine">
            Your cart <span className="font-sans text-base text-stone">({count})</span>
          </h2>
          <button ref={closeBtn} type="button" onClick={close} className="group -mr-2 grid h-10 w-10 place-items-center rounded-full text-pine" aria-label="Close cart">
            <svg viewBox="0 0 20 20" className="h-4 w-4 transition-transform duration-500 group-hover:rotate-90" aria-hidden>
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center gap-6 px-6">
            <p className="font-display text-3xl leading-tight text-pine">Your cart is empty.</p>
            <Button
              variant="pine"
              onClick={() => {
                close();
                window.setTimeout(() => scrollToId(lenis, "shop"), 350);
              }}
            >
              Shop the formulas <Arrow />
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-pine/10 overflow-y-auto px-6" data-lenis-prevent>
              {lines.map((l) => {
                const p = PRODUCTS.find((x) => x.id === l.id)!;
                return (
                  <li key={l.id} className="flex gap-4 py-5">
                    <div className="arch relative h-24 w-[4.5rem] shrink-0 bg-tallow">
                      <Image src="/media/jar-stone.webp" alt="" fill sizes="72px" className="object-cover" />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <p className="eyebrow text-[0.68rem] text-stone">Tallow Skin Moisturizer · 2 oz</p>
                      <p className="mt-1 font-display text-lg leading-snug text-pine">{p.name}</p>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <QtyStepper value={l.qty} onChange={(q) => setQty(l.id, q)} label={p.name} size="sm" />
                        <div className="text-right">
                          <p className="font-medium tabular-nums text-pine">{formatPrice(p.priceCents * l.qty)}</p>
                          <button type="button" onClick={() => remove(l.id)} className="text-sm text-stone underline-offset-4 hover:text-pine hover:underline">
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="border-t border-pine/10 px-6 pb-7 pt-5">
              <div className="flex items-baseline justify-between">
                <span className="text-pine">Subtotal</span>
                <span className="font-display text-2xl tabular-nums text-pine">{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-1 text-sm text-stone">Shipping calculated at checkout.</p>
              <Button href={checkoutUrl(lines, PRODUCTS)} target="_blank" rel="noopener noreferrer" variant="pine" className="mt-5 w-full">
                Checkout <Arrow />
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

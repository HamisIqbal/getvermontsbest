"use client";

import { useEffect, useRef, useState } from "react";
import { NAV } from "@/content/site";
import { PeakMark } from "@/components/brand/PeakMark";
import { useCart } from "@/components/cart/CartProvider";
import { useLenis } from "@/components/providers/SmoothScroll";
import { gsap } from "@/lib/gsap";

export function Header() {
  const { count, bump, open } = useCart();
  const lenis = useLenis();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const countRef = useRef<HTMLSpanElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setSolid(y > window.innerHeight * 0.75);
      setHidden(y > 240 && y > last + 2);
      if (y < last - 2) setHidden(false);
      last = y;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!bump || !countRef.current) return;
    gsap.fromTo(countRef.current, { scale: 1.6 }, { scale: 1, duration: 0.6, ease: "back.out(3)" });
  }, [bump]);

  useEffect(() => {
    if (menu) lenis?.stop();
    else lenis?.start();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menu) {
        setMenu(false);
        menuBtn.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu, lenis]);

  const onDark = !solid && !menu ? true : menu;
  const tone = onDark ? "text-tallow" : "text-pine";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
        hidden && !menu ? "-translate-y-full" : "translate-y-0"
      } ${solid && !menu ? "bg-tallow/85 shadow-[0_1px_0_rgba(18,41,31,0.08)] backdrop-blur-md" : "bg-transparent"}`}
    >
      <div className={`shell flex h-[4.5rem] items-center justify-between ${tone} transition-colors duration-500`}>
        <a href="#top" className="flex items-center gap-3" aria-label="Vermont's Best, back to top" onClick={() => setMenu(false)}>
          <PeakMark className="h-7 w-auto" />
          <span className="font-display text-[1.2rem] leading-none tracking-[-0.01em]">Vermont&rsquo;s Best</span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="group relative py-2 text-[0.92rem] font-medium">
              {item.label}
              <span className="absolute inset-x-0 bottom-1 h-px origin-right scale-x-0 bg-current transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={open}
            data-cart-target
            className="flex items-center gap-2.5 rounded-full px-3 py-2 text-[0.92rem] font-medium"
            aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
          >
            <span>Cart</span>
            <span
              ref={countRef}
              className={`grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-[0.75rem] font-semibold tabular-nums ${
                onDark ? "bg-tallow text-pine" : "bg-pine text-tallow"
              }`}
            >
              {count}
            </span>
          </button>
          <button
            ref={menuBtn}
            type="button"
            className="relative h-10 w-10 lg:hidden"
            aria-expanded={menu}
            aria-controls="mobile-menu"
            aria-label={menu ? "Close menu" : "Open menu"}
            onClick={() => setMenu((m) => !m)}
          >
            <span className={`absolute left-2.5 right-2.5 h-px bg-current transition-transform duration-500 ${menu ? "top-1/2 rotate-45" : "top-[42%]"}`} />
            <span className={`absolute left-2.5 right-2.5 h-px bg-current transition-transform duration-500 ${menu ? "top-1/2 -rotate-45" : "top-[58%]"}`} />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`fixed inset-0 -z-10 flex flex-col bg-pine pt-28 transition-[clip-path] duration-700 ease-[cubic-bezier(.22,1,.36,1)] lg:hidden ${
          menu ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
        aria-hidden={!menu}
        inert={!menu}
      >
        <nav aria-label="Mobile" className="shell flex flex-col">
          {NAV.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenu(false)}
              className={`border-b border-tallow/10 py-5 font-display text-[2.5rem] leading-none text-tallow transition-[opacity,transform] duration-700 ${
                menu ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: menu ? `${120 + i * 70}ms` : "0ms" }}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <p className="eyebrow shell mt-auto pb-10 text-tallow/50">Small-batch · Killington, Vermont</p>
      </div>
    </header>
  );
}

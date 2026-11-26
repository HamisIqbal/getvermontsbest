"use client";

import { useRef, type ComponentProps, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type Variant = "gold" | "pine" | "light";

const STYLES: Record<Variant, { base: string; fill: string; hoverText: string }> = {
  gold: { base: "bg-gold text-pine", fill: "bg-tallow", hoverText: "group-hover:text-pine" },
  pine: { base: "bg-pine text-tallow", fill: "bg-gold", hoverText: "group-hover:text-pine" },
  light: { base: "bg-tallow text-pine", fill: "bg-gold", hoverText: "group-hover:text-pine" },
};

type Common = { variant?: Variant; magnetic?: boolean; children: ReactNode; className?: string };
type AsLink = Common & { href: string } & Omit<ComponentProps<"a">, "className" | "children">;
type AsButton = Common & { href?: undefined } & Omit<ComponentProps<"button">, "className" | "children">;

/**
 * Pill button with a fill that sweeps in from the left on hover.
 * `magnetic` makes it lean toward the cursor on fine pointers.
 */
export function Button(props: AsLink | AsButton) {
  const { variant = "pine", magnetic = false, children, className = "", ...rest } = props;
  const ref = useRef<HTMLElement>(null);
  const s = STYLES[variant];

  useGSAP(
    () => {
      const el = ref.current;
      if (!magnetic || !el) return;
      const mm = gsap.matchMedia();
      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
        const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          x((e.clientX - (r.left + r.width / 2)) * 0.22);
          y((e.clientY - (r.top + r.height / 2)) * 0.32);
        };
        const leave = () => {
          x(0);
          y(0);
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        return () => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        };
      });
      return () => mm.revert();
    },
    { dependencies: [magnetic] },
  );

  const cls = `group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-7 py-4 text-[0.95rem] font-semibold tracking-[0.01em] transition-colors duration-500 ${s.base} ${className}`;
  const inner = (
    <>
      <span
        aria-hidden
        className={`absolute inset-0 origin-left scale-x-0 rounded-full transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100 ${s.fill}`}
      />
      <span className={`relative inline-flex items-center gap-3 transition-colors duration-300 ${s.hoverText}`}>{children}</span>
    </>
  );

  if ("href" in rest && typeof rest.href === "string") {
    return (
      <a ref={ref as React.Ref<HTMLAnchorElement>} className={cls} {...(rest as ComponentProps<"a">)}>
        {inner}
      </a>
    );
  }
  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} className={cls} {...(rest as ComponentProps<"button">)}>
      {inner}
    </button>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 ${className}`} aria-hidden>
      <path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

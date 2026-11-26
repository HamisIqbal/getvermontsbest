"use client";

import Image from "next/image";
import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { PROOF } from "@/content/site";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

function List({ title, points, tone }: { title: string; points: string[]; tone: "before" | "after" }) {
  return (
    <div data-reveal>
      <p className={`eyebrow ${tone === "after" ? "text-ochre" : "text-stone"}`}>{tone === "after" ? "After" : "Before"}</p>
      <h3 className="mt-3 font-display text-3xl leading-tight text-pine">{title}</h3>
      <ul className="mt-6 space-y-3 text-ink/75">
        {points.map((p) => (
          <li key={p} className="flex items-center gap-3">
            <span aria-hidden className={`h-px w-4 ${tone === "after" ? "bg-ochre" : "bg-stone/60"}`} />
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Proof() {
  const root = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);
  const state = useRef({ v: 50 });

  const fromPointer = useCallback((clientX: number) => {
    const r = frame.current!.getBoundingClientRect();
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  }, []);

  // Signature: a one-time nudge that shows the divider can move.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.timeline({ scrollTrigger: { trigger: frame.current, start: "top 70%", once: true } })
          .to(state.current, { v: 72, duration: 0.9, ease: "power2.inOut", onUpdate: () => setPos(state.current.v) })
          .to(state.current, { v: 50, duration: 1, ease: "power2.inOut", onUpdate: () => setPos(state.current.v) });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    gsap.killTweensOf(state.current);
    e.currentTarget.setPointerCapture(e.pointerId);
    fromPointer(e.clientX);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => dragging.current && fromPointer(e.clientX);
  const onUp = () => (dragging.current = false);
  const onKey = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 20 : 5;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") setPos((p) => Math.max(0, p - step));
    else if (e.key === "ArrowRight" || e.key === "ArrowUp") setPos((p) => Math.min(100, p + step));
    else if (e.key === "Home") setPos(0);
    else if (e.key === "End") setPos(100);
    else return;
    e.preventDefault();
  };

  return (
    <section ref={root} className="relative bg-tallow py-28 md:py-40">
      <div className="shell">
        <div className="max-w-3xl">
          <p data-reveal className="eyebrow text-ochre">Real ingredients. Real comfort.</p>
          <h2 data-reveal className="mt-5 font-display text-[clamp(2.6rem,5.4vw,5.2rem)] leading-[0.98] tracking-[-0.02em] text-pine">
            Dry, rough hands. Soft hands.
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-12 items-center gap-x-6 gap-y-12">
          <div className="order-2 col-span-6 lg:order-1 lg:col-span-3">
            <List title={PROOF.before.title} points={PROOF.before.points} tone="before" />
          </div>

          <div className="order-1 col-span-12 lg:order-2 lg:col-span-6">
            <div
              ref={frame}
              data-reveal
              className="relative mx-auto aspect-[552/658] w-full max-w-[34rem] cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-md bg-cream"
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
            >
              <Image src="/media/hands-after.webp" alt="After: soft, moisturized hand beside the jar" fill sizes="(min-width: 1024px) 34rem, 92vw" className="pointer-events-none object-cover" />
              <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
                <Image src="/media/hands-before.webp" alt="Before: dry, rough, cracked skin on the back of a hand" fill sizes="(min-width: 1024px) 34rem, 92vw" className="pointer-events-none object-cover" />
              </div>
              <span className="eyebrow pointer-events-none absolute left-4 top-4 rounded-full bg-cream/85 px-3 py-1.5 text-[0.68rem] text-pine backdrop-blur-sm">Before</span>
              <span className="eyebrow pointer-events-none absolute right-4 top-4 rounded-full bg-pine/85 px-3 py-1.5 text-[0.68rem] text-tallow backdrop-blur-sm">After</span>

              <div className="pointer-events-none absolute inset-y-0 w-px bg-cream" style={{ left: `${pos}%` }}>
                <div
                  role="slider"
                  tabIndex={0}
                  aria-label="Compare before and after"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(pos)}
                  aria-valuetext={`${Math.round(pos)}% before`}
                  onKeyDown={onKey}
                  className="pointer-events-auto absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-cream text-pine shadow-[0_6px_24px_rgba(18,41,31,0.25)]"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
                    <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="order-3 col-span-6 lg:col-span-3 lg:pl-6">
            <List title={PROOF.after.title} points={PROOF.after.points} tone="after" />
          </div>
        </div>
      </div>
    </section>
  );
}

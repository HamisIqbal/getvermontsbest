"use client";

import { useRef, useState, type FormEvent } from "react";
import { FOOTER_LINKS } from "@/content/site";
import { isValidEmail } from "@/lib/format";
import { RidgeLayer, pineRowPath } from "@/components/brand/Ridgeline";
import { useLenis } from "@/components/providers/SmoothScroll";
import { gsap, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap";

const FOOTER_PINES = pineRowPath({ seed: 11, base: 330, minH: 60, maxH: 130, gap: 30 });

function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "done">("idle");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    // Front-end only for this design sample: nothing is sent.
    setStatus(isValidEmail(email) ? "done" : "error");
  };

  if (status === "done") {
    return (
      <p role="status" className="animate-[vit-in_.6s_cubic-bezier(.22,1,.36,1)] font-display text-2xl text-tallow">
        Thank you. You&rsquo;re on the list.
      </p>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="w-full max-w-md">
      <label htmlFor="nl-email" className="sr-only">
        Email address
      </label>
      <div className={`flex items-center border-b transition-colors ${status === "error" ? "border-gold" : "border-tallow/30 focus-within:border-tallow"}`}>
        <input
          id="nl-email"
          type="email"
          autoComplete="email"
          placeholder="Your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          aria-invalid={status === "error"}
          aria-describedby={status === "error" ? "nl-error" : undefined}
          className="min-w-0 flex-1 bg-transparent py-4 text-lg text-tallow placeholder:text-tallow/40 focus:outline-none"
        />
        <button type="submit" className="group flex items-center gap-2 py-4 pl-4 font-medium text-tallow">
          Subscribe
          <svg viewBox="0 0 20 20" className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" aria-hidden>
            <path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      {status === "error" ? (
        <p id="nl-error" className="mt-3 text-sm text-gold">
          Please enter a valid email address.
        </p>
      ) : null}
    </form>
  );
}

export function Footer() {
  const root = useRef<HTMLElement>(null);
  const lenis = useLenis();

  // Signature: the wordmark letters rise into place.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const split = SplitText.create("[data-wordmark]", { type: "chars", mask: "chars" });
        gsap.from(split.chars, {
          yPercent: 105,
          duration: 1.2,
          stagger: 0.035,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-wordmark]", start: "top 95%", once: true },
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <footer ref={root} className="relative overflow-hidden bg-pine text-tallow">
      <div aria-hidden className="relative -mb-px h-[18vh] min-h-[8rem] bg-cream">
        <RidgeLayer d={FOOTER_PINES} className="absolute inset-0 h-full w-full text-pine" />
      </div>

      <div className="shell pb-10 pt-16 md:pt-20">
        <div className="grid grid-cols-12 gap-x-6 gap-y-14">
          <div className="col-span-12 lg:col-span-5">
            <p className="eyebrow text-tallow/50">Newsletter</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.4vw,3.2rem)] leading-[1.04] tracking-[-0.015em]">Field notes from Killington.</h2>
            <div className="mt-8">
              <Newsletter />
            </div>
          </div>

          <nav aria-label="Footer" className="col-span-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-7">
            {FOOTER_LINKS.map((col) => (
              <div key={col.title}>
                <p className="eyebrow text-tallow/45">{col.title}</p>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        {...(l.href.startsWith("http") && !l.href.includes("getvermontsbest") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="text-[0.95rem] text-tallow/80 transition-colors hover:text-tallow"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <p
          data-wordmark
          aria-hidden
          className="mt-24 select-none whitespace-nowrap text-center font-display text-[11.6vw] leading-[0.9] tracking-[-0.03em] text-tallow/95 md:mt-32"
        >
          Vermont&rsquo;s Best
        </p>

        <div className="mt-10 flex flex-col gap-4 border-t border-tallow/15 pt-6 text-sm text-tallow/55 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Get Vermont&rsquo;s Best · Small-batch crafted in Killington, Vermont · Made in USA</p>
          <button
            type="button"
            onClick={() => (lenis ? lenis.scrollTo(0, { duration: 1.8 }) : window.scrollTo({ top: 0, behavior: "smooth" }))}
            className="group inline-flex items-center gap-2 self-start text-tallow/80 hover:text-tallow md:self-auto"
          >
            Back to top
            <svg viewBox="0 0 20 20" className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-1" aria-hidden>
              <path d="M10 16V4M5 9l5-5 5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}

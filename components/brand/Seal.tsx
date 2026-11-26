import { PeakMark } from "./PeakMark";

const RING = "Vermont's Best · Exclusive single source Vermont · 100% Pure · ";

/** The client's round label, rebuilt as vector. The ring text group rotates; the emblem stays put. */
export function Seal({ className, ringClassName }: { className?: string; ringClassName?: string }) {
  return (
    <div className={`relative aspect-square ${className ?? ""}`}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <path id="seal-ring" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0" />
        </defs>
        <circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" strokeWidth="0.75" />
        <circle cx="100" cy="100" r="64" fill="none" stroke="currentColor" strokeWidth="0.75" />
        <g data-seal-ring className={ringClassName}>
          <text
            fill="currentColor"
            style={{ fontFamily: "var(--font-stamp)", fontVariationSettings: '"opsz" 72', fontWeight: 600 }}
            fontSize="12"
            letterSpacing="2.2"
          >
            <textPath href="#seal-ring">{RING.toUpperCase()}</textPath>
          </text>
        </g>
      </svg>
      <PeakMark className="absolute left-1/2 top-1/2 w-[34%] -translate-x-1/2 -translate-y-[58%]" />
      <span className="eyebrow absolute left-1/2 top-[62%] -translate-x-1/2 whitespace-nowrap text-[0.55rem] tracking-[0.3em] sm:text-[0.62rem]">
        Killington, VT
      </span>
    </div>
  );
}

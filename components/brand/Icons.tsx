// Line icons for the five reasons. Stroke-only so they can draw themselves.
const P: Record<string, string[]> = {
  drop: ["M24 6C18 15 12 21 12 28a12 12 0 0 0 24 0c0-7-6-13-12-22Z", "M18 29a6 6 0 0 0 6 6"],
  sun: ["M24 16a8 8 0 1 1 0 16a8 8 0 1 1 0-16Z", "M24 4v5M24 39v5M4 24h5M39 24h5M10 10l3.5 3.5M34.5 34.5L38 38M38 10l-3.5 3.5M13.5 34.5L10 38"],
  leaf: ["M10 38C10 20 22 10 40 9c0 18-11 29-28 29Z", "M10 38L28 20"],
  absorb: ["M24 6v18M17 17l7 7 7-7", "M8 32c4-3 8-3 12 0s8 3 12 0 8-3 8-3", "M8 40c4-3 8-3 12 0s8 3 12 0 8-3 8-3"],
  peak: ["M4 40L18 18l6 8 6-10 14 24Z", "M14 24l4-6 4 5"],
};

export function ReasonIcon({ name, className }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      {P[name]?.map((d) => (
        <path key={d} d={d} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" data-draw />
      ))}
    </svg>
  );
}

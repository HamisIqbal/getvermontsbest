// The dome-and-peak emblem from the center of the client's seal.
export function PeakMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 64 48" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <path d="M4 46V30a28 28 0 0 1 56 0v16" fill="none" stroke="currentColor" strokeWidth="2" />
      <path
        d="M8 46V31c3-2 7-5 11-7l6-5c2-2 4-5 7-6 2 0 4 2 6 4l5 5c3 3 7 5 13 8v16Z"
        fill="currentColor"
        opacity="0.55"
      />
      <path
        d="M8 46l4-9 2 3 3-7 3 6 2-3 3 6 3-4 3 5 4-6 3 4 3-5 3 6 3-3 3 5 4-7v9Z"
        fill="currentColor"
      />
    </svg>
  );
}

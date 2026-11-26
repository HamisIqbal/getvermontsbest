"use client";

import { MAX_QTY } from "@/lib/cart";

type Props = {
  value: number;
  onChange: (n: number) => void;
  label: string;
  size?: "sm" | "md";
  min?: number;
};

export function QtyStepper({ value, onChange, label, size = "md", min = 0 }: Props) {
  const h = size === "sm" ? "h-9" : "h-12";
  const w = size === "sm" ? "w-9" : "w-12";
  const btn = `grid ${h} ${w} place-items-center text-pine transition-colors hover:bg-pine/5 disabled:opacity-30 disabled:hover:bg-transparent`;
  return (
    <div className={`inline-flex items-center rounded-full border border-pine/20 ${h}`} role="group" aria-label={`Quantity, ${label}`}>
      <button type="button" className={`${btn} rounded-l-full`} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Decrease quantity">
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden><path d="M3 8h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
      </button>
      <span className="min-w-8 text-center font-medium tabular-nums text-pine" aria-live="polite">{value}</span>
      <button type="button" className={`${btn} rounded-r-full`} onClick={() => onChange(value + 1)} disabled={value >= MAX_QTY} aria-label="Increase quantity">
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden><path d="M3 8h10M8 3v10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
      </button>
    </div>
  );
}

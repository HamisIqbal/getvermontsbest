import { STORE, type FormulaId, type Product } from "@/content/site";

export type { FormulaId };
export type CartLine = { id: FormulaId; qty: number };

export type CartAction =
  | { type: "add"; id: FormulaId; qty: number }
  | { type: "set"; id: FormulaId; qty: number }
  | { type: "remove"; id: FormulaId }
  | { type: "clear" };

export const MAX_QTY = 10;
const IDS: readonly FormulaId[] = ["olive", "coconut"];

const clamp = (n: number) => Math.max(0, Math.min(MAX_QTY, Math.floor(n)));

export function cartReducer(state: CartLine[], action: CartAction): CartLine[] {
  switch (action.type) {
    case "clear":
      return [];
    case "remove":
      return state.filter((l) => l.id !== action.id);
    case "add": {
      const existing = state.find((l) => l.id === action.id);
      if (!existing) {
        const qty = clamp(action.qty);
        return qty > 0 ? [...state, { id: action.id, qty }] : state;
      }
      return state.map((l) => (l.id === action.id ? { ...l, qty: clamp(l.qty + action.qty) } : l));
    }
    case "set": {
      const qty = clamp(action.qty);
      if (qty === 0) return state.filter((l) => l.id !== action.id);
      return state.some((l) => l.id === action.id)
        ? state.map((l) => (l.id === action.id ? { ...l, qty } : l))
        : [...state, { id: action.id, qty }];
    }
  }
}

export function parseStoredCart(raw: string | null): CartLine[] {
  if (!raw) return [];
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(data)) return [];
  const out: CartLine[] = [];
  for (const item of data) {
    if (!item || typeof item !== "object") continue;
    const { id, qty } = item as { id: unknown; qty: unknown };
    if (!IDS.includes(id as FormulaId) || typeof qty !== "number" || !Number.isFinite(qty)) continue;
    const q = clamp(qty);
    if (q > 0 && !out.some((l) => l.id === id)) out.push({ id: id as FormulaId, qty: q });
  }
  return out;
}

export function subtotalCents(lines: CartLine[], products: Product[]): number {
  return lines.reduce((sum, l) => sum + (products.find((p) => p.id === l.id)?.priceCents ?? 0) * l.qty, 0);
}

export function checkoutUrl(lines: CartLine[], products: Product[]): string {
  const parts: string[] = [];
  for (const l of lines) {
    const vid = products.find((p) => p.id === l.id)?.variantId;
    if (!vid) return `${STORE}/collections/all`;
    parts.push(`${vid}:${l.qty}`);
  }
  return parts.length ? `${STORE}/cart/${parts.join(",")}` : `${STORE}/collections/all`;
}

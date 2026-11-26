import { describe, expect, it } from "vitest";
import {
  cartReducer,
  checkoutUrl,
  parseStoredCart,
  subtotalCents,
  type CartLine,
} from "@/lib/cart";
import { formatPrice, isValidEmail } from "@/lib/format";
import type { Product } from "@/content/site";

const products: Product[] = [
  { id: "olive", name: "Tallow & Olive Oil", priceCents: 2700, variantId: 111, handle: "olive-handle", ingredients: [], accent: "#000" },
  { id: "coconut", name: "Tallow, Olive Oil & Coconut", priceCents: 2700, variantId: 222, handle: "coconut-handle", ingredients: [], accent: "#000" },
];

describe("cartReducer", () => {
  it("adds a new line", () => {
    expect(cartReducer([], { type: "add", id: "olive", qty: 2 })).toEqual([{ id: "olive", qty: 2 }]);
  });

  it("merges quantities for the same formula", () => {
    const s: CartLine[] = [{ id: "olive", qty: 2 }];
    expect(cartReducer(s, { type: "add", id: "olive", qty: 3 })).toEqual([{ id: "olive", qty: 5 }]);
  });

  it("clamps quantity at 10", () => {
    const s: CartLine[] = [{ id: "olive", qty: 9 }];
    expect(cartReducer(s, { type: "add", id: "olive", qty: 5 })).toEqual([{ id: "olive", qty: 10 }]);
    expect(cartReducer(s, { type: "set", id: "olive", qty: 40 })).toEqual([{ id: "olive", qty: 10 }]);
  });

  it("set to 0 removes the line, remove empties it", () => {
    const s: CartLine[] = [{ id: "olive", qty: 2 }, { id: "coconut", qty: 1 }];
    expect(cartReducer(s, { type: "set", id: "olive", qty: 0 })).toEqual([{ id: "coconut", qty: 1 }]);
    expect(cartReducer([{ id: "olive", qty: 1 }], { type: "remove", id: "olive" })).toEqual([]);
  });

  it("clear empties the cart", () => {
    expect(cartReducer([{ id: "olive", qty: 1 }], { type: "clear" })).toEqual([]);
  });
});

describe("parseStoredCart", () => {
  it("returns [] for null and garbage", () => {
    expect(parseStoredCart(null)).toEqual([]);
    expect(parseStoredCart("garbage{")).toEqual([]);
    expect(parseStoredCart('{"a":1}')).toEqual([]);
  });

  it("drops unknown ids and bad quantities, clamps the rest", () => {
    const raw = JSON.stringify([
      { id: "olive", qty: 3 },
      { id: "lavender", qty: 1 },
      { id: "coconut", qty: "x" },
      { id: "coconut", qty: 99 },
    ]);
    expect(parseStoredCart(raw)).toEqual([
      { id: "olive", qty: 3 },
      { id: "coconut", qty: 10 },
    ]);
  });
});

describe("checkout + totals", () => {
  it("builds a Shopify cart permalink", () => {
    const lines: CartLine[] = [{ id: "olive", qty: 2 }, { id: "coconut", qty: 1 }];
    expect(checkoutUrl(lines, products)).toBe("https://getvermontsbest.com/cart/111:2,222:1");
  });

  it("falls back to the collection when a variant id is missing", () => {
    const missing = products.map((p) => (p.id === "coconut" ? { ...p, variantId: null } : p));
    expect(checkoutUrl([{ id: "coconut", qty: 1 }], missing)).toBe("https://getvermontsbest.com/collections/all");
  });

  it("sums the subtotal in cents", () => {
    expect(subtotalCents([{ id: "olive", qty: 2 }, { id: "coconut", qty: 1 }], products)).toBe(8100);
    expect(formatPrice(8100)).toBe("$81.00");
    expect(formatPrice(2700)).toBe("$27.00");
  });
});

describe("isValidEmail", () => {
  it("accepts a normal address and rejects blanks and fragments", () => {
    expect(isValidEmail("a@b.co")).toBe(true);
    expect(isValidEmail("  name@farm.vt.us ")).toBe(true);
    expect(isValidEmail("")).toBe(false);
    expect(isValidEmail("a@")).toBe(false);
    expect(isValidEmail("a b@c.com")).toBe(false);
  });
});

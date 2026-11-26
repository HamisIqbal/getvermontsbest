"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from "react";
import { cartReducer, parseStoredCart, subtotalCents, type CartLine, type FormulaId } from "@/lib/cart";
import { PRODUCTS } from "@/content/site";

const STORAGE_KEY = "vb-cart-v1";

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  /** Increments on every add, so the header can play a bump. */
  bump: number;
  add: (id: FormulaId, qty: number) => void;
  setQty: (id: FormulaId, qty: number) => void;
  remove: (id: FormulaId) => void;
  open: () => void;
  close: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, dispatch] = useReducer(cartReducer, []);
  const [isOpen, setOpen] = useState(false);
  const [bump, setBump] = useState(0);
  const loaded = useRef(false);

  useEffect(() => {
    const stored = parseStoredCart(window.localStorage.getItem(STORAGE_KEY));
    stored.forEach((l) => dispatch({ type: "set", id: l.id, qty: l.qty }));
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* storage full or blocked: the cart still works for this visit */
    }
  }, [lines]);

  const add = useCallback((id: FormulaId, qty: number) => {
    dispatch({ type: "add", id, qty });
    setBump((b) => b + 1);
  }, []);
  const setQty = useCallback((id: FormulaId, qty: number) => dispatch({ type: "set", id, qty }), []);
  const remove = useCallback((id: FormulaId) => dispatch({ type: "remove", id }), []);
  const open = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: subtotalCents(lines, PRODUCTS),
      isOpen,
      bump,
      add,
      setQty,
      remove,
      open,
      close,
    }),
    [lines, isOpen, bump, add, setQty, remove, open, close],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

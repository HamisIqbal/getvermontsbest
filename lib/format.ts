export const formatPrice = (cents: number) =>
  `$${(cents / 100).toFixed(2)}`;

export const isValidEmail = (s: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());

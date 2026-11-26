// All homepage copy, products and links live here.
// Copy is the client's own (getvermontsbest.com) unless marked NEW.
// Rule: no em dashes or en dashes anywhere (enforced by tests/copy.test.ts).

export const STORE = "https://getvermontsbest.com";

export type FormulaId = "olive" | "coconut";

export type Product = {
  id: FormulaId;
  name: string;
  priceCents: number;
  /** Shopify variant id for cart permalinks. null = unknown, checkout falls back to the collection. */
  variantId: number | null;
  handle: string;
  ingredients: string[];
  accent: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "olive",
    name: "Tallow & Olive Oil",
    priceCents: 2700,
    variantId: null,
    handle: "vermonts-best-tallow-skin-moisturizer-tallow-olive-oil-2-oz",
    ingredients: ["Grass-fed tallow", "Olive oil"],
    accent: "#6E7A3A",
  },
  {
    id: "coconut",
    name: "Tallow, Olive Oil & Coconut",
    priceCents: 2700,
    variantId: null,
    handle: "vermonts-best-tallow-skin-moisturizer-tallow-olive-oil-coconut-2-oz",
    ingredients: ["Grass-fed tallow", "Olive oil", "Coconut"],
    accent: "#B89B6A",
  },
];

export const productUrl = (p: Product) => `${STORE}/products/${p.handle}`;

export const NAV = [
  { label: "Shop", href: "#shop" },
  { label: "Why Tallow", href: "#why-tallow" },
  { label: "Our Story", href: "#story" },
  { label: "iTul", href: "#itul" },
];

export const HERO = {
  eyebrow: "Small-batch · Killington, Vermont",
  title: ["Want the", "healthiest", "skin?"],
  body: "Grass-fed tallow skin moisturizer, small-batch crafted in Vermont for every member of the family.",
  cta: "Shop Tallow Moisturizer",
};

export const STATEMENT = {
  title: "One jar. That's it.",
  body: "No shine. No scent. No nonsense.",
  support:
    "A grass-fed tallow formula that works with your skin's own oils. Simple, pure, effective, and made in the USA.",
};

export const REASONS = [
  { title: "Mimics your skin's own oils", icon: "drop" },
  { title: "Vitamins A, D, E & K, naturally", icon: "sun" },
  { title: "No synthetic fragrance", icon: "leaf" },
  { title: "Absorbs fully, no residue", icon: "absorb" },
  { title: "Small-batch crafted in Vermont", icon: "peak" },
] as const;

export const VITAMINS = [
  { letter: "A", name: "Vitamin A", benefit: "Skin renewal & repair" },
  { letter: "D", name: "Vitamin D", benefit: "Supports a healthy skin barrier" },
  { letter: "E", name: "Vitamin E", benefit: "Powerful antioxidant protection" },
  { letter: "K", name: "Vitamin K", benefit: "Soothes & promotes even skin tone" },
];

export const PROOF = {
  before: { title: "Dry, rough hands", points: ["Dry & rough", "Flaky skin", "Tight & uncomfortable", "Cracks & redness"] },
  after: { title: "Soft hands", points: ["Deeply moisturized", "Soft & smooth", "Nourished skin", "Healthy, natural glow"] },
};

export const USES = [
  { label: "Face", image: "/media/face.webp", alt: "Woman with eyes closed touching her moisturized cheek" },
  { label: "Hands", image: "/media/hands-after.webp", alt: "Soft hand with a dab of tallow moisturizer beside the jar" },
  { label: "After shaving", image: "/media/jar-stone.webp", alt: "Open jar of Vermont's Best tallow moisturizer on stone" },
  { label: "Sensitive skin", image: "/media/swipe.webp", alt: "Tallow moisturizer being rubbed into the back of a hand" },
];

export const FOUNDER = {
  // Facts from the client's About page.
  timeline: [
    { place: "Boston", text: "International Relations at Boston University. Linebacker on the football team, and rugby." },
    { place: "Manhattan", text: "Investment banking managing director, then founder of James Sherman Krav Maga." },
    { place: "Krav Maga", text: "Training since 2005, instructing since 2007. IKMA certified Israeli Krav Maga instructor." },
    { place: "Killington", text: "Vermont's Best Health & Tallow Co. Single-source tallow, small batches, honest skin care." },
  ],
  pull: "Are you sick and tired of what ails you?",
};

export const SOCIAL = {
  youtube: "https://www.youtube.com/@vermontsbestjamessherman",
  youtubeHandle: "@vermontsbestjamessherman",
  instagram: "https://www.instagram.com/killingtonstyle/",
  linkedin: "https://www.linkedin.com/in/james-sherman-vermonts-best",
};

export const FOOTER_LINKS = [
  {
    title: "Shop",
    links: [
      { label: "Tallow & Olive Oil", href: `${STORE}/products/${PRODUCTS[0].handle}` },
      { label: "Tallow, Olive Oil & Coconut", href: `${STORE}/products/${PRODUCTS[1].handle}` },
      { label: "All products", href: `${STORE}/collections/all` },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: `${STORE}/pages/about` },
      { label: "Contact", href: `${STORE}/pages/contact` },
    ],
  },
  {
    title: "Policies",
    links: [
      { label: "Privacy policy", href: `${STORE}/policies/privacy-policy` },
      { label: "Refund policy", href: `${STORE}/policies/refund-policy` },
      { label: "Terms of service", href: `${STORE}/policies/terms-of-service` },
      { label: "Shipping policy", href: `${STORE}/policies/shipping-policy` },
      { label: "Legal notice", href: `${STORE}/policies/legal-notice` },
    ],
  },
  {
    title: "Follow",
    links: [
      { label: "YouTube", href: SOCIAL.youtube },
      { label: "Instagram", href: SOCIAL.instagram },
      { label: "LinkedIn", href: SOCIAL.linkedin },
    ],
  },
];

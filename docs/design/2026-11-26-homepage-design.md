# Vermont's Best: Homepage Redesign (Design Sample)

Date: 2026-11-26
Status: Approved 2026-11-26, with the direction "do not make the overall design busy"

## 0. Restraint rules (added at approval, override anything below)

- One idea per section. Each section has at most one signature motion; everything else is a quiet fade/rise reveal that plays once.
- Generous whitespace. Section padding is large, and copy blocks stay narrow (~38ch for statements, ~60ch for body).
- At most one gold accent per screen. Gold is for the primary CTA and key numerals only.
- Ornaments are sparse. Label details appear in the hero and footer only, not on every section.
- Only one pinned sequence on the whole page (the 5 reasons).
- Cut for calm: the intro loader, the ingredient marquee, pointer parallax in the hero, and the horizontal founder timeline (now a simple vertical list that reveals in place).
- Grain overlay is barely perceptible (opacity ≤ 0.05).

## 1. Intent

A homepage-only redesign of getvermontsbest.com. It serves as a pitch sample that shows the client what a modern, premium version of their brand looks like. The page runs from the header to the footer, is fully interactive, and uses scroll-driven animation. It is built from scratch and does not iterate on the current Shopify theme.

Success means the client recognizes their own brand (the colors, the mountain, the seal, their own words) but sees it presented at a level well above their current site.

## 2. Goals, non-goals, anti-goals

**Goals**
- Rebuild the homepage, header to footer, with a distinctive art direction based on the brand.
- Scroll-triggered motion, pinned sequences, and button and hover micro-interactions.
- A working mock cart: add, change quantity, remove, a drawer with subtotal, and hand-off to the real Shopify checkout.
- Fully responsive from 375px to 1920px. Accessible, with a reduced-motion fallback.
- Deployed to a Vercel preview URL that can be shared with the client.

**Non-goals**
- Any page other than the homepage.
- Real Storefront API, accounts, CMS, or a newsletter backend.

**Anti-goals** (failure even if it technically works)
- Generic AI or template layout: centered hero with a pill badge, blinking or pulsing dots, three identical feature cards, gradient blobs.
- Em dashes anywhere in copy. Product names currently contain an en dash ("Moisturizer – Tallow & Olive Oil"). These get rewritten with a line break or a middle dot.
- Invented testimonials, review counts, stats, or health claims beyond what the client already states.
- Any imagery not owned by the client (no stock photos).

## 3. Constraints

- **Media: client assets only.** There are 6 images. Five are 1254px ad graphics with text baked in, and one is 602px (the label seal). Crops avoid all baked-in text, so the usable clean regions are about 450 to 700px wide. Photos therefore appear in framed, mid-sized crops and never full-bleed. Large atmospheric visuals are drawn in code (SVG) from the client's own label artwork: the Bald Mountain ridge, the pine line, the round seal, and the arch window.
- **No founder photo exists.** The founder section is typographic.
- **iTul is undefined.** The only source is "Pronounced 'I Tool.' The tool to know and heal thyself." It gets a small block only and links to YouTube. No claims beyond that line.

## 4. Approaches considered (art direction)

| | Direction | Trade-off |
|---|---|---|
| **A (picked)** | **"Single Source"**: built from their label. Forest, gold, and cream. The arch window from the logo frames the photos. A rotating seal. Layered ridgeline parallax. A trail-map progress path. | Fully ownable and specific to this brand. It does not depend on high-res photos, which they don't have. |
| B | "Apothecary editorial": cream-dominant, minimal, oversized serif, product photo as the hero | Looks premium, but it puts the low-res, text-laden photos center stage and exposes their weakness. |
| C | "Stamped poster": loud condensed caps, gold on pine, close to their current ad graphics | Familiar to the client, but it reads like an Instagram ad and not a redesign. |

## 5. Brand system

**Color** (sampled from their labels and ads)
- Pine `#12291F`: darkest backgrounds, ink
- Forest `#1C3D2E`: primary brand green
- Moss `#3E5A45`: secondary surfaces, borders on dark
- Gold `#C9922E`: accent, CTAs, numerals (on dark only, for contrast)
- Ochre deep `#9A6A17`: gold text on cream (passes AA)
- Tallow `#F4ECDD`: main light background
- Cream `#FBF7EF`: cards, drawer
- Stone `#8C8A84`: label greys, captions on cream

**Type** (Google Fonts via `next/font`)
- Display: **Young Serif**. A warm, chunky heritage serif that echoes the "VERMONT'S BEST" label serif without falling into a cliché pairing.
- Stamp/label: **Big Shoulders Display**. A condensed, sign-painted feel that echoes the bold condensed caps in their ads. Used for numerals, eyebrows, the A/D/E/K letters, and price.
- Body/UI: **Hanken Grotesk**. Clean and neutral.

**Texture and motifs**
- A subtle print-grain overlay (SVG noise) echoes their printed labels.
- The arch window, the mountain dome from the logo, is the photo frame shape used throughout.
- Label details used as ornament: hairline rules, "NET WT 2 OZ (57 G)", "SIMPLE · PURE · EFFECTIVE", "KILLINGTON, VT".
- A small pine glyph replaces generic separators such as ✦ and •.

## 6. Page structure (top to bottom)

All copy below is the client's own unless marked *(new)*. New copy uses only facts the client has already stated.

### 0. Intro loader (first visit only, ~1.4s, skippable)
The seal's mountain line draws itself (stroke-draw), the wordmark fades in, and the screen wipes up to reveal the hero. Skipped for reduced motion and on repeat visits (sessionStorage).

### 1. Header
- VB monogram (rebuilt as SVG) + "Vermont's Best" wordmark. Links: Shop, Why Tallow, Our Story, iTul. Cart button with a count.
- Transparent over the hero, then it turns into a cream bar with blur once you scroll. It hides on scroll down and returns on scroll up.
- The cart count bumps when an item is added.
- Mobile: a full-screen pine menu with staggered link reveals and a ridgeline at the bottom.

### 2. Hero (pine background, 100svh)
- Headline: **"Want the healthiest skin?"** in Young Serif, very large. Lines reveal through masks.
- Sub: "Grass-fed tallow skin moisturizer, small-batch crafted in Vermont for every member of the family."
- CTA: **"Shop Tallow Moisturizer"** (gold, magnetic hover, fill sweep) + a text link "Why tallow?"
- Visual: the jar photo (crop of their 5 Reasons graphic: jar, wooden bowl of tallow, olives) inside a tall **arch window**. Behind it are 3 to 4 layered SVG ridgelines: the far grey Bald Mountain, mid pines, and a near pine row. Each layer has its own parallax speed on scroll, plus a subtle pointer parallax on desktop.
- Label ornaments in the corners: "NET WT 2 OZ (57 G)", "Killington, VT".
- Scroll-out: the headline lines drift apart, the arch photo zooms slightly, and the ridgelines rise.

### 3. Seal + statement (tallow background)
- The round seal, rebuilt as SVG with text on a circular path ("VERMONT'S BEST · EXCLUSIVE SINGLE SOURCE VERMONT · 100% PURE"). Its rotation follows scroll velocity.
- Statement: **"One jar. That's it."** then "No shine. No scent. No nonsense." The text reveals word by word as you scroll.
- Ingredient marquee: Grass-fed tallow · Olive oil · Coconut · Vitamins A, D, E & K · Nothing synthetic. Pine glyph separators. It flips direction with scroll direction.

### 4. "Tallow, not lotion": 5 reasons (pinned on desktop)
- The left column holds the heading "5 reasons your skin needs tallow, not lotion" and stays put while you scroll.
- The right column steps through reasons 1 to 5. Each has a large Big Shoulders numeral, the reason text, and a line icon that draws itself.
  1. Mimics your skin's own oils
  2. Vitamins A, D, E & K, naturally
  3. No synthetic fragrance
  4. Absorbs fully, no residue
  5. Small-batch crafted in Vermont
- Progress is shown as a **trail-map path** up a mountain silhouette. The path draws as you scroll, and each waypoint lights up per reason.
- Mobile: no pin. A vertical stack with the trail path running down the side.

### 5. Vitamins A · D · E · K (pine background)
- Headline: **"Absorbed, not just applied."**
- Four giant gold letters. Hover or click one (an accessible tab list) and it expands while the others compress, revealing its benefit:
  - A: Skin renewal & repair
  - D: Supports healthy skin barrier
  - E: Antioxidant protection
  - K: Soothes & promotes even skin tone
- Paired with an arch crop of their vitamin-swipe photo (cream on the back of a hand).

### 6. Before / after
- **"Dry, rough hands. Soft hands."** A draggable comparison slider built from the two clean halves of their before and after graphic. Works with mouse, touch, and keyboard (arrow keys).
- Each side lists its points. The problem side: dry & rough, flaky, tight & uncomfortable, cracks & redness. The solution side: deeply moisturized, soft & smooth, nourished, healthy natural glow.

### 7. "For the whole family": where it goes
- A large typographic list: **Face · Hands · After shaving · Sensitive skin**. Hovering (or tapping on mobile) a row reveals a floating arch image that follows the cursor and swaps per row (face crop, hands crop, swipe crop, jar-on-stone crop).
- Line under it: "Simple enough for sensitive skin."

### 8. Shop: the formulas
- Heading: **"Two formulas. One honest jar."** *(new, factual)*
- A configurator instead of a card grid:
  - A segmented toggle: **Tallow & Olive Oil** / **Tallow, Olive Oil & Coconut**. On switch, the ingredient chips animate in or out and a label band on the jar frame changes accent.
  - Jar image (their product shot) in an arch frame, $27.00, a quantity stepper, and an **Add to cart** button. On click, the button morphs to a check, a small jar glyph flies to the header cart, the count bumps, and the drawer opens.
  - Spec line: Net wt 2 oz (57 g) · Grass-fed tallow · Made in USA.
  - A "View all products" link to the real Shopify collection.
- **Cart drawer:** slides in from the right with a backdrop. Line items with formula, quantity stepper, remove, subtotal, and "Shipping calculated at checkout." The **Checkout** button sends the cart to their real Shopify checkout through a cart permalink (`/cart/{variantId}:{qty},...`). If the variant IDs can't be fetched, it falls back to the product pages. The cart persists in localStorage, closes on Esc, and traps focus.

### 9. Founder: "From Manhattan to Killington"
- Typographic and photo-less. James Sherman's story told as a short horizontal timeline that moves with the scroll (desktop) or a vertical one (mobile): Boston University, International Relations and football → Investment banking managing director, Manhattan → Krav Maga training from 2005, instructor from 2007 (IKMA certified) → Killington, Vermont: Vermont's Best Health & Tallow Co.
- Pull line, their own: **"Are you sick and tired of what ails you?"** (from their contact page) with "Get in touch" linking to /pages/contact.

### 10. iTul + YouTube (one compact two-column band)
- **iTul** (small): "Pronounced 'I Tool.' The tool to know and heal thyself!" On hover the wordmark splits into "I · Tul". Link: "See how iTul works on YouTube."
- **YouTube**: "@vermontsbestjamessherman". **"Watch us on YouTube."** "Tips, how-tos, and stories from James Sherman and Vermont's Best." Button: "Visit our YouTube channel."

### 11. Footer (pine background)
- A ridgeline across the top that mirrors the hero and bookends the page.
- Newsletter *(new, UI-only)*: "Field notes from Killington." Email field with inline validation and an animated success state. No data is sent; this is flagged in the handoff.
- Columns: Shop (both products, all products) · Company (About us, Contact) · Policies (Privacy, Refund, Terms of service, Shipping, Legal notice, linking to their real URLs) · Follow (YouTube, Instagram @killingtonstyle, LinkedIn).
- A giant "Vermont's Best" wordmark whose letters rise in as the footer enters view.
- "© 2026 Get Vermont's Best · Small-batch crafted in Killington, Vermont · Made in USA"

## 7. Tech stack

- **Next.js** (latest stable, App Router, TypeScript), a single route `/`.
- **Tailwind CSS v4** with the brand tokens above as theme variables.
- **GSAP** + **ScrollTrigger** + **SplitText** + **DrawSVG** (all free since 2025) via `@gsap/react` `useGSAP` for scoped cleanup.
- **Lenis** for smooth scrolling, synced to ScrollTrigger.
- Cart: React context + reducer + localStorage. No extra state library.
- Images: crops generated once with **sharp** into `public/media/*.webp` (plus a 2x where the source allows) and served through `next/image`.
- Fonts: `next/font/google`, self-hosted at build time.
- Motion safety: `gsap.matchMedia()` with `prefers-reduced-motion`, so pins, scrubs, and parallax are off and content shows statically.
- Deploy: Vercel preview URL.

## 8. Quality bar / verification

- Check in a real browser at 375, 768, 1280, and 1440px. Screenshot every section.
- No console errors. No layout shift from fonts or images.
- Keyboard: every interactive element is reachable, with visible focus. The slider, tabs, and drawer follow ARIA patterns.
- Text contrast is AA on every surface.
- Copy audit: grep the source for em dashes and en dashes. There should be zero in rendered copy.
- `next build` passes clean, Lighthouse performance ≥ 90 on desktop.

## 9. Calls made by me (please check)

1. Art direction A, "Single Source."
2. Fonts: Young Serif / Big Shoulders Display / Hanken Grotesk.
3. SVG illustration drawn from their label counts as "their media." No outside photos.
4. The founder section is typographic, since no photo exists.
5. The newsletter is a front-end mock only.
6. Checkout hands off to real Shopify via cart permalink, so test clicks create real carts on their store (no orders are placed).
7. "Two formulas. One honest jar." and "Field notes from Killington." are the only new headlines. Everything else is their copy.
8. Nav adds anchor links (Why Tallow, Our Story, iTul) that scroll within the homepage.

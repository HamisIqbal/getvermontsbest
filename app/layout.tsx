import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Hanken_Grotesk, Young_Serif } from "next/font/google";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { CartProvider } from "@/components/cart/CartProvider";
import { CartDrawer } from "@/components/cart/CartDrawer";
import "./globals.css";

const youngSerif = Young_Serif({ weight: "400", subsets: ["latin"], variable: "--font-young-serif", display: "swap" });
const bigShoulders = Big_Shoulders({ subsets: ["latin"], axes: ["opsz"], variable: "--font-big-shoulders", display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });

export const metadata: Metadata = {
  title: "Vermont's Best | Grass-Fed Tallow Skin Moisturizer, Small-Batch in Vermont",
  description:
    "Grass-fed tallow skin moisturizer, small-batch crafted in Killington, Vermont for every member of the family. Simple, pure, effective, and made in the USA.",
};

export const viewport: Viewport = { themeColor: "#12291f" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${youngSerif.variable} ${bigShoulders.variable} ${hanken.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks JS as available before paint so reveal targets start hidden without a flash. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <SmoothScroll>
          <CartProvider>
            {children}
            <CartDrawer />
          </CartProvider>
        </SmoothScroll>
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}

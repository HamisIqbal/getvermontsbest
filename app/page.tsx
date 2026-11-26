import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Statement } from "@/components/sections/Statement";
import { Reasons } from "@/components/sections/Reasons";
import { Vitamins } from "@/components/sections/Vitamins";
import { Proof } from "@/components/sections/Proof";
import { Uses } from "@/components/sections/Uses";
import { Shop } from "@/components/sections/Shop";
import { Founder } from "@/components/sections/Founder";
import { Channel } from "@/components/sections/Channel";
import { Reveals } from "@/components/providers/Reveals";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-pine">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Statement />
        <Reasons />
        <Vitamins />
        <Proof />
        <Uses />
        <Shop />
        <Founder />
        <Channel />
      </main>
      <Footer />
      <Reveals />
    </>
  );
}

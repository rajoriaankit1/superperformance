import Navbar from "@/components/Navbar";
import Ticker from "@/components/Ticker";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Pillars from "@/components/Pillars";
import WhySEPA from "@/components/WhySEPA";
import Watchlist from "@/components/Watchlist";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Ticker />
      <Hero />
      <Stats />
      <Pillars />
      <WhySEPA />
      <Watchlist />
      <HowItWorks />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Footer />
    </main>
  );
}

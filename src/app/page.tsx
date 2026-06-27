import Navbar from "@/components/Navbar";
import Ticker from "@/components/Ticker";
import Hero from "@/components/Hero";
import Metrics from "@/components/Metrics";
import TheMethod from "@/components/TheMethod";
import FounderSection from "@/components/FounderSection";
import Screener from "@/components/Screener";
import RiskCalculator from "@/components/RiskCalculator";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Ticker />
      <Hero />
      <Metrics />
      <TheMethod />
      <FounderSection />
      <Screener />
      <RiskCalculator />
      <HowItWorks />
      <Pricing />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}

import Hero from "./sections/Hero";
import Problem from "./sections/Problem";
import ROICalculator from "./sections/ROICalculator";
import Solution from "./sections/Solution";
import Features from "./sections/Features";
import SocialProof from "./sections/SocialProof";
import Guarantee from "./sections/Guarantee";
import Pricing from "./sections/Pricing";
import FAQ from "./sections/FAQ";
import FinalCTA from "./sections/FinalCTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <Problem />
      <ROICalculator />
      <Solution />
      <Features />
      <SocialProof />
      <Guarantee />
      <Pricing />
      <FAQ />
      <FinalCTA />
    </main>
  );
}

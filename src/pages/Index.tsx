import React from "react";
import PremiumNavbar from "@/components/PremiumNavbar";
import PremiumFooter from "@/components/PremiumFooter";
import CarValuationForm from "@/components/CarValuationForm";
import CinematicHero from "@/components/sections/CinematicHero";
import AutomotiveShowcase from "@/components/sections/AutomotiveShowcase";
import ProblemStatement from "@/components/sections/ProblemStatement";
import HowItWorks from "@/components/sections/HowItWorks";
import ScrollValuationStory from "@/components/sections/ScrollValuationStory";
import ValuationFactors from "@/components/sections/ValuationFactors";
import ValuationPreview from "@/components/sections/ValuationPreview";
import TrustSection from "@/components/sections/TrustSection";
import FAQSection from "@/components/sections/FAQSection";
import FinalCTA from "@/components/sections/FinalCTA";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { useCanonical } from "@/hooks/useCanonical";

const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
};

const Index: React.FC = () => {
  useScrollToTop();
  useCanonical("/");

  const handleStartValuation = () => scrollToSection("valuation-form");
  const handleHowItWorks = () => scrollToSection("how-it-works");

  return (
    <div className="min-h-screen bg-[#0B1220] text-[#F8FAFC] flex flex-col">
      <PremiumNavbar />

      <main className="flex-1">
        {/* 1. Cinematic Hero */}
        <CinematicHero
          onStartValuation={handleStartValuation}
          onHowItWorks={handleHowItWorks}
        />

        {/* 2. Interactive Automotive Showcase */}
        <AutomotiveShowcase onStartValuation={handleStartValuation} />

        {/* Accessible Valuation Configurator right after showcase */}
        <section
          id="valuation-form"
          className="py-16 md:py-24 bg-[#F8FAFC] text-[#0B1220] border-y border-[#E2E8F0] studio-grid-light"
        >
          <div className="car-container max-w-5xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="eyebrow-light">Interactive Configurator</span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1220] mt-2">
                  Configure Your Vehicle for Valuation
                </h2>
              </div>
              <p className="text-sm text-[#475569] max-w-md">
                Enter your car&apos;s specifications, usage, and condition in three structured
                steps to calculate an instant resale estimate.
              </p>
            </div>

            <div className="configurator-form">
              <CarValuationForm />
            </div>
          </div>
        </section>

        {/* 3. Problem Statement */}
        <ProblemStatement />

        {/* 4. How CarPricePro Works */}
        <HowItWorks onStartValuation={handleStartValuation} />

        {/* 5. Signature Scroll-Driven Valuation Experience */}
        <ScrollValuationStory onStartValuation={handleStartValuation} />

        {/* 6. Interactive Valuation Factors Bento Grid */}
        <ValuationFactors />

        {/* 7. Valuation Report Preview */}
        <ValuationPreview onStartValuation={handleStartValuation} />

        {/* 8. Trust and Transparency */}
        <TrustSection />

        {/* 9. Frequently Asked Questions */}
        <FAQSection />

        {/* 10. Cinematic Final CTA */}
        <FinalCTA onStartValuation={handleStartValuation} />
      </main>

      {/* 11. Premium Footer */}
      <PremiumFooter />
    </div>
  );
};

export default Index;

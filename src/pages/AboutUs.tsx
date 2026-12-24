import React from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { useCanonical } from "@/hooks/useCanonical";
import aboutHero from "@/assets/redesign/about-hero.webp";
import { ArrowRight, ShieldCheck, Sliders, TrendingUp } from "lucide-react";

const AboutUs: React.FC = () => {
  useScrollToTop();
  useCanonical("/about");

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0B1220]">
      <Navbar />

      <main className="flex-grow">
        {/* Dark studio hero banner */}
        <section className="relative pt-32 pb-20 bg-[#0B1220] text-[#F8FAFC] studio-grid-dark overflow-hidden">
          <div
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[340px] blur-3xl opacity-30"
            style={{
              background: "radial-gradient(circle, #0847F5 0%, transparent 70%)",
            }}
          />
          <div className="car-container relative z-10 text-center max-w-3xl mx-auto">
            <span className="eyebrow-dark justify-center">
              <span className="w-2 h-2 rounded-full bg-[#FF9700]" />
              About CarPricePro
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mt-4 leading-[1.06]">
              Transparent Car Valuation.
              <br />
              <span className="text-[#FF9700]">Built Without Guesswork.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#94A3B8] mt-5 leading-relaxed">
              CarPricePro helps Indian car owners understand what their vehicle is worth before
              selling, buying, or trading in — backed by a structured multi-factor valuation model.
            </p>
          </div>
        </section>

        {/* Showroom visual */}
        <section className="py-12 md:py-16 bg-[#F8FAFC]">
          <div className="car-container">
            <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] shadow-[0_24px_60px_-24px_rgba(11,18,32,0.16)] aspect-[21/9] bg-[#0B1220]">
              <img
                src={aboutHero}
                alt="CarPricePro automotive showroom"
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-12 md:py-16 bg-[#F8FAFC]">
          <div className="car-container grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <span className="eyebrow-light">Our Story</span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0B1220] mt-3 leading-tight">
                Built for Honest Pricing Context
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5 text-[#475569] text-base leading-relaxed">
              <p>
                Founded in 2020, CarPricePro began with a straightforward observation: finding a
                fair used-car estimate often meant sifting through inconsistent dealer quotes with
                little explanation of how condition, odometer reading, ownership count, or city
                regulations influenced the number.
              </p>
              <p>
                Our goal is to give vehicle owners a structured, transparent way to explore how each
                car detail affects estimated resale value so they can enter negotiations informed
                and prepared.
              </p>
            </div>
          </div>
        </section>

        {/* Principles */}
        <section className="py-16 bg-[#0B1220] text-[#F8FAFC]">
          <div className="car-container">
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: Sliders,
                  title: "Multi-Factor Clarity",
                  text: "Evaluates brand, model, variant, age, kilometers, ownership, service history, and regional factors together.",
                },
                {
                  icon: TrendingUp,
                  title: "Structured Ranges",
                  text: "Presents realistic low-to-high negotiation bands and adjustment breakdowns rather than an unexplained number.",
                },
                {
                  icon: ShieldCheck,
                  title: "Honest Positioning",
                  text: "Valuations are informative estimates rather than binding offers, keeping final expectations transparent.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-[#172337] border border-white/10 p-6 sm:p-7"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#0847F5]/20 border border-[#0847F5]/30 flex items-center justify-center text-[#FF9700] mb-4">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Philosophy CTA */}
        <section className="py-20 bg-[#F8FAFC]">
          <div className="car-container text-center max-w-3xl mx-auto">
            <p className="font-heading text-2xl sm:text-3xl font-medium text-[#0B1220] leading-snug">
              &ldquo;Accurate pricing isn&apos;t just a number — it&apos;s the clarity to decide
              your next move with confidence.&rdquo;
            </p>
            <Link to="/" className="btn-racing mt-9 inline-flex">
              <span>Get Your Valuation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutUs;

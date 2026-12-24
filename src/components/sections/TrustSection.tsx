import React from "react";
import {
  Clock,
  FileSearch,
  Layers,
  Scale,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";

const TRUST_PILLARS = [
  {
    icon: Layers,
    title: "Multi-Factor Valuation Approach",
    description:
      "Evaluates vehicle identity, age depreciation, kilometers driven, condition, ownership history, fuel type, and regional factors together.",
    tag: "Holistic",
  },
  {
    icon: FileSearch,
    title: "Transparent Pricing Methodology",
    description:
      "View the factors shaping your estimate and inspect the price range instead of guessing how a black-box number was generated.",
    tag: "Explainable",
  },
  {
    icon: SlidersHorizontal,
    title: "Easy-to-Understand Estimates",
    description:
      "Clear Indian Rupee formatting, structured range bands, and printable report summaries designed for everyday car owners.",
    tag: "Readable",
  },
  {
    icon: Clock,
    title: "Instant Valuation Experience",
    description:
      "Complete the guided three-step configurator in moments and recalculate immediately whenever you refine vehicle details.",
    tag: "Fast",
  },
  {
    icon: Sparkles,
    title: "User-Friendly Interface",
    description:
      "Cascading brand, model, variant, fuel, and transmission selectors prevent incompatible entries and keep steps effortless.",
    tag: "Guided",
  },
  {
    icon: Scale,
    title: "No Misleading Price Guarantees",
    description:
      "Honest estimated resale ranges with upfront clarity that final transaction values depend on physical inspection and live buyer demand.",
    tag: "Honest",
  },
];

export const TrustSection: React.FC = () => {
  return (
    <section
      id="trust"
      className="py-20 md:py-28 bg-[#0B1220] text-[#F8FAFC] relative overflow-hidden studio-grid-dark"
    >
      <div
        className="pointer-events-none absolute -top-40 right-0 w-[520px] h-[520px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(8, 71, 245, 0.45) 0%, rgba(11, 18, 32, 0) 70%)",
        }}
      />

      <div className="car-container relative z-10">
        <div className="max-w-3xl mb-14 space-y-4">
          <span className="eyebrow-dark">Trust &amp; Transparency</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.08]">
            Built for Clarity.
            <br />
            <span className="text-[#94A3B8]">Designed for Confidence.</span>
          </h2>
          <p className="text-[#94A3B8] text-base sm:text-lg leading-relaxed max-w-2xl">
            Every decision around buying, selling, or trading in a car starts with reliable
            context. CarPricePro focuses on clarity over hype.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TRUST_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group rounded-2xl bg-[#172337]/90 border border-white/10 p-6 sm:p-7 transition-all duration-200 hover:border-[#0847F5]/60 hover:bg-[#172337]"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#0847F5]/15 border border-[#0847F5]/30 flex items-center justify-center text-[#60A5FA] group-hover:text-[#FF9700] group-hover:border-[#FF9700]/40 group-hover:bg-[#FF9700]/10 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#94A3B8] px-2.5 py-1 rounded-full border border-white/10 bg-[#0B1220]/60">
                    {pillar.tag}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2.5">{pillar.title}</h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">{pillar.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;

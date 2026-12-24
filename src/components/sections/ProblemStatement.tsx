import React from "react";
import { AlertTriangle, EyeOff, SlidersHorizontal } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const problems = [
  {
    code: "01",
    Icon: AlertTriangle,
    title: "Inconsistent resale quotations",
    body: "Asking three buyers or dealers for a quote often returns three wildly different numbers with no explanation of what moved the price.",
    metric: "Wide quote spread",
  },
  {
    code: "02",
    Icon: EyeOff,
    title: "Limited pricing transparency",
    body: "Most calculators return a single opaque figure without showing how much age, mileage, ownership count, or condition actually contributed.",
    metric: "Zero breakdown visibility",
  },
  {
    code: "03",
    Icon: SlidersHorizontal,
    title: "Difficulty understanding vehicle valuation factors",
    body: "Owners rarely know whether service records, accident history, fuel regulations, or city tier help or hurt their car's market band.",
    metric: "Hidden value drivers",
  },
];

const ProblemStatement: React.FC = () => {
  const headerReveal = useReveal<HTMLDivElement>();

  return (
    <section
      className="py-20 lg:py-28 studio-grid-light"
      style={{ backgroundColor: "#F8FAFC", color: "#0B1220" }}
    >
      <div className="car-container">
        <div
          ref={headerReveal.ref}
          className={`${headerReveal.className} grid lg:grid-cols-[1.15fr_0.85fr] gap-10 items-end pb-12 border-b border-[#E2E8F0]`}
        >
          <div>
            <span className="eyebrow-light">The Valuation Gap</span>
            <h2
              className="font-heading font-bold mt-3 text-[#0B1220] leading-[1.06]"
              style={{ fontSize: "clamp(2.1rem, 4.5vw, 3.6rem)" }}
            >
              Your Car Deserves More Than a Random Price.
            </h2>
          </div>
          <p className="text-base sm:text-lg leading-relaxed text-[#475569]">
            Understanding your car&apos;s resale value should not depend entirely on guesswork,
            inconsistent dealer quotations, or generic depreciation calculations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {problems.map((item) => (
            <article
              key={item.code}
              className="group rounded-2xl bg-white border border-[#E2E8F0] p-7 sm:p-8 transition-[border-color,box-shadow,transform] duration-200 hover:border-[#0847F5]/50 hover:shadow-lg"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-heading text-3xl font-bold text-[#0847F5] tabular-nums">
                  {item.code}
                </span>
                <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-[#0B1220] group-hover:bg-[#0847F5] group-hover:text-white group-hover:border-[#0847F5] transition-colors">
                  <item.Icon className="w-5 h-5" />
                </div>
              </div>

              <h3 className="font-heading text-xl font-semibold text-[#0B1220] leading-snug">
                {item.title}
              </h3>

              <p className="text-sm leading-relaxed text-[#475569] mt-3">
                {item.body}
              </p>

              <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-heading font-medium text-[#64748B]">
                <span>Common friction</span>
                <span className="text-[#0847F5]">{item.metric}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemStatement;

import React, { useState } from "react";
import { ArrowRight, CarFront, Calculator, FileCheck2 } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Tell Us About Your Car",
    description:
      "Enter your vehicle's brand, model, variant, manufacturing year, mileage, and other required information.",
    Icon: CarFront,
    tag: "Vehicle & Usage Inputs",
  },
  {
    num: "02",
    title: "Understand Its Value",
    description:
      "The existing valuation engine evaluates the provided information using multiple pricing factors.",
    Icon: Calculator,
    tag: "Multi-Factor Calibration",
  },
  {
    num: "03",
    title: "Discover Your Estimated Price",
    description:
      "Receive an estimated resale market value based on the information provided.",
    Icon: FileCheck2,
    tag: "Range, Breakdown & PDF",
  },
];

interface HowItWorksProps {
  onStartValuation: () => void;
}

const HowItWorks: React.FC<HowItWorksProps> = ({ onStartValuation }) => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="how-it-works"
      className="py-20 lg:py-28"
      style={{ backgroundColor: "#0B1220", color: "#F8FAFC" }}
    >
      <div className="car-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="eyebrow-dark">How CarPricePro Works</span>
            <h2
              className="font-heading font-bold mt-3 text-[#F8FAFC]"
              style={{ fontSize: "clamp(2rem, 4vw, 3.35rem)" }}
            >
              Three Structured Steps From Details to Clarity
            </h2>
          </div>
          <button
            type="button"
            onClick={onStartValuation}
            className="btn-racing self-start lg:self-auto px-6 py-3.5 text-sm"
          >
            Start Step 01
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Connected Track (Desktop) */}
        <div className="hidden lg:block relative mb-8">
          <div className="h-[2px] w-full bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#0847F5] to-[#FF9700] transition-all duration-300"
              style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
            />
          </div>
          <div className="grid grid-cols-3 gap-6 -mt-2.5">
            {steps.map((s, idx) => (
              <div key={s.num} className="flex items-center">
                <button
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  aria-label={`Highlight step ${s.num}`}
                  className={`w-5 h-5 rounded-full border-2 transition-colors ${
                    idx <= activeStep
                      ? "bg-[#FF9700] border-[#FF9700]"
                      : "bg-[#0B1220] border-[#0847F5]"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Step Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {steps.map((step, idx) => {
            const isActive = idx === activeStep;
            return (
              <div
                key={step.num}
                onMouseEnter={() => setActiveStep(idx)}
                onFocus={() => setActiveStep(idx)}
                className={`relative rounded-2xl p-7 sm:p-8 border transition-[border-color,background-color] duration-200 ${
                  isActive
                    ? "bg-[#172337] border-[#0847F5]"
                    : "bg-[#172337]/60 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="flex items-start justify-between mb-6">
                  <span
                    className={`font-heading text-4xl font-bold tabular-nums transition-colors ${
                      isActive ? "text-[#FF9700]" : "text-[#0847F5]"
                    }`}
                  >
                    {step.num}
                  </span>
                  <div className="w-11 h-11 rounded-xl bg-[#0B1220] border border-slate-700/80 flex items-center justify-center text-[#0847F5]">
                    <step.Icon className="w-5 h-5" />
                  </div>
                </div>

                <div className="text-xs font-heading font-semibold uppercase tracking-[0.12em] text-[#94A3B8] mb-2">
                  {step.tag}
                </div>
                <h3 className="font-heading text-xl sm:text-2xl font-semibold text-[#F8FAFC]">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#94A3B8] mt-3">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

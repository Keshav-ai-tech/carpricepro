import React from "react";
import {
  Activity,
  Award,
  Calendar,
  Car,
  ClipboardCheck,
  Fuel,
  Gauge,
  MapPin,
  ShieldAlert,
  TrendingDown,
  Users,
} from "lucide-react";

const ValuationFactors: React.FC = () => {
  return (
    <section
      id="valuation-factors"
      className="py-20 lg:py-28"
      style={{ backgroundColor: "#F8FAFC", color: "#0B1220" }}
    >
      <div className="car-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="eyebrow-light">Interactive Valuation Factors</span>
            <h2
              className="font-heading font-bold mt-3 text-[#0B1220]"
              style={{ fontSize: "clamp(2rem, 4.2vw, 3.35rem)" }}
            >
              Every Variable in the Model, Explained Clearly
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#475569] max-w-md">
            Each factor below corresponds directly to inputs and multipliers inside the
            CarPricePro valuation calculator.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-5">
          {/* Card 1: Depreciation + Vehicle Age (Wide Featured Dark Card) */}
          <div className="md:col-span-6 lg:col-span-7 rounded-2xl p-7 sm:p-8 bg-[#0B1220] text-[#F8FAFC] border border-slate-800 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-heading uppercase tracking-[0.12em] text-[#FF9700] font-semibold">
                  <TrendingDown className="w-4 h-4" />
                  Depreciation &amp; Vehicle Age
                </div>
                <h3 className="font-heading text-2xl font-bold mt-2">
                  Segment Residual Curves (Years 1–15+)
                </h3>
                <p className="text-sm text-[#94A3B8] mt-2 max-w-lg">
                  Residual retention varies across high-demand hatchbacks, mid-demand sedans,
                  SUVs/MPVs, and luxury vehicles, anchored by manufacturing year and age.
                </p>
              </div>
              <span className="font-heading text-xs px-3 py-1 rounded-full bg-[#172337] border border-slate-700 text-[#CBD5E1] shrink-0 tabular-nums">
                Years 1–15+
              </span>
            </div>

            {/* Miniature SVG Residual Curves */}
            <div className="mt-6 rounded-xl bg-[#172337] border border-slate-700/70 p-4">
              <svg
                viewBox="0 0 480 110"
                className="w-full h-24"
                role="img"
                aria-label="Illustrative segment depreciation curves"
              >
                <line x1="16" y1="92" x2="464" y2="92" stroke="#334155" strokeWidth="1" />
                <path
                  d="M24 20 C 140 34, 290 58, 456 78"
                  fill="none"
                  stroke="#0847F5"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M24 26 C 140 46, 290 68, 456 85"
                  fill="none"
                  stroke="#FF9700"
                  strokeWidth="2.2"
                  strokeDasharray="6 4"
                  strokeLinecap="round"
                />
                <text x="24" y="106" fill="#94A3B8" fontSize="10" fontFamily="Space Grotesk">
                  Yr 1
                </text>
                <text x="235" y="106" fill="#94A3B8" fontSize="10" fontFamily="Space Grotesk">
                  Yr 7
                </text>
                <text x="430" y="106" fill="#94A3B8" fontSize="10" fontFamily="Space Grotesk">
                  Yr 15
                </text>
              </svg>
            </div>
          </div>

          {/* Card 2: Kilometers Driven (5 cols) */}
          <div className="md:col-span-6 lg:col-span-5 rounded-2xl p-7 bg-white border border-[#E2E8F0] hover:border-[#0847F5]/60 transition-colors flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#0847F5]/10 text-[#0847F5] flex items-center justify-center">
                  <Gauge className="w-5 h-5" />
                </div>
                <span className="font-heading text-xs font-semibold text-[#0847F5] tabular-nums">
                  12,000 km / yr
                </span>
              </div>
              <h3 className="font-heading text-xl font-semibold text-[#0B1220] mt-5">
                Kilometers Driven
              </h3>
              <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                Odometer mileage is evaluated relative to expected annual driving for your car&apos;s
                age and segment—from very low usage bonuses to high-usage adjustments.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-6 pt-4 border-t border-[#E2E8F0] text-center">
              <div className="p-2 rounded-lg bg-[#F8FAFC]">
                <div className="font-heading text-xs font-semibold text-[#0847F5] tabular-nums">
                  &lt; 0.6×
                </div>
                <div className="text-[11px] text-[#64748B]">Low usage</div>
              </div>
              <div className="p-2 rounded-lg bg-[#F8FAFC]">
                <div className="font-heading text-xs font-semibold text-[#0B1220] tabular-nums">
                  0.8–1.2×
                </div>
                <div className="text-[11px] text-[#64748B]">Average</div>
              </div>
              <div className="p-2 rounded-lg bg-[#F8FAFC]">
                <div className="font-heading text-xs font-semibold text-[#FF9700] tabular-nums">
                  &gt; 1.5×
                </div>
                <div className="text-[11px] text-[#64748B]">High usage</div>
              </div>
            </div>
          </div>

          {/* Card 3: Brand & Model + Manufacturing Year (4 cols) */}
          <div className="md:col-span-3 lg:col-span-4 rounded-2xl p-6 bg-white border border-[#E2E8F0] hover:border-[#0847F5]/60 transition-colors">
            <div className="flex items-center gap-2.5 text-[#0847F5] mb-4">
              <Car className="w-5 h-5" />
              <Calendar className="w-4 h-4 text-[#FF9700]" />
            </div>
            <h3 className="font-heading text-lg font-semibold text-[#0B1220]">
              Brand, Model &amp; Manufacturing Year
            </h3>
            <p className="text-sm text-[#475569] mt-2 leading-relaxed">
              Sets the ex-showroom reference price across 28 manufacturers and 278 Indian car
              models, calibrated by manufacturing year.
            </p>
          </div>

          {/* Card 4: Vehicle Condition (4 cols) */}
          <div className="md:col-span-3 lg:col-span-4 rounded-2xl p-6 bg-[#172337] text-[#F8FAFC] border border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-[#FF9700]/15 text-[#FF9700] flex items-center justify-center mb-4">
              <Activity className="w-5 h-5" />
            </div>
            <h3 className="font-heading text-lg font-semibold">Vehicle Condition</h3>
            <p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">
              Combines your condition tier (Excellent, Good, Fair, Poor) with exterior paintwork,
              dents, and mechanical status.
            </p>
          </div>

          {/* Card 5: Ownership History (4 cols) */}
          <div className="md:col-span-3 lg:col-span-4 rounded-2xl p-6 bg-white border border-[#E2E8F0] hover:border-[#0847F5]/60 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-[#0847F5]/10 text-[#0847F5] flex items-center justify-center mb-4">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-heading text-lg font-semibold text-[#0B1220]">
              Ownership History
            </h3>
            <p className="text-sm text-[#475569] mt-2 leading-relaxed">
              Applies progressive ownership weighting across 1st, 2nd, 3rd, and 4+ owner
              registrations.
            </p>
          </div>

          {/* Card 6: Service & Accident History (6 cols) */}
          <div className="md:col-span-3 lg:col-span-6 rounded-2xl p-6 sm:p-7 bg-white border border-[#E2E8F0] hover:border-[#0847F5]/60 transition-colors flex flex-col sm:flex-row gap-5 items-start">
            <div className="flex gap-2 shrink-0">
              <div className="w-10 h-10 rounded-xl bg-[#0847F5]/10 text-[#0847F5] flex items-center justify-center">
                <ClipboardCheck className="w-5 h-5" />
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#FF9700]/15 text-[#FF9700] flex items-center justify-center">
                <ShieldAlert className="w-5 h-5" />
              </div>
            </div>
            <div>
              <h3 className="font-heading text-lg font-semibold text-[#0B1220]">
                Service Records &amp; Accident History
              </h3>
              <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                Complete service records and active insurance raise valuation confidence and value,
                while reported accident history applies a structural adjustment.
              </p>
            </div>
          </div>

          {/* Card 7: Fuel Type & Regional Demand (6 cols) */}
          <div className="md:col-span-6 lg:col-span-6 rounded-2xl p-6 sm:p-7 bg-[#172337] text-[#F8FAFC] border border-slate-800 flex flex-col sm:flex-row gap-5 items-start">
            <div className="flex gap-2 shrink-0">
              <div className="w-10 h-10 rounded-xl bg-[#0847F5]/20 text-[#3B6FF8] flex items-center justify-center">
                <Fuel className="w-5 h-5" />
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#FF9700]/15 text-[#FF9700] flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-heading text-lg font-semibold">
                  Fuel Type &amp; Regional Demand
                </h3>
                <Award className="w-4 h-4 text-[#FF9700]" />
              </div>
              <p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">
                Factors in Petrol, Diesel, CNG, Hybrid, and Electric multipliers alongside Metro,
                Tier-2, and regional city demand—including Delhi-NCR 10-year diesel guidelines.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValuationFactors;

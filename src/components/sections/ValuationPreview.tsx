import React from "react";
import { ArrowRight, CheckCircle2, Info, ShieldCheck, Sliders } from "lucide-react";

const SAMPLE_BREAKDOWN = [
  { label: "Age & Depreciation Curve", impact: "-18%", width: "68%", tone: "blue" as const },
  { label: "Odometer & Usage Profile", impact: "+2%", width: "84%", tone: "blue" as const },
  { label: "Vehicle & Trim Demand", impact: "+4%", width: "90%", tone: "orange" as const },
  { label: "Condition & Service Record", impact: "+5%", width: "92%", tone: "orange" as const },
];

export const ValuationPreview: React.FC<{ onStartValuation?: () => void }> = ({
  onStartValuation,
}) => {
  return (
    <section
      id="report-preview"
      className="py-20 md:py-28 bg-[#F8FAFC] text-[#0B1220] border-t border-[#E2E8F0]"
    >
      <div className="car-container">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left copy column */}
          <div className="lg:col-span-5 space-y-6">
            <span className="eyebrow-light">Report Preview</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0B1220] leading-[1.08]">
              More Than a Number.
              <br />
              <span className="text-[#0847F5]">A Clearer Picture.</span>
            </h2>
            <p className="text-[#475569] text-base sm:text-lg leading-relaxed">
              Instead of a single unexplained figure, CarPricePro breaks down your estimated market
              range, vehicle specification context, and key valuation adjustments in one structured
              report you can edit, print, or save.
            </p>

            <ul className="space-y-3 pt-2">
              {[
                "Estimated market value & realistic price range",
                "Depreciation & odometer impact breakdown",
                "Instant recalculation when you edit any detail",
                "Downloadable PDF & image report copy",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-[#0B1220]">
                  <CheckCircle2 className="w-5 h-5 text-[#0847F5] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <button
                type="button"
                onClick={onStartValuation}
                className="btn-racing group"
              >
                <span>Generate Your Report</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Right FinTech report mockup */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-[0_24px_60px_-24px_rgba(11,18,32,0.16)] overflow-hidden">
              {/* Report dark studio header */}
              <div className="bg-[#0B1220] text-[#F8FAFC] px-6 sm:px-8 py-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#94A3B8]">
                    <span className="inline-block w-2 h-2 rounded-full bg-[#FF9700]" />
                    <span>Sample Valuation Report</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mt-1 text-white">
                    Hyundai Creta SX (2021)
                  </h3>
                  <p className="text-xs text-[#94A3B8] mt-0.5 tabular-nums">
                    Petrol • Manual • 38,000 km • First Owner
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#172337] border border-white/10 px-3 py-1.5 text-xs font-medium text-[#F8FAFC]">
                  <Info className="w-3.5 h-3.5 text-[#FF9700]" />
                  Illustrative valuation only.
                </span>
              </div>

              {/* Price showcase */}
              <div className="p-6 sm:p-8 space-y-7">
                <div className="grid sm:grid-cols-12 gap-6 items-center">
                  <div className="sm:col-span-7">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      Estimated Market Value
                    </p>
                    <div className="mt-1.5 flex items-baseline gap-3 flex-wrap">
                      <span className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1220] tabular-nums">
                        ₹6.40L – ₹7.20L
                      </span>
                    </div>
                    <p className="text-xs text-[#64748B] mt-1.5">
                      Illustrative midpoint and fair negotiation range for demonstration purposes.
                    </p>
                  </div>

                  <div className="sm:col-span-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4">
                    <div className="flex items-center justify-between text-xs text-[#475569] mb-2">
                      <span className="font-medium flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-[#0847F5]" />
                        Data Completeness
                      </span>
                      <span className="font-semibold text-[#0847F5] tabular-nums">Illustrative</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#E2E8F0] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#0847F5] to-[#FF9700]"
                        style={{ width: "86%" }}
                      />
                    </div>
                    <p className="text-[11px] text-[#64748B] mt-2">
                      Reflects vehicle, condition &amp; service inputs provided
                    </p>
                  </div>
                </div>

                {/* Animated Range Visualizer */}
                <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-5">
                  <div className="flex items-center justify-between text-xs font-medium text-[#475569] mb-3">
                    <span>Estimated Negotiation Spectrum</span>
                    <span className="text-[#0B1220] font-semibold tabular-nums">
                      Midpoint ₹6.80L (Sample)
                    </span>
                  </div>
                  <div className="relative h-3 rounded-full bg-[#E2E8F0]">
                    <div
                      className="absolute inset-y-0 rounded-full bg-gradient-to-r from-[#0847F5] via-[#3B82F6] to-[#FF9700]"
                      style={{ left: "18%", right: "18%" }}
                    />
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-[3px] border-[#FF9700] shadow"
                      style={{ left: "calc(50% - 8px)" }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-[#64748B] mt-2.5 tabular-nums">
                    <span>Conservative: ₹6.40L</span>
                    <span>Market Target: ₹6.80L</span>
                    <span>Well-Maintained High: ₹7.20L</span>
                  </div>
                </div>

                {/* Factor Breakdown */}
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#0B1220] flex items-center gap-1.5">
                      <Sliders className="w-3.5 h-3.5 text-[#0847F5]" />
                      Factors Influencing Estimate
                    </h4>
                    <span className="text-[11px] text-[#64748B]">Illustrative breakdown</span>
                  </div>

                  <div className="space-y-3">
                    {SAMPLE_BREAKDOWN.map((item) => (
                      <div key={item.label} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-[#334155] font-medium">{item.label}</span>
                          <span
                            className={`font-semibold tabular-nums ${
                              item.tone === "orange" ? "text-[#D97706]" : "text-[#0847F5]"
                            }`}
                          >
                            {item.impact}
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-[#F1F5F9] overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              item.tone === "orange" ? "bg-[#FF9700]" : "bg-[#0847F5]"
                            }`}
                            style={{ width: item.width }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="text-[11px] text-[#64748B] pt-2 border-t border-[#E2E8F0]">
                  Illustrative valuation only. Enter your vehicle details above to run the live
                  valuation engine for your specific car.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValuationPreview;

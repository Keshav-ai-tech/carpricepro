import React, { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

interface StoryChapter {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  focusLabel: string;
  highlightZone: "body" | "curve" | "wheels" | "exterior" | "cabin" | "map" | "summary";
  indicatorValue: string;
}

const CHAPTERS: StoryChapter[] = [
  {
    number: "01",
    title: "Vehicle Identity",
    subtitle: "Brand, Model, Trim & Variant",
    description:
      "Your car's make, model, and segment establish its baseline ex-showroom reference and place it on the appropriate Indian resale curve—mass-market hatch, mid-demand sedan, SUV/MPV, or luxury.",
    focusLabel: "Segment Baseline",
    highlightZone: "body",
    indicatorValue: "4 Segment Curves",
  },
  {
    number: "02",
    title: "Age and Depreciation",
    subtitle: "Year-by-Year Residual Curve",
    description:
      "Vehicle age maps directly onto an annual residual value schedule from year 1 through year 15+, modeling steep early depreciation and steadier long-term value retention.",
    focusLabel: "Residual Schedule",
    highlightZone: "curve",
    indicatorValue: "Age 1–15+ Model",
  },
  {
    number: "03",
    title: "Mileage",
    subtitle: "Kilometers Driven vs. Expected Usage",
    description:
      "Total kilometers driven are compared against a 12,000 km/year benchmark for your vehicle's age and segment—rewarding gently driven cars and adjusting high-usage vehicles.",
    focusLabel: "Odometer Ratio",
    highlightZone: "wheels",
    indicatorValue: "12,000 km/yr Baseline",
  },
  {
    number: "04",
    title: "Vehicle Condition",
    subtitle: "Overall State, Paintwork, Dents & Mechanicals",
    description:
      "Your selected condition grade (Excellent, Good, Fair, or Poor) together with paintwork, dent/scratch status, and mechanical issues calibrate the physical wear multiplier.",
    focusLabel: "Condition Multiplier",
    highlightZone: "exterior",
    indicatorValue: "4 Condition Tiers",
  },
  {
    number: "05",
    title: "Ownership and History",
    subtitle: "Owners, Service Records, Accidents & Insurance",
    description:
      "Ownership count (1st to 4+ owners), complete service records, accident history, and active insurance coverage each influence buyer confidence and final valuation weighting.",
    focusLabel: "History & Records",
    highlightZone: "cabin",
    indicatorValue: "1st–4+ Owners",
  },
  {
    number: "06",
    title: "Market Demand",
    subtitle: "Fuel Type, City Market & Regional Rules",
    description:
      "Fuel choice (Petrol, Diesel, CNG, Hybrid, EV), city market tier (Metro, Tier-2, or regional), and NCR 10-year diesel re-registration limits reflect real regional liquidity.",
    focusLabel: "Regional & Fuel Index",
    highlightZone: "map",
    indicatorValue: "Metro / Tier-2 / NCR",
  },
  {
    number: "07",
    title: "Estimated Value",
    subtitle: "Unified Valuation & Realistic Range",
    description:
      "Every multiplier combines within protective valuation bounds to output an estimated price, a ±7% negotiation range, a confidence score, and deterministic comparables.",
    focusLabel: "Final Estimate",
    highlightZone: "summary",
    indicatorValue: "±7% Range Band",
  },
];

interface ScrollValuationStoryProps {
  onStartValuation: () => void;
}

const ScrollValuationStory: React.FC<ScrollValuationStoryProps> = ({
  onStartValuation,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const els = chapterRefs.current.filter(Boolean) as HTMLDivElement[];
    if (els.length === 0 || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.chapterIdx);
            if (!Number.isNaN(idx)) setActiveIndex(idx);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const active = CHAPTERS[activeIndex];

  return (
    <section
      className="py-20 lg:py-28 relative"
      style={{ backgroundColor: "#0B1220", color: "#F8FAFC" }}
    >
      <div className="car-container">
        <div className="max-w-3xl mb-14">
          <span className="eyebrow-dark">Interactive Valuation Journey</span>
          <h2
            className="font-heading font-bold mt-3 text-[#F8FAFC]"
            style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.75rem)" }}
          >
            Every Detail Drives Value.
          </h2>
          <p className="text-base sm:text-lg text-[#94A3B8] mt-4 max-w-2xl">
            Scroll through the seven stages your vehicle passes through inside the CarPricePro
            valuation engine.
          </p>
        </div>

        <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-12 items-start">
          {/* Left: Natural Scrollable Chapters (Mobile-first vertical flow, no scroll hijacking) */}
          <div className="space-y-5">
            {CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={chapter.number}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  data-chapter-idx={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`cursor-pointer rounded-2xl p-6 sm:p-7 border transition-[border-color,background-color] duration-200 ${
                    isActive
                      ? "bg-[#172337] border-[#0847F5] shadow-xl"
                      : "bg-[#172337]/40 border-slate-800/90 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-heading text-xs font-bold px-2.5 py-1 rounded-full tabular-nums ${
                          isActive
                            ? "bg-[#FF9700] text-[#0B1220]"
                            : "bg-[#0B1220] text-[#94A3B8] border border-slate-700"
                        }`}
                      >
                        Chapter {chapter.number}
                      </span>
                      <span className="text-xs font-heading text-[#94A3B8]">
                        {chapter.subtitle}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-heading text-xl sm:text-2xl font-semibold text-[#F8FAFC]">
                    {chapter.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#94A3B8] mt-2.5">
                    {chapter.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right: Pinned Desktop Interactive Automotive Blueprint Stage */}
          <div className="hidden lg:block lg:sticky lg:top-24">
            <div className="rounded-2xl border border-slate-700/80 bg-[#172337] p-8 relative overflow-hidden">
              {/* Studio ambient lighting */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none transition-opacity duration-500"
                style={{
                  background:
                    active.highlightZone === "summary"
                      ? "radial-gradient(circle at 60% 45%, rgba(255, 151, 0, 0.16), rgba(8, 71, 245, 0.12) 55%, transparent 80%)"
                      : "radial-gradient(circle at 55% 45%, rgba(8, 71, 245, 0.22), transparent 72%)",
                }}
              />

              {/* Header telemetry */}
              <div className="relative z-10 flex items-center justify-between pb-5 border-b border-slate-700/70">
                <div>
                  <span className="font-heading text-xs uppercase tracking-[0.14em] text-[#0847F5] font-semibold">
                    {active.focusLabel}
                  </span>
                  <h4 className="font-heading text-2xl font-bold text-[#F8FAFC] mt-1">
                    {active.number} — {active.title}
                  </h4>
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-[#0B1220] border border-slate-700 font-heading text-xs font-semibold text-[#FF9700] tabular-nums">
                  {active.indicatorValue}
                </span>
              </div>

              {/* Dynamic SVG Automotive Engineering Stage */}
              <div className="relative z-10 my-7 rounded-xl bg-[#0B1220] border border-slate-800 p-6">
                <svg
                  viewBox="0 0 560 240"
                  className="w-full h-auto"
                  role="img"
                  aria-label={`Illustration for ${active.title}`}
                >
                  {/* Engineering grid lines */}
                  <line x1="20" y1="190" x2="540" y2="190" stroke="#1E293B" strokeWidth="1.5" />
                  <line x1="20" y1="40" x2="540" y2="40" stroke="#1E293B" strokeWidth="0.75" strokeDasharray="4 6" />

                  {/* Optional Depreciation Curve Layer (Chapter 02 & 07) */}
                  {(active.highlightZone === "curve" || active.highlightZone === "summary") && (
                    <g>
                      <path
                        d="M45 62 C 165 88, 320 132, 515 168"
                        fill="none"
                        stroke="#0847F5"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <circle cx="235" cy="112" r="6" fill="#FF9700" />
                    </g>
                  )}

                  {/* Minimalist Engineering Vehicle Silhouette */}
                  <g transform="translate(82, 56)">
                    <path
                      d="M28,108 L36,72 C42,54 64,46 96,44 L164,12 C188,2 224,0 278,0 L328,0 C362,0 388,18 414,48 L466,60 C482,64 492,78 492,98 L492,114 C492,121 486,126 477,126 L430,126 C430,98 406,82 380,82 C354,82 330,98 330,126 L166,126 C166,98 142,82 116,82 C90,82 66,98 66,126 L36,126 C26,126 23,118 28,108 Z"
                      fill="#172337"
                      stroke={
                        active.highlightZone === "body" || active.highlightZone === "exterior"
                          ? "#FF9700"
                          : "#0847F5"
                      }
                      strokeWidth="2.5"
                    />

                    {/* Cabin / Windows */}
                    <path
                      d="M168,42 L192,12 C206,8 228,8 256,8 L260,42 Z"
                      fill={active.highlightZone === "cabin" ? "rgba(255, 151, 0, 0.25)" : "#0B1220"}
                      stroke={active.highlightZone === "cabin" ? "#FF9700" : "#334155"}
                      strokeWidth="1.5"
                    />
                    <path
                      d="M272,8 L322,8 C348,8 368,20 388,42 L272,42 Z"
                      fill={active.highlightZone === "cabin" ? "rgba(255, 151, 0, 0.25)" : "#0B1220"}
                      stroke={active.highlightZone === "cabin" ? "#FF9700" : "#334155"}
                      strokeWidth="1.5"
                    />

                    {/* Shoulder contour */}
                    <path
                      d="M78,68 L410,64"
                      stroke={active.highlightZone === "exterior" ? "#FF9700" : "#3B6FF8"}
                      strokeWidth="2"
                      strokeLinecap="round"
                    />

                    {/* Wheels (highlighted on Mileage chapter) */}
                    {[116, 380].map((cx) => (
                      <g key={cx} transform={`translate(${cx}, 126)`}>
                        <circle
                          r="30"
                          fill="#0B1220"
                          stroke={active.highlightZone === "wheels" ? "#FF9700" : "#64748B"}
                          strokeWidth={active.highlightZone === "wheels" ? "3.5" : "2.5"}
                        />
                        <circle
                          r="14"
                          fill="#172337"
                          stroke={active.highlightZone === "wheels" ? "#FF9700" : "#0847F5"}
                          strokeWidth="2"
                        />
                      </g>
                    ))}
                  </g>

                  {/* Regional Demand Rings (Chapter 06) */}
                  {active.highlightZone === "map" && (
                    <g transform="translate(480, 66)">
                      <circle r="24" fill="rgba(8, 71, 245, 0.16)" stroke="#0847F5" strokeWidth="1.5" />
                      <circle r="10" fill="#FF9700" />
                    </g>
                  )}
                </svg>
              </div>

              {/* Chapter Progress Bar + Action */}
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-1.5">
                  {CHAPTERS.map((c, idx) => (
                    <button
                      key={c.number}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Select chapter ${c.number}`}
                      className={`h-2 rounded-full transition-all duration-200 ${
                        idx === activeIndex
                          ? "w-8 bg-[#FF9700]"
                          : "w-2 bg-slate-700 hover:bg-[#0847F5]"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={onStartValuation}
                  className="btn-racing py-2.5 px-5 text-xs sm:text-sm"
                >
                  Run Your Valuation
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScrollValuationStory;

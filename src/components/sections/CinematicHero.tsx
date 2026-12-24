import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Compass, Gauge, Layers } from "lucide-react";
import heroCar from "@/assets/redesign/hero-car-portrait.webp";

interface CinematicHeroProps {
  onStartValuation: () => void;
  onHowItWorks: () => void;
}

const CinematicHero: React.FC<CinematicHeroProps> = ({
  onStartValuation,
  onHowItWorks,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || coarsePointer) return;

    const el = sectionRef.current;
    if (!el) return;

    let rafId = 0;
    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setPointerOffset({ x: nx * 14, y: ny * 10 });
      });
    };

    const onLeave = () => {
      cancelAnimationFrame(rafId);
      setPointerOffset({ x: 0, y: 0 });
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-20"
      style={{ backgroundColor: "#0B1220", color: "#F8FAFC" }}
    >
      {/* Engineering Grid & Electric Blue Studio Lighting */}
      <div className="absolute inset-0 studio-grid-dark pointer-events-none" />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 72% 48%, rgba(8, 71, 245, 0.28), rgba(8, 71, 245, 0.06) 55%, transparent 78%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-52 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, #0B1220 0%, rgba(11, 18, 32, 0.6) 55%, transparent 100%)",
        }}
      />

      <div className="car-container relative z-10 flex-1 flex items-center py-10 lg:py-16">
        <div className="grid lg:grid-cols-[1.08fr_0.92fr] gap-12 lg:gap-10 items-center w-full">
          {/* Left Editorial Copy */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#172337] border border-slate-700/70 mb-7">
              <span className="w-2 h-2 rounded-full bg-[#FF9700]" aria-hidden="true" />
              <span className="font-heading text-xs font-semibold tracking-[0.14em] uppercase text-[#CBD5E1]">
                CarPricePro Automotive Intelligence
              </span>
            </div>

            <h1
              className="font-heading font-bold tracking-[-0.035em] text-[#F8FAFC] leading-[0.98]"
              style={{ fontSize: "clamp(2.85rem, 6vw, 5.25rem)" }}
            >
              Know Your Car.
              <br />
              <span className="text-[#0847F5]">Know Its Worth.</span>
            </h1>

            <p className="font-heading text-xl sm:text-2xl font-medium text-[#CBD5E1] mt-5">
              Your car&apos;s value. Beyond guesswork.
            </p>

            <p className="text-base sm:text-lg leading-relaxed text-[#94A3B8] mt-4 max-w-xl">
              Discover your car&apos;s estimated market value through an intelligent valuation
              system that considers vehicle details, depreciation, condition, and relevant
              market factors.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-9">
              <button
                type="button"
                onClick={onStartValuation}
                className="btn-racing px-7 py-4 text-base"
              >
                Get My Car Valuation
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onHowItWorks}
                className="btn-outline-dark px-6 py-4 text-base"
              >
                See How It Works
              </button>
            </div>

            {/* Factual engine highlights (no fabricated stats) */}
            <div className="grid grid-cols-3 gap-4 pt-8 mt-10 border-t border-slate-800/90 max-w-xl">
              <div>
                <div className="font-heading text-lg sm:text-xl font-semibold text-[#F8FAFC] tabular-nums">
                  28 Makes
                </div>
                <div className="text-xs text-[#94A3B8] mt-0.5">
                  Indian &amp; global brands
                </div>
              </div>
              <div className="border-l border-slate-800 pl-4">
                <div className="font-heading text-lg sm:text-xl font-semibold text-[#F8FAFC] tabular-nums">
                  278 Models
                </div>
                <div className="text-xs text-[#94A3B8] mt-0.5">
                  Segment residual curves
                </div>
              </div>
              <div className="border-l border-slate-800 pl-4">
                <div className="font-heading text-lg sm:text-xl font-semibold text-[#FF9700] tabular-nums">
                  3 Steps
                </div>
                <div className="text-xs text-[#94A3B8] mt-0.5">
                  Instant PDF &amp; breakdown
                </div>
              </div>
            </div>
          </div>

          {/* Right Studio Automotive Showcase */}
          <div className="relative">
            <div
              className="relative rounded-2xl overflow-hidden border border-slate-700/60 bg-[#172337] shadow-2xl transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${pointerOffset.x}px, ${pointerOffset.y}px, 0)`,
              }}
            >
              {/* Studio Rim Light */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none z-10"
                style={{
                  background:
                    "radial-gradient(circle at 80% 20%, rgba(255, 151, 0, 0.14), transparent 45%), linear-gradient(180deg, rgba(8, 71, 245, 0.08) 0%, rgba(11, 18, 32, 0.65) 100%)",
                }}
              />

              {/* Subtle engineering scan line */}
              <div
                aria-hidden="true"
                className="scan-beam absolute inset-x-0 top-0 h-20 pointer-events-none z-10"
                style={{
                  background:
                    "linear-gradient(180deg, transparent, rgba(8, 71, 245, 0.28), transparent)",
                }}
              />

              <img
                src={heroCar}
                alt="Studio-lit SUV showcased on the CarPricePro valuation stage"
                width={896}
                height={1344}
                // @ts-expect-error fetchpriority attribute is standard in modern browsers
                fetchpriority="high"
                decoding="async"
                className="w-full h-[380px] sm:h-[460px] lg:h-[520px] object-cover object-center"
              />

              {/* Minimal Telemetry Overlays */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0B1220]/85 border border-slate-700/80 backdrop-blur-md">
                <Compass className="w-3.5 h-3.5 text-[#0847F5]" />
                <span className="font-heading text-xs font-medium text-[#F8FAFC]">
                  Segment Depreciation Curve
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 z-20 grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-[#0B1220]/90 border border-slate-700/80 backdrop-blur-md">
                  <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
                    <Gauge className="w-3.5 h-3.5 text-[#0847F5]" />
                    <span>Usage Benchmark</span>
                  </div>
                  <div className="font-heading text-sm font-semibold text-[#F8FAFC] mt-1 tabular-nums">
                    12,000 km / year
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#0B1220]/90 border border-slate-700/80 backdrop-blur-md">
                  <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
                    <Layers className="w-3.5 h-3.5 text-[#FF9700]" />
                    <span>Output Format</span>
                  </div>
                  <div className="font-heading text-sm font-semibold text-[#F8FAFC] mt-1">
                    Range + Breakdown
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="relative z-10 pb-6 flex justify-center">
        <a
          href="#showcase"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("showcase")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="inline-flex flex-col items-center gap-1.5 text-xs font-heading tracking-[0.14em] uppercase text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
        >
          <span>Explore Vehicle Showcase</span>
          <ChevronDown className="w-4 h-4 text-[#0847F5]" />
        </a>
      </div>
    </section>
  );
};

export default CinematicHero;

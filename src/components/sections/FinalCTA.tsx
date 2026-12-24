import React from "react";
import { ArrowUpRight } from "lucide-react";
import cretaImg from "@/assets/redesign/car-creta.webp";

export const FinalCTA: React.FC<{ onStartValuation?: () => void }> = ({
  onStartValuation,
}) => {
  return (
    <section className="relative py-24 md:py-32 bg-[#0B1220] text-[#F8FAFC] overflow-hidden">
      {/* Studio electric blue radial lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 35%, rgba(8, 71, 245, 0.28) 0%, rgba(11, 18, 32, 0.92) 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[480px] h-28 blur-3xl opacity-30"
        style={{
          background: "radial-gradient(circle, #FF9700 0%, transparent 70%)",
        }}
      />

      <div className="car-container relative z-10 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <span className="eyebrow-dark justify-center">
            <span className="w-2 h-2 rounded-full bg-[#FF9700]" />
            Ready In Three Steps
          </span>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.05]">
            Your Car. Your Value.
            <br />
            <span className="text-[#FF9700]">Your Decision.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#94A3B8] max-w-xl mx-auto leading-relaxed">
            Understand what your car could be worth before making your next move.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onStartValuation}
              className="btn-racing group text-base px-8 py-4"
            >
              <span>Discover My Car&apos;s Value</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Studio vehicle presentation */}
        <div className="mt-12 max-w-3xl mx-auto relative">
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#172337]/60">
            <img
              src={cretaImg}
              alt="Automotive studio silhouette showcase"
              loading="lazy"
              decoding="async"
              width={1200}
              height={675}
              className="w-full h-56 sm:h-72 object-cover object-center opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220] via-transparent to-[#0B1220]/30" />
            <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#0847F5] to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;

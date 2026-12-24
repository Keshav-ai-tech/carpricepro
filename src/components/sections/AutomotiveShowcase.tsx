import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Cpu, MapPin, Shield, Wrench } from "lucide-react";
import carSwift from "@/assets/redesign/car-swift.webp";
import carCreta from "@/assets/redesign/car-creta.webp";
import carNexon from "@/assets/redesign/car-nexon.webp";
import carCity from "@/assets/redesign/car-city.webp";
import carInnova from "@/assets/redesign/car-innova.webp";
import carScorpio from "@/assets/redesign/car-scorpio.webp";

interface ShowcaseVehicle {
  id: string;
  label: string;
  segment: string;
  fuel: string;
  img: string;
  note: string;
}

const VEHICLES: ShowcaseVehicle[] = [
  {
    id: "creta",
    label: "Hyundai Creta",
    segment: "Segment 3 · SUV",
    fuel: "Petrol / Diesel",
    img: carCreta,
    note: "Strong urban SUV demand keeps multi-year residual retention elevated.",
  },
  {
    id: "swift",
    label: "Maruti Swift",
    segment: "Segment 1 · High-Demand Hatch",
    fuel: "Petrol / CNG",
    img: carSwift,
    note: "High liquidity in metro and Tier-2 markets moderates early depreciation.",
  },
  {
    id: "city",
    label: "Honda City",
    segment: "Segment 2 · Executive Sedan",
    fuel: "Petrol / Hybrid",
    img: carCity,
    note: "Condition, service history, and ownership count heavily shape sedan pricing.",
  },
  {
    id: "nexon",
    label: "Tata Nexon",
    segment: "Segment 1 · Compact SUV",
    fuel: "Petrol / Diesel / EV",
    img: carNexon,
    note: "Fuel choice and metro demand bands visibly shift resale multipliers.",
  },
  {
    id: "innova",
    label: "Toyota Innova",
    segment: "Segment 3 · MPV",
    fuel: "Diesel / Hybrid",
    img: carInnova,
    note: "Long-term durability supports resale, with NCR 10-year diesel rules factored in.",
  },
  {
    id: "scorpio",
    label: "Mahindra Scorpio",
    segment: "Segment 3 · Body-on-Frame SUV",
    fuel: "Diesel",
    img: carScorpio,
    note: "Regional demand and mileage vs. age expectations drive the adjustment band.",
  },
];

interface Hotspot {
  id: string;
  label: string;
  xPct: number;
  yPct: number;
  icon: React.ComponentType<{ className?: string }>;
  detail: string;
  engineInput: string;
}

const HOTSPOTS: Hotspot[] = [
  {
    id: "powertrain",
    label: "Powertrain & Fuel",
    xPct: 72,
    yPct: 48,
    icon: Cpu,
    detail:
      "Fuel type (Petrol, Diesel, CNG, Hybrid, EV) and transmission type adjust market desirability and regional compliance.",
    engineInput: "Step 1 · Fuel & Transmission",
  },
  {
    id: "odometer",
    label: "Odometer & Wear",
    xPct: 30,
    yPct: 68,
    icon: Wrench,
    detail:
      "Driven kilometers are benchmarked against 12,000 km per year for your vehicle's age and segment.",
    engineInput: "Step 2 · Kilometers Driven",
  },
  {
    id: "body",
    label: "Exterior & Condition",
    xPct: 50,
    yPct: 38,
    icon: Shield,
    detail:
      "Overall condition rating, repainting, dents, mechanical issues, and accident history adjust the condition multiplier.",
    engineInput: "Step 2 · Condition & History",
  },
  {
    id: "registration",
    label: "City & Registration",
    xPct: 18,
    yPct: 50,
    icon: MapPin,
    detail:
      "Metro, Tier-2, or regional registration city—plus Delhi-NCR diesel age regulations—refine the local market band.",
    engineInput: "Step 3 · Registration City",
  },
];

interface AutomotiveShowcaseProps {
  onStartValuation: () => void;
}

const AutomotiveShowcase: React.FC<AutomotiveShowcaseProps> = ({ onStartValuation }) => {
  const [selectedVehicleIdx, setSelectedVehicleIdx] = useState(0);
  const [activeHotspotId, setActiveHotspotId] = useState<string>(HOTSPOTS[0].id);

  const vehicle = VEHICLES[selectedVehicleIdx];
  const activeHotspot = HOTSPOTS.find((h) => h.id === activeHotspotId) ?? HOTSPOTS[0];

  return (
    <section
      id="showcase"
      className="relative py-20 lg:py-28 overflow-hidden"
      style={{ backgroundColor: "#172337", color: "#F8FAFC" }}
    >
      <div className="car-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="eyebrow-dark">Interactive Studio Showcase</span>
            <h2
              className="font-heading font-bold mt-3 text-[#F8FAFC]"
              style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
            >
              Inspect What Shapes Value Across Segments
            </h2>
          </div>
          <p className="text-sm text-[#94A3B8] max-w-md leading-relaxed">
            Switch between representative Indian vehicle segments and select engineering points
            to see which details you enter in the configurator affect pricing.
          </p>
        </div>

        {/* Segment Selector */}
        <div
          role="tablist"
          aria-label="Representative vehicle segments"
          className="flex flex-wrap gap-2.5 mb-8"
        >
          {VEHICLES.map((v, idx) => {
            const active = idx === selectedVehicleIdx;
            return (
              <button
                key={v.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedVehicleIdx(idx)}
                className={`px-4 py-2.5 rounded-full font-heading text-xs sm:text-sm font-medium transition-colors border ${
                  active
                    ? "bg-[#0847F5] text-[#F8FAFC] border-[#0847F5]"
                    : "bg-[#0B1220]/70 text-[#CBD5E1] border-slate-700/80 hover:border-[#0847F5]"
                }`}
              >
                {v.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Stage */}
        <div className="grid lg:grid-cols-[1.35fr_0.65fr] gap-6 items-stretch">
          <div className="relative rounded-2xl overflow-hidden border border-slate-700/80 bg-[#0B1220] min-h-[340px] sm:min-h-[440px]">
            <img
              src={vehicle.img}
              alt={`${vehicle.label} — ${vehicle.segment}`}
              loading="lazy"
              decoding="async"
              className="w-full h-full max-h-[480px] object-cover object-center transition-opacity duration-300"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(11, 18, 32, 0.25) 0%, rgba(11, 18, 32, 0.72) 100%)",
              }}
            />

            {/* Engineering Hotspots */}
            {HOTSPOTS.map((spot) => {
              const isSelected = spot.id === activeHotspotId;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveHotspotId(spot.id)}
                  aria-label={`Inspect ${spot.label}`}
                  aria-pressed={isSelected}
                  style={{ left: `${spot.xPct}%`, top: `${spot.yPct}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group focus-visible:outline-none"
                >
                  <span
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-heading font-semibold backdrop-blur-md transition-colors ${
                      isSelected
                        ? "bg-[#FF9700] text-[#0B1220] border-[#FF9700] shadow-lg"
                        : "bg-[#0B1220]/85 text-[#F8FAFC] border-[#0847F5] hover:bg-[#0847F5]"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isSelected ? "bg-[#0B1220]" : "bg-[#0847F5]"
                      }`}
                    />
                    <span className="hidden sm:inline">{spot.label}</span>
                  </span>
                </button>
              );
            })}

            <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-heading text-xs uppercase tracking-[0.12em] text-[#94A3B8]">
                  {vehicle.segment} · {vehicle.fuel}
                </div>
                <div className="font-heading text-xl font-bold text-[#F8FAFC]">
                  {vehicle.label}
                </div>
              </div>
              <span className="text-xs px-3 py-1 rounded-full bg-[#172337]/90 border border-slate-600/70 text-[#CBD5E1]">
                Based on user-entered vehicle details
              </span>
            </div>
          </div>

          {/* Technical Callout Inspector */}
          <div className="rounded-2xl border border-slate-700/80 bg-[#0B1220] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <span className="font-heading text-xs uppercase tracking-[0.12em] text-[#0847F5] font-semibold">
                  Technical Annotation
                </span>
                <span className="font-heading text-xs text-[#94A3B8]">
                  {activeHotspot.engineInput}
                </span>
              </div>

              <div className="mt-6">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#0847F5]/15 border border-[#0847F5]/40 text-[#3B6FF8] mb-4">
                  <activeHotspot.icon className="w-5 h-5" />
                </div>
                <h3 className="font-heading text-2xl font-semibold text-[#F8FAFC]">
                  {activeHotspot.label}
                </h3>
                <p className="text-sm leading-relaxed text-[#94A3B8] mt-3">
                  {activeHotspot.detail}
                </p>
              </div>

              <div className="mt-6 p-4 rounded-xl bg-[#172337] border border-slate-700/70">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FF9700] shrink-0 mt-0.5" />
                  <p className="text-xs leading-relaxed text-[#CBD5E1]">{vehicle.note}</p>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-800">
              <button
                type="button"
                onClick={onStartValuation}
                className="btn-racing w-full py-3.5 text-sm"
              >
                Value Your Own Car
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AutomotiveShowcase;

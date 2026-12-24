import React from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { carMakes } from "@/utils/carData";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { useCanonical } from "@/hooks/useCanonical";
import { ArrowRight } from "lucide-react";

import marutiLogo from "@/assets/logos/maruti-logo.png";
import hyundaiLogo from "@/assets/logos/hyundai-logo.png";
import tataLogo from "@/assets/logos/tata-logo.png";
import mahindraLogo from "@/assets/logos/mahindra-logo.png";
import kiaLogo from "@/assets/logos/kia-logo.png";
import hondaLogo from "@/assets/logos/honda-logo.png";
import toyotaLogo from "@/assets/logos/toyota-logo.png";
import mercedesLogo from "@/assets/logos/mercedes-logo.png";
import bmwLogo from "@/assets/logos/bmw-logo.png";
import audiLogo from "@/assets/logos/audi-logo.png";
import volkswagenLogo from "@/assets/logos/volkswagen-logo.png";
import skodaLogo from "@/assets/logos/skoda-logo.png";
import renaultLogo from "@/assets/logos/renault-logo.png";
import nissanLogo from "@/assets/logos/nissan-logo.png";
import mgLogo from "@/assets/logos/mg-logo.png";
import jeepLogo from "@/assets/logos/jeep-logo.png";
import fordLogo from "@/assets/logos/ford-logo.png";
import citroenLogo from "@/assets/logos/citroen-logo.png";
import bydLogo from "@/assets/logos/byd-logo.png";
import volvoLogo from "@/assets/logos/volvo-logo.png";
import lexusLogo from "@/assets/logos/lexus-logo.png";
import jaguarLogo from "@/assets/logos/jaguar-logo.png";
import landroverLogo from "@/assets/logos/landrover-logo.png";
import porscheLogo from "@/assets/logos/porsche-logo.png";
import miniLogo from "@/assets/logos/mini-logo.png";
import maseratiLogo from "@/assets/logos/maserati-logo.png";
import isuzuLogo from "@/assets/logos/isuzu-logo.png";
import forceLogo from "@/assets/logos/force-logo.png";

const logoMap: Record<string, string> = {
  maruti: marutiLogo, hyundai: hyundaiLogo, tata: tataLogo, mahindra: mahindraLogo,
  kia: kiaLogo, honda: hondaLogo, toyota: toyotaLogo, mercedes: mercedesLogo,
  bmw: bmwLogo, audi: audiLogo, volkswagen: volkswagenLogo, skoda: skodaLogo,
  renault: renaultLogo, nissan: nissanLogo, mg: mgLogo, jeep: jeepLogo,
  ford: fordLogo, citroen: citroenLogo, byd: bydLogo, volvo: volvoLogo,
  lexus: lexusLogo, jaguar: jaguarLogo, landrover: landroverLogo, porsche: porscheLogo,
  mini: miniLogo, maserati: maseratiLogo, isuzu: isuzuLogo, force: forceLogo,
};

const AllBrands: React.FC = () => {
  useScrollToTop();
  useCanonical("/brands");

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0B1220]">
      <Navbar />

      <main className="flex-grow">
        <section className="pt-32 pb-16 bg-[#0B1220] text-[#F8FAFC] studio-grid-dark">
          <div className="car-container">
            <span className="eyebrow-dark">
              <span className="w-2 h-2 rounded-full bg-[#FF9700]" />
              Brand Directory
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mt-3">
              Supported Car <span className="text-[#FF9700]">Brands</span>
            </h1>
            <p className="text-base sm:text-lg text-[#94A3B8] mt-4 max-w-2xl leading-relaxed">
              Instant valuations across all {carMakes.length} supported domestic and international
              manufacturers.
            </p>
          </div>
        </section>

        <section className="py-14 md:py-20 bg-[#F8FAFC]">
          <div className="car-container">
            <div className="flex flex-wrap gap-2.5 mb-12 pb-6 border-b border-[#E2E8F0]">
              {["All Brands", "Hatchback", "Sedan", "SUV", "Petrol", "Diesel"].map((p, i) => (
                <span
                  key={p}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border ${
                    i === 0
                      ? "bg-[#0847F5]/10 border-[#0847F5] text-[#0847F5]"
                      : "bg-white border-[#E2E8F0] text-[#475569]"
                  }`}
                >
                  {p}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {carMakes.map((make) => (
                <Link
                  to="/"
                  key={make.id}
                  className="group block text-center rounded-2xl bg-white border border-[#E2E8F0] p-5 transition-all duration-200 hover:border-[#0847F5] hover:shadow-[0_18px_40px_-24px_rgba(8,71,245,0.28)]"
                  aria-label={`Value your ${make.name}`}
                >
                  <div className="overflow-hidden mx-auto flex items-center justify-center rounded-xl aspect-[4/3] bg-[#F8FAFC] p-4">
                    <img
                      src={logoMap[make.id] || marutiLogo}
                      alt={`${make.name} logo`}
                      className="object-contain max-w-[65%] max-h-[65%] transition-transform duration-300 group-hover:scale-110"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="font-heading text-base font-semibold text-[#0B1220] group-hover:text-[#0847F5] mt-4 transition-colors">
                    {make.name}
                  </h3>
                  <p className="text-xs font-medium text-[#FF9700] mt-1.5">Value Now →</p>
                </Link>
              ))}
            </div>

            <div className="text-center mt-20 pt-14 border-t border-[#E2E8F0]">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0B1220]">
                Ready to value your car?
              </h2>
              <p className="text-[#475569] text-base mt-3 max-w-md mx-auto">
                Configure your vehicle&apos;s brand, model, mileage, and condition in three fast
                steps.
              </p>
              <Link to="/" className="btn-racing mt-7 inline-flex">
                <span>Get Car Valuation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AllBrands;

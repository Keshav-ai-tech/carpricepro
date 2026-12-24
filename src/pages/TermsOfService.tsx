import React from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { useCanonical } from "@/hooks/useCanonical";
import { ArrowLeft } from "lucide-react";

const TermsOfService: React.FC = () => {
  useScrollToTop();
  useCanonical("/terms");

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0B1220]">
      <Navbar />
      <main className="flex-grow">
        <section className="pt-32 pb-14 bg-[#0B1220] text-[#F8FAFC] studio-grid-dark">
          <div className="car-container max-w-4xl">
            <span className="eyebrow-dark">Legal</span>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mt-3">
              Terms and Conditions
            </h1>
            <p className="text-[#94A3B8] text-sm sm:text-base mt-3">
              Guidelines governing use of the CarPricePro estimation platform.
            </p>
          </div>
        </section>

        <section className="py-14 bg-[#F8FAFC]">
          <div className="car-container max-w-4xl space-y-6 text-[#334155] leading-relaxed">
            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 space-y-5">
              <h2 className="font-heading text-xl font-bold text-[#0B1220]">
                1. Valuation Disclaimer
              </h2>
              <p className="text-sm sm:text-base">
                This valuation is an estimate based on the information provided. The actual selling
                price may vary depending on vehicle inspection, market conditions, and buyer demand.
              </p>

              <h2 className="font-heading text-xl font-bold text-[#0B1220]">
                2. Non-Binding Informational Use
              </h2>
              <p className="text-sm sm:text-base">
                Estimates displayed on CarPricePro do not constitute a purchase offer, appraisal
                guarantee, or financial commitment. Always verify physical condition and vehicle
                documentation before concluding a transaction.
              </p>

              <h2 className="font-heading text-xl font-bold text-[#0B1220]">
                3. Contact
              </h2>
              <p className="text-sm sm:text-base">
                Questions about these terms may be sent to{" "}
                <a
                  href="mailto:info.carpricepro555@gmail.com"
                  className="text-[#0847F5] underline"
                >
                  info.carpricepro555@gmail.com
                </a>
                .
              </p>
            </div>

            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#0847F5] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to CarPricePro
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default TermsOfService;

import React from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { useCanonical } from "@/hooks/useCanonical";
import { ArrowLeft } from "lucide-react";

const PrivacyPolicy: React.FC = () => {
  useScrollToTop();
  useCanonical("/privacy");

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0B1220]">
      <Navbar />
      <main className="flex-grow">
        <section className="pt-32 pb-14 bg-[#0B1220] text-[#F8FAFC] studio-grid-dark">
          <div className="car-container max-w-4xl">
            <span className="eyebrow-dark">Legal</span>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mt-3">
              Privacy Policy
            </h1>
            <p className="text-[#94A3B8] text-sm sm:text-base mt-3">
              How CarPricePro handles vehicle configuration inputs and optional contact requests.
            </p>
          </div>
        </section>

        <section className="py-14 bg-[#F8FAFC]">
          <div className="car-container max-w-4xl space-y-6 text-[#334155] leading-relaxed">
            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 space-y-5">
              <h2 className="font-heading text-xl font-bold text-[#0B1220]">
                1. Information You Provide
              </h2>
              <p className="text-sm sm:text-base">
                When calculating an estimate, you provide vehicle details including make, model,
                variant, manufacturing year, fuel type, transmission, odometer reading, ownership
                count, condition flags, and registration city/plate details. If you choose to submit
                a contact or offer inquiry, you optionally provide your name, phone number, or email
                address.
              </p>

              <h2 className="font-heading text-xl font-bold text-[#0B1220]">
                2. How Information Is Used
              </h2>
              <p className="text-sm sm:text-base">
                Vehicle attributes are processed to calculate your estimated market valuation range
                and generate your downloadable report. Contact details submitted through optional
                inquiry forms are used solely to respond to your request.
              </p>

              <h2 className="font-heading text-xl font-bold text-[#0B1220]">
                3. Contact
              </h2>
              <p className="text-sm sm:text-base">
                For questions regarding data or privacy, contact us at{" "}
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

export default PrivacyPolicy;

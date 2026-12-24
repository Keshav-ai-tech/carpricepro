import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: "How does CarPricePro calculate my car's value?",
    answer:
      "CarPricePro takes your vehicle details across three steps—make, model, variant, manufacturing year, transmission, fuel type, kilometers driven, ownership count, service and accident records, city/region, and overall condition—and passes them through our multi-factor valuation engine to produce an estimated resale price and range.",
  },
  {
    question: "Is the estimated value a guaranteed selling price?",
    answer:
      "No. The valuation is an estimate based on the information you provide. Actual transaction prices depend on physical inspection, mechanical wear, documentation, local buyer demand, and negotiation.",
  },
  {
    question: "What factors affect my car's resale value?",
    answer:
      "Resale value is shaped by brand and model popularity, variant and fuel type, vehicle age and depreciation curve, kilometers driven, number of previous owners, exterior/interior/mechanical condition, service history, accident record, and regional demand.",
  },
  {
    question: "Does mileage affect car valuation?",
    answer:
      "Yes. Higher odometer readings generally accelerate depreciation relative to the vehicle's age, whereas lower-mileage, well-maintained cars typically command higher resale estimates.",
  },
  {
    question: "Can I edit my vehicle details?",
    answer:
      "Yes. From your valuation result screen, you can jump back to any step of the form to update vehicle information, mileage, or condition and recalculate immediately without starting over.",
  },
  {
    question: "Why might my estimated value differ from a dealer's quotation?",
    answer:
      "Dealer quotes often factor in refurbishment margins, inventory holding costs, floor-plan financing, and immediate trade-in convenience. An independent market estimate gives you an informed reference before negotiating.",
  },
  {
    question: "How does vehicle condition affect resale value?",
    answer:
      "Exterior paint and body integrity, tire wear, interior upkeep, documented servicing, and accident history directly influence buyer confidence and adjust the final valuation range up or down.",
  },
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 md:py-28 bg-[#F8FAFC] text-[#0B1220]">
      <div className="car-container max-w-4xl">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="eyebrow-light">Frequently Asked Questions</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1220]">
            Clear Answers Before You Value Your Car.
          </h2>
          <p className="text-[#475569] text-base">
            Everything you need to know about how CarPricePro works and what your estimate means.
          </p>
        </div>

        <div className="divide-y divide-[#E2E8F0] rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden shadow-sm">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div
                key={item.question}
                className={`transition-colors ${isOpen ? "bg-[#F8FAFC]" : "bg-white"}`}
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0847F5] focus-visible:ring-inset"
                >
                  <span
                    className={`font-semibold text-base sm:text-lg transition-colors ${
                      isOpen ? "text-[#0847F5]" : "text-[#0B1220]"
                    }`}
                  >
                    {item.question}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "bg-[#0847F5] text-white"
                        : "bg-[#F1F5F9] text-[#475569]"
                    }`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 pt-0 text-sm sm:text-base text-[#475569] leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;

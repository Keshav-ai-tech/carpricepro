import { describe, it } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "../src/components/ui/tooltip";
import Index from "../src/pages/Index";
import AboutUs from "../src/pages/AboutUs";
import ContactUs from "../src/pages/ContactUs";
import AllBrands from "../src/pages/AllBrands";
import Articles from "../src/pages/Articles";
import PrivacyPolicy from "../src/pages/PrivacyPolicy";
import TermsOfService from "../src/pages/TermsOfService";
import NotFound from "../src/pages/NotFound";
import ValuationResult from "../src/components/ValuationResult";
import { calculateValuation } from "../src/utils/valuationCalculator";

const renderRoute = (node: React.ReactElement, route = "/") => {
  const qc = new QueryClient();
  const origErr = console.error;
  console.error = (...args: unknown[]) => {
    if (typeof args[0] === "string" && args[0].includes("useLayoutEffect")) return;
    origErr(...args);
  };
  try {
    return renderToString(
      React.createElement(
        QueryClientProvider,
        { client: qc },
        React.createElement(
          TooltipProvider,
          null,
          React.createElement(MemoryRouter, { initialEntries: [route] }, node),
        ),
      ),
    );
  } finally {
    console.error = origErr;
  }
};

describe("UI route & report SSR smoke checks", () => {
  it("renders all primary and legal routes without throwing", () => {
    const routes: Array<[string, React.ReactElement, string]> = [
      ["Index", React.createElement(Index), "/"],
      ["AboutUs", React.createElement(AboutUs), "/about"],
      ["ContactUs", React.createElement(ContactUs), "/contact"],
      ["AllBrands", React.createElement(AllBrands), "/brands"],
      ["Articles", React.createElement(Articles), "/articles"],
      ["PrivacyPolicy", React.createElement(PrivacyPolicy), "/privacy"],
      ["TermsOfService", React.createElement(TermsOfService), "/terms"],
      ["NotFound", React.createElement(NotFound), "/unknown"],
    ];

    for (const [name, el, path] of routes) {
      const html = renderRoute(el, path);
      assert.ok(html.length > 400, `${name} rendered unexpectedly short output`);
    }
  });

  it("renders ValuationResult with required disclaimer and real engine data", () => {
    const sample = calculateValuation({
      make: "hyundai",
      model: "creta",
      year: 2021,
      kilometers: 38000,
      ownerNumber: 1,
      fuelType: "petrol",
      transmission: "manual",
      bodyType: "suv",
      condition: "good",
      accidentHistory: false,
      serviceRecords: true,
      hasMechanicalIssues: false,
      hasPaintWork: false,
      hasDents: false,
      registrationState: "dl",
      registrationCity: "delhi",
      challanPending: false,
      insuranceType: "comprehensive",
      purchasePrice: 1450000,
    });

    const html = renderRoute(
      React.createElement(ValuationResult, {
        make: "Hyundai",
        model: "Creta",
        year: 2021,
        estimatedValue: sample.estimatedValue,
        valueRange: sample.valueRange,
        confidenceScore: sample.confidenceScore,
        marketDemand: sample.marketDemand,
        valuationBreakdown: sample.valuationBreakdown,
        multiplierBreakdown: sample.multiplierBreakdown,
        comparables: sample.comparables,
        resetForm: () => {},
        purchasePrice: 1450000,
      }),
    );

    assert.ok(
      html.includes(
        "This valuation is an estimate based on the information provided. The actual selling price may vary depending on vehicle inspection, market conditions, and buyer demand.",
      ),
    );
    assert.ok(!html.includes("Syne"), "Print/legacy font leak detected");
  });
});

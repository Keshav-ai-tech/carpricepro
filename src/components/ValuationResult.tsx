import React, { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { format, addDays } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { escapeHtml } from "@/lib/sanitize";
import { FileText, FileImage, Pencil, Printer, RotateCcw, ShieldCheck } from "lucide-react";

interface ValuationResultProps {
  make: string;
  model: string;
  year: number;
  estimatedValue: number;
  valueRange: {
    min: number;
    max: number;
  };
  originalValue?: number;
  depreciation?: number;
  depreciationPercentage?: number;
  confidenceScore?: number;
  marketDemand?: string;
  insuranceType?: string;
  valuationBreakdown?: {
    baseValue: number;
    ageImpact: number;
    kilometersImpact: number;
    conditionImpact: number;
    historyImpact: number;
    marketDemandImpact: number;
    locationImpact: number;
  };
  multiplierBreakdown?: {
    segment: number;
    age: number;
    ageResidualPct: number;
    kmMultiplier: number;
    kmBandLabel: string;
    ownerMultiplier: number;
    conditionMultiplier: number;
    fuelMultiplier: number;
    locationMultiplier: number;
    finalValue: number;
  };
  comparables?: Array<{
    description: string;
    price: number;
    difference: string;
  }>;
  resetForm: () => void;
  onEditSection?: (step: number) => void;
  validUntil?: Date;
  cityFactorDescription?: string;
  purchasePrice?: number;
}

const formatCurrency = (value: number): string => {
  if (value >= 100000) {
    const lakhs = value / 100000;
    return `₹ ${lakhs.toFixed(2)} Lakh`;
  }
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);
};

const SectionEditButton = ({
  onClick,
  label,
  dark = false,
}: {
  onClick: () => void;
  label: string;
  dark?: boolean;
}) => (
  <Button
    variant="ghost"
    size="sm"
    onClick={onClick}
    className={
      dark
        ? "text-[#94A3B8] hover:text-white hover:bg-white/10 gap-1.5 text-xs"
        : "text-[#0847F5] hover:text-[#0847F5] hover:bg-[#0847F5]/10 gap-1.5 text-xs"
    }
  >
    <Pencil className="h-3 w-3" />
    Edit {label}
  </Button>
);

const ValuationResult = ({
  make,
  model,
  year,
  estimatedValue,
  valueRange,
  originalValue,
  depreciation,
  depreciationPercentage,
  confidenceScore,
  marketDemand,
  insuranceType,
  valuationBreakdown,
  multiplierBreakdown,
  comparables,
  resetForm,
  onEditSection,
  validUntil,
  cityFactorDescription,
  purchasePrice,
}: ValuationResultProps) => {
  const { toast } = useToast();
  const reportRef = useRef<HTMLDivElement>(null);
  const today = new Date();
  const validityDate = validUntil || addDays(today, 5);
  
  const getConfidenceColor = (score: number | undefined) => {
    if (!score) return "bg-gray-500";
    if (score >= 85) return "bg-green-500";
    if (score >= 70) return "bg-yellow-500";
    return "bg-orange-500";
  };
  
  const getDemandBadge = (demand: string | undefined) => {
    if (!demand) return null;
    switch (demand) {
      case "High":
        return <Badge className="bg-green-500">High Demand</Badge>;
      case "Average":
        return <Badge className="bg-yellow-500">Average Demand</Badge>;
      case "Below Average":
        return <Badge className="bg-orange-500">Below Average Demand</Badge>;
      default:
        return null;
    }
  };

  // Build a print-friendly clone with explicit light colors so html2canvas
  // doesn't choke on CSS variables, gradients, or bg-clip-text.
  const buildPrintableClone = (): { wrapper: HTMLDivElement; cleanup: () => void } => {
    const wrapper = document.createElement("div");
    wrapper.style.position = "fixed";
    wrapper.style.left = "-10000px";
    wrapper.style.top = "0";
    wrapper.style.width = "800px";
    wrapper.style.padding = "32px";
    wrapper.style.background = "#ffffff";
    wrapper.style.color = "#0f172a";
    wrapper.style.fontFamily = "'Inter', system-ui, -apple-system, sans-serif";
    wrapper.style.fontSize = "14px";
    wrapper.style.lineHeight = "1.5";

    const formatINR = (v: number) => {
      if (v >= 100000) return `Rs. ${(v / 100000).toFixed(2)} Lakh`;
      return `Rs. ${new Intl.NumberFormat("en-IN").format(Math.round(v))}`;
    };

    const row = (label: string, value: string, color = "#0f172a") =>
      `<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #f1f5f9;">
        <span style="color:#64748b;">${escapeHtml(label)}</span>
        <span style="color:${color};font-weight:600;">${escapeHtml(value)}</span>
      </div>`;

    const breakdownHTML = valuationBreakdown ? `
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:20px;margin-top:20px;">
        <h3 style="margin:0 0 12px;font-family:'Space Grotesk',sans-serif;font-size:18px;color:#0B1220;">Valuation Breakdown</h3>
        ${row("Base Value", formatINR(valuationBreakdown.baseValue))}
        ${row("Age Impact", formatINR(valuationBreakdown.ageImpact), valuationBreakdown.ageImpact >= 0 ? "#16a34a" : "#dc2626")}
        ${row("Kilometers Impact", formatINR(valuationBreakdown.kilometersImpact), valuationBreakdown.kilometersImpact >= 0 ? "#16a34a" : "#dc2626")}
        ${row("Condition Impact", formatINR(valuationBreakdown.conditionImpact), valuationBreakdown.conditionImpact >= 0 ? "#16a34a" : "#dc2626")}
        ${row("History Impact", formatINR(valuationBreakdown.historyImpact), valuationBreakdown.historyImpact >= 0 ? "#16a34a" : "#dc2626")}
        ${row("Market Demand Impact", formatINR(valuationBreakdown.marketDemandImpact), valuationBreakdown.marketDemandImpact >= 0 ? "#16a34a" : "#dc2626")}
        ${row("Location Impact", formatINR(valuationBreakdown.locationImpact), valuationBreakdown.locationImpact >= 0 ? "#16a34a" : "#dc2626")}
      </div>` : "";

    const purchaseHTML = purchasePrice ? `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:20px;">
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:16px;">
          <div style="color:#64748b;font-size:12px;margin-bottom:6px;">Purchase Price</div>
          <div style="font-size:22px;font-weight:700;color:#0f172a;">${escapeHtml(formatINR(purchasePrice))}</div>
        </div>
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:16px;">
          <div style="color:#64748b;font-size:12px;margin-bottom:6px;">${purchasePrice > estimatedValue ? "Depreciation" : "Appreciation"}</div>
          <div style="font-size:22px;font-weight:700;color:${purchasePrice > estimatedValue ? "#dc2626" : "#16a34a"};">
            ${purchasePrice > estimatedValue ? "-" : "+"}${escapeHtml(formatINR(Math.abs(estimatedValue - purchasePrice)))}
          </div>
        </div>
      </div>` : "";

    const comparablesHTML = comparables && comparables.length > 0 ? `
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:20px;margin-top:20px;">
        <h3 style="margin:0 0 12px;font-family:'Space Grotesk',sans-serif;font-size:18px;color:#0B1220;">Comparable Listings</h3>
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          <thead><tr style="background:#f1f5f9;">
            <th style="text-align:left;padding:8px;color:#475569;">Description</th>
            <th style="text-align:left;padding:8px;color:#475569;">Price</th>
            <th style="text-align:left;padding:8px;color:#475569;">Difference</th>
          </tr></thead>
          <tbody>
            ${comparables.map(c => `<tr style="border-top:1px solid #e2e8f0;">
              <td style="padding:8px;color:#0f172a;">${escapeHtml(c.description)}</td>
              <td style="padding:8px;color:#0f172a;">${escapeHtml(formatINR(c.price))}</td>
              <td style="padding:8px;color:#0f172a;">${escapeHtml(c.difference)}</td>
            </tr>`).join("")}
          </tbody>
        </table>
      </div>` : "";

    wrapper.innerHTML = `
      <div style="border-bottom:3px solid #0847F5;padding-bottom:16px;margin-bottom:20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <h1 style="margin:0;font-family:'Space Grotesk',sans-serif;font-size:26px;color:#0B1220;letter-spacing:-0.5px;">Car Valuation Report</h1>
            <p style="margin:6px 0 0;color:#475569;font-size:14px;">${escapeHtml(make)} ${escapeHtml(model)}, ${escapeHtml(year)}</p>
          </div>
          ${confidenceScore ? `<div style="text-align:right;">
            <div style="color:#64748b;font-size:12px;">Confidence</div>
            <div style="font-size:22px;font-weight:700;color:#0847F5;">${escapeHtml(confidenceScore)}%</div>
          </div>` : ""}
        </div>
      </div>

      <div style="background:#0B1220;border:2px solid #0847F5;border-radius:16px;padding:28px;text-align:center;">
        <div style="color:#94A3B8;font-size:13px;margin-bottom:6px;">Estimated Market Value</div>
        <div style="font-family:'Space Grotesk',sans-serif;font-size:40px;font-weight:700;color:#FF9700;letter-spacing:-1px;">${escapeHtml(formatINR(estimatedValue))}</div>
        <div style="color:#F8FAFC;font-size:13px;margin-top:6px;">Range: ${escapeHtml(formatINR(valueRange.min))} - ${escapeHtml(formatINR(valueRange.max))}</div>
        <div style="color:#94A3B8;font-size:12px;margin-top:10px;font-style:italic;">Valid until ${escapeHtml(format(validityDate, "dd MMM yyyy"))} (5 days)</div>
      </div>

      ${purchaseHTML}
      ${cityFactorDescription ? `<div style="background:#F8FAFC;border:1px solid #CBD5E1;border-radius:12px;padding:14px;margin-top:20px;">
        <div style="color:#0847F5;font-weight:600;font-size:13px;margin-bottom:4px;">Location Impact</div>
        <div style="color:#0B1220;font-size:13px;">${escapeHtml(cityFactorDescription)}</div>
      </div>` : ""}
      ${breakdownHTML}
      ${comparablesHTML}
      ${insuranceType ? `<div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:14px;margin-top:20px;">
        <div style="color:#64748B;font-size:12px;">Current Insurance Type</div>
        <div style="color:#0B1220;font-weight:600;">${escapeHtml(insuranceType)}</div>
      </div>` : ""}

      <div style="margin-top:24px;padding:14px;background:#F1F5F9;border-radius:10px;font-size:11px;color:#475569;line-height:1.5;">
        This valuation is an estimate based on the information provided. The actual selling price may vary depending on vehicle inspection, market conditions, and buyer demand.
      </div>
      <div style="margin-top:16px;text-align:center;font-size:11px;color:#64748B;">
        Generated on ${escapeHtml(format(new Date(), "dd MMM yyyy, HH:mm"))} · CarPricePro · Created by Keshav Sharma
      </div>
    `;

    document.body.appendChild(wrapper);
    return { wrapper, cleanup: () => document.body.removeChild(wrapper) };
  };

  const handleDownloadPDF = async () => {
    const { wrapper, cleanup } = buildPrintableClone();
    try {
      toast({ title: "Preparing PDF...", description: "Please wait while we generate your report." });
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import("html2canvas"),
        import("jspdf"),
      ]);
      const canvas = await html2canvas(wrapper, { scale: 2, backgroundColor: "#ffffff", logging: false, useCORS: true });
      const imgData = canvas.toDataURL("image/jpeg", 0.95);
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const pageWidth = 210;
      const pageHeight = 297;
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;
      pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      while (heightLeft > 0) {
        position -= pageHeight;
        pdf.addPage();
        pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      pdf.save(`${make}-${model}-valuation-${format(new Date(), "yyyy-MM-dd")}.pdf`);
      toast({ title: "PDF Downloaded", description: "Your valuation report has been downloaded successfully." });
    } catch (error) {
      console.error("PDF generation error:", error);
      toast({ variant: "destructive", title: "Download failed", description: "There was an error generating your PDF. Please try again." });
    } finally {
      cleanup();
    }
  };

  const handleDownloadImage = async () => {
    const { wrapper, cleanup } = buildPrintableClone();
    try {
      toast({ title: "Preparing Image...", description: "Please wait while we generate your report." });
      const { default: html2canvas } = await import("html2canvas");
      const canvas = await html2canvas(wrapper, { scale: 2, backgroundColor: "#ffffff", logging: false, useCORS: true });
      const link = document.createElement("a");
      link.download = `${make}-${model}-valuation-${format(new Date(), "yyyy-MM-dd")}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      toast({ title: "Image Downloaded", description: "Your valuation report has been downloaded as an image." });
    } catch (error) {
      console.error("Image generation error:", error);
      toast({ variant: "destructive", title: "Download failed", description: "There was an error generating your image. Please try again." });
    } finally {
      cleanup();
    }
  };

  const handlePrintReport = () => {
    const { wrapper, cleanup } = buildPrintableClone();
    try {
      const iframe = document.createElement("iframe");
      iframe.style.position = "fixed";
      iframe.style.right = "0";
      iframe.style.bottom = "0";
      iframe.style.width = "0";
      iframe.style.height = "0";
      iframe.style.border = "0";
      document.body.appendChild(iframe);

      const doc = iframe.contentWindow?.document;
      if (!doc) {
        toast({ variant: "destructive", title: "Print failed", description: "Could not initialize print view." });
        document.body.removeChild(iframe);
        cleanup();
        return;
      }

      doc.open();
      doc.write(`<!DOCTYPE html><html><head><title>${escapeHtml(make)} ${escapeHtml(model)} - Valuation Report</title>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
        <style>
          body{margin:0;padding:24px;background:#fff;font-family:'Inter',system-ui,sans-serif;color:#0B1220;}
          @media print{body{padding:0;}}
        </style>
        </head><body>${wrapper.innerHTML}</body></html>`);
      doc.close();

      const cleanupAll = () => {
        if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
        cleanup();
      };

      const triggerPrint = () => {
        try {
          iframe.contentWindow?.focus();
          iframe.contentWindow?.print();
        } catch (e) {
          console.error("Print invocation error:", e);
        }
        const win = iframe.contentWindow;
        if (win) {
          win.onafterprint = () => setTimeout(cleanupAll, 100);
        }
        setTimeout(cleanupAll, 60000);
      };

      setTimeout(triggerPrint, 700);
    } catch (error) {
      console.error("Print error:", error);
      toast({ variant: "destructive", title: "Print failed", description: "There was an error printing your report. Please try again." });
      cleanup();
    }
  };
  
  return (
    <div className="space-y-6">
      <Card className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl shadow-[0_24px_60px_-24px_rgba(11,18,32,0.16)] overflow-hidden text-[#0B1220]">
        <CardHeader className="bg-[#0B1220] text-[#F8FAFC] border-b border-white/10 p-6 sm:px-8 sm:py-7">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
            <div>
              <span className="eyebrow-dark mb-1.5">
                <span className="w-2 h-2 rounded-full bg-[#FF9700]" />
                Automotive Valuation Intelligence
              </span>
              <CardTitle className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Car Valuation Report
              </CardTitle>
            </div>
            {confidenceScore !== undefined && (
              <div className="flex items-center gap-3 rounded-xl bg-[#172337] border border-white/10 px-4 py-2.5">
                <div className="text-right">
                  <div className="text-[11px] uppercase tracking-wider text-[#94A3B8]">
                    Confidence Score
                  </div>
                  <div className="text-lg font-heading font-bold text-white tabular-nums">
                    {confidenceScore}%
                  </div>
                </div>
                <div className="w-16">
                  <Progress value={confidenceScore} className="h-2 bg-white/10" />
                </div>
                <div className={`w-2.5 h-2.5 rounded-full ${getConfidenceColor(confidenceScore)}`} />
              </div>
            )}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10 mt-3">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm sm:text-base font-medium text-[#E2E8F0]">
                {make} {model}, <span className="tabular-nums">{year}</span>
              </p>
              {marketDemand && <div>{getDemandBadge(marketDemand)}</div>}
            </div>
            {onEditSection && (
              <SectionEditButton onClick={() => onEditSection(1)} label="Car Details" dark />
            )}
          </div>
        </CardHeader>

        <CardContent className="p-6 sm:p-8 bg-[#F8FAFC]" ref={reportRef}>
          <div className="grid gap-6">
            {/* Hero Valuation Result Box */}
            <div
              className="relative overflow-hidden rounded-2xl bg-[#0B1220] text-[#F8FAFC] p-6 sm:p-8 border border-white/10"
              style={{
                backgroundImage:
                  "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(8, 71, 245, 0.25) 0%, rgba(11, 18, 32, 0) 70%)",
              }}
            >
              <div className="text-center max-w-2xl mx-auto">
                <div className="flex justify-center mb-4">
                  <span
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#172337] px-3.5 py-1 text-[11px] font-medium text-[#CBD5E1]"
                    aria-label="Valuation Engine Powered by Keshav Motors"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-[#FF9700]" aria-hidden="true" />
                    Valuation Engine Powered by{" "}
                    <span className="font-semibold text-white">Keshav Motors</span>
                  </span>
                </div>

                <div className="text-xs font-mono uppercase tracking-widest text-[#94A3B8] mb-2">
                  Estimated Market Value
                </div>
                <div className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-[#FF9700] tabular-nums mb-3">
                  {formatCurrency(estimatedValue)}
                </div>
                <div className="text-sm sm:text-base text-[#E2E8F0] tabular-nums">
                  Estimated Range:{" "}
                  <span className="font-semibold text-white">
                    {formatCurrency(valueRange.min)} – {formatCurrency(valueRange.max)}
                  </span>
                </div>

                {/* Price Range Bar */}
                <div className="mt-6 max-w-md mx-auto">
                  <div className="relative h-2.5 rounded-full bg-[#172337] border border-white/10">
                    <div
                      className="absolute inset-y-0 rounded-full bg-gradient-to-r from-[#0847F5] to-[#FF9700]"
                      style={{ left: "15%", right: "15%" }}
                    />
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-[3px] border-[#FF9700] shadow"
                      style={{ left: "calc(50% - 8px)" }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-[#94A3B8] mt-2 tabular-nums">
                    <span>{formatCurrency(valueRange.min)}</span>
                    <span className="text-[#F8FAFC] font-medium">Calculated Estimate</span>
                    <span>{formatCurrency(valueRange.max)}</span>
                  </div>
                </div>

                <div className="text-[#94A3B8] mt-5 text-xs sm:text-sm tabular-nums">
                  Valid until{" "}
                  <span className="text-white font-medium">
                    {format(validityDate, "dd MMM yyyy")}
                  </span>{" "}
                  (5 days)
                </div>

                {purchasePrice && (
                  <div className="mt-3 text-xs text-[#F8FAFC] bg-[#0847F5]/20 border border-[#0847F5]/40 px-3.5 py-1.5 rounded-full inline-block">
                    ✓ Includes purchase price-based adjustment
                  </div>
                )}
              </div>
            </div>

            {/* Edit Sections Bar */}
            {onEditSection && (
              <div className="flex flex-wrap gap-2 justify-center items-center p-3.5 bg-white rounded-xl border border-[#E2E8F0]">
                <span className="text-xs font-medium text-[#64748B] mr-1">Quick Edit:</span>
                <SectionEditButton onClick={() => onEditSection(1)} label="Car Details" />
                <SectionEditButton onClick={() => onEditSection(2)} label="Usage & Condition" />
                <SectionEditButton onClick={() => onEditSection(3)} label="Registration" />
              </div>
            )}

            {/* Purchase Price Comparison */}
            {purchasePrice && (
              <div className="grid md:grid-cols-2 gap-5">
                <div className="bg-white border border-[#E2E8F0] p-5 rounded-xl">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-sm font-heading font-semibold uppercase tracking-wider text-[#0847F5]">
                      Purchase Price
                    </h3>
                    {onEditSection && <SectionEditButton onClick={() => onEditSection(2)} label="" />}
                  </div>
                  <div className="text-2xl font-heading font-bold mb-1 text-[#0B1220] tabular-nums">
                    {formatCurrency(purchasePrice)}
                  </div>
                  <p className="text-xs text-[#64748B]">Your original investment</p>
                </div>

                <div className="bg-white border border-[#E2E8F0] p-5 rounded-xl">
                  <h3 className="text-sm font-heading font-semibold uppercase tracking-wider text-[#0B1220] mb-1">
                    Value Difference
                  </h3>
                  <div className="text-2xl font-heading font-bold mb-1 tabular-nums">
                    {purchasePrice > estimatedValue ? (
                      <span className="text-[#DC2626]">
                        -{formatCurrency(purchasePrice - estimatedValue)}
                      </span>
                    ) : (
                      <span className="text-[#059669]">
                        +{formatCurrency(estimatedValue - purchasePrice)}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#64748B]">
                    {purchasePrice > estimatedValue ? "Depreciation" : "Appreciation"} from purchase
                    price
                  </p>
                </div>
              </div>
            )}

            {/* Expert Consultancy Box */}
            <div className="bg-[#0B1220] text-[#F8FAFC] p-6 rounded-2xl border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-heading font-semibold text-white mb-1">
                  Expert Consultancy
                </h3>
                <p className="text-sm text-[#94A3B8] max-w-xl">
                  For a more tailored valuation from our automotive specialists considering detailed
                  physical inspection factors, connect directly on WhatsApp.
                </p>
              </div>
              <a
                href="https://wa.me/919888124226"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#059669] hover:bg-[#047857] text-white font-heading font-semibold text-sm px-5 py-3 rounded-full inline-flex items-center shrink-0 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
                Contact Expert Now
              </a>
            </div>

            {cityFactorDescription && (
              <div className="bg-white border border-[#E2E8F0] p-5 rounded-xl text-sm">
                <div className="flex items-center justify-between mb-1">
                  <p className="font-heading font-semibold text-[#0847F5]">Location Impact</p>
                  {onEditSection && <SectionEditButton onClick={() => onEditSection(3)} label="Location" />}
                </div>
                <p className="text-[#475569]">{cityFactorDescription}</p>
              </div>
            )}

            {multiplierBreakdown && (
              <div className="bg-white border border-[#E2E8F0] p-5 sm:p-6 rounded-xl">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-lg font-heading font-semibold text-[#0B1220]">
                    How We Got This Price
                  </h3>
                  <Badge className="text-xs bg-[#0847F5]/10 text-[#0847F5] border border-[#0847F5]/20 hover:bg-[#0847F5]/15">
                    Segment {multiplierBreakdown.segment}
                  </Badge>
                </div>
                <p className="text-xs text-[#64748B] mb-5">
                  Each factor below adjusts the base value to arrive at the final calculated price.
                </p>
                <div className="space-y-3.5">
                  {(() => {
                    const pct = (m: number) => {
                      const diff = Math.round((m - 1) * 1000) / 10;
                      if (diff === 0) return "no change";
                      return `${diff > 0 ? "+" : ""}${diff}%`;
                    };
                    const tone = (m: number) =>
                      m > 1 ? "text-[#059669]" : m < 1 ? "text-[#DC2626]" : "text-[#64748B]";
                    const barColor = (m: number) =>
                      m > 1 ? "bg-[#0847F5]" : m < 1 ? "bg-[#FF9700]" : "bg-[#94A3B8]";
                    const barWidth = (m: number) =>
                      `${Math.min(100, Math.max(18, Math.round(m * 60)))}%`;

                    const rows = [
                      {
                        label: "Age residual",
                        note: `${multiplierBreakdown.age} yr old`,
                        value: `${multiplierBreakdown.ageResidualPct}% of base`,
                        cls: "text-[#0B1220]",
                        bar: "bg-[#0847F5]",
                        width: `${Math.min(100, Math.max(10, multiplierBreakdown.ageResidualPct))}%`,
                      },
                      {
                        label: "Kilometers",
                        note: multiplierBreakdown.kmBandLabel,
                        value: `×${multiplierBreakdown.kmMultiplier.toFixed(2)} (${pct(multiplierBreakdown.kmMultiplier)})`,
                        cls: tone(multiplierBreakdown.kmMultiplier),
                        bar: barColor(multiplierBreakdown.kmMultiplier),
                        width: barWidth(multiplierBreakdown.kmMultiplier),
                      },
                      {
                        label: "Owners",
                        note: "ownership history",
                        value: `×${multiplierBreakdown.ownerMultiplier.toFixed(2)} (${pct(multiplierBreakdown.ownerMultiplier)})`,
                        cls: tone(multiplierBreakdown.ownerMultiplier),
                        bar: barColor(multiplierBreakdown.ownerMultiplier),
                        width: barWidth(multiplierBreakdown.ownerMultiplier),
                      },
                      {
                        label: "Condition",
                        note: "service, accidents, wear",
                        value: `×${multiplierBreakdown.conditionMultiplier.toFixed(2)} (${pct(multiplierBreakdown.conditionMultiplier)})`,
                        cls: tone(multiplierBreakdown.conditionMultiplier),
                        bar: barColor(multiplierBreakdown.conditionMultiplier),
                        width: barWidth(multiplierBreakdown.conditionMultiplier),
                      },
                      {
                        label: "Fuel type",
                        note: "demand & regulations",
                        value: `×${multiplierBreakdown.fuelMultiplier.toFixed(2)} (${pct(multiplierBreakdown.fuelMultiplier)})`,
                        cls: tone(multiplierBreakdown.fuelMultiplier),
                        bar: barColor(multiplierBreakdown.fuelMultiplier),
                        width: barWidth(multiplierBreakdown.fuelMultiplier),
                      },
                      {
                        label: "Location",
                        note: "city market",
                        value: `×${multiplierBreakdown.locationMultiplier.toFixed(2)} (${pct(multiplierBreakdown.locationMultiplier)})`,
                        cls: tone(multiplierBreakdown.locationMultiplier),
                        bar: barColor(multiplierBreakdown.locationMultiplier),
                        width: barWidth(multiplierBreakdown.locationMultiplier),
                      },
                    ];
                    return rows.map((r) => (
                      <div key={r.label} className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-sm font-medium text-[#0B1220]">{r.label}</span>
                            <span className="text-xs text-[#64748B] ml-2">{r.note}</span>
                          </div>
                          <span className={`text-sm font-semibold tabular-nums ${r.cls}`}>
                            {r.value}
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#F1F5F9] overflow-hidden">
                          <div className={`h-full rounded-full ${r.bar}`} style={{ width: r.width }} />
                        </div>
                      </div>
                    ));
                  })()}
                </div>
                <Separator className="my-4 bg-[#E2E8F0]" />
                <div className="flex items-center justify-between">
                  <span className="text-sm font-heading font-semibold text-[#0B1220]">
                    Final Calculated Price
                  </span>
                  <span className="text-lg font-heading font-bold text-[#0847F5] tabular-nums">
                    {formatCurrency(multiplierBreakdown.finalValue)}
                  </span>
                </div>
              </div>
            )}

            {valuationBreakdown && (
              <div className="bg-white border border-[#E2E8F0] p-5 sm:p-6 rounded-xl">
                <h3 className="text-lg font-heading font-semibold text-[#0B1220] mb-3">
                  Valuation Breakdown
                </h3>
                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                    <span className="text-[#475569]">Base Value:</span>
                    <span className="font-semibold text-[#0B1220] tabular-nums">
                      {formatCurrency(valuationBreakdown.baseValue)}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                    <span className="text-[#475569]">Age Impact:</span>
                    <span
                      className={`font-semibold tabular-nums ${
                        valuationBreakdown.ageImpact >= 0 ? "text-[#059669]" : "text-[#DC2626]"
                      }`}
                    >
                      {formatCurrency(valuationBreakdown.ageImpact)}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                    <span className="text-[#475569]">Kilometers Impact:</span>
                    <span
                      className={`font-semibold tabular-nums ${
                        valuationBreakdown.kilometersImpact >= 0 ? "text-[#059669]" : "text-[#DC2626]"
                      }`}
                    >
                      {formatCurrency(valuationBreakdown.kilometersImpact)}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                    <span className="text-[#475569]">Condition Impact:</span>
                    <span
                      className={`font-semibold tabular-nums ${
                        valuationBreakdown.conditionImpact >= 0 ? "text-[#059669]" : "text-[#DC2626]"
                      }`}
                    >
                      {formatCurrency(valuationBreakdown.conditionImpact)}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                    <span className="text-[#475569]">History Impact:</span>
                    <span
                      className={`font-semibold tabular-nums ${
                        valuationBreakdown.historyImpact >= 0 ? "text-[#059669]" : "text-[#DC2626]"
                      }`}
                    >
                      {formatCurrency(valuationBreakdown.historyImpact)}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                    <span className="text-[#475569]">Market Demand Impact:</span>
                    <span
                      className={`font-semibold tabular-nums ${
                        valuationBreakdown.marketDemandImpact >= 0 ? "text-[#059669]" : "text-[#DC2626]"
                      }`}
                    >
                      {formatCurrency(valuationBreakdown.marketDemandImpact)}
                    </span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-[#475569]">Location Impact:</span>
                    <span
                      className={`font-semibold tabular-nums ${
                        valuationBreakdown.locationImpact >= 0 ? "text-[#059669]" : "text-[#DC2626]"
                      }`}
                    >
                      {formatCurrency(valuationBreakdown.locationImpact)}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {comparables && comparables.length > 0 && (
              <div className="bg-white border border-[#E2E8F0] p-5 sm:p-6 rounded-xl">
                <h3 className="text-lg font-heading font-semibold text-[#0B1220] mb-3">
                  Comparable Listings
                </h3>
                <Table>
                  <TableHeader>
                    <TableRow className="border-[#E2E8F0]">
                      <TableHead className="w-[220px] text-[#475569]">Description</TableHead>
                      <TableHead className="text-[#475569]">Price</TableHead>
                      <TableHead className="text-[#475569]">Difference</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {comparables.map((comparable, index) => (
                      <TableRow key={index} className="border-[#F1F5F9]">
                        <TableCell className="font-medium text-[#0B1220]">
                          {comparable.description}
                        </TableCell>
                        <TableCell className="tabular-nums text-[#0B1220]">
                          {formatCurrency(comparable.price)}
                        </TableCell>
                        <TableCell className="tabular-nums text-[#475569]">
                          {comparable.difference}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}

            {insuranceType && (
              <div className="bg-white border border-[#E2E8F0] p-5 rounded-xl">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xs font-heading font-semibold uppercase tracking-wider text-[#64748B]">
                      Current Insurance Type
                    </h3>
                    <p className="text-base font-medium text-[#0B1220] mt-0.5">{insuranceType}</p>
                  </div>
                  {onEditSection && <SectionEditButton onClick={() => onEditSection(3)} label="" />}
                </div>
              </div>
            )}

            <div className="bg-[#0847F5]/5 border border-[#0847F5]/20 p-4 rounded-xl">
              <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                This valuation is an estimate based on the information provided. The actual selling
                price may vary depending on vehicle inspection, market conditions, and buyer demand.
              </p>
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col sm:flex-row gap-4 justify-between p-6 border-t border-[#E2E8F0] bg-white">
          <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
            <Button type="button" variant="outline" onClick={resetForm} className="valuation-prev-btn">
              <RotateCcw className="mr-1.5 h-4 w-4" />
              Start New Valuation
            </Button>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleDownloadPDF}
                className="btn-outline-light px-5 py-2.5 h-12 text-sm"
              >
                <FileText className="mr-1.5 h-4 w-4 text-[#0847F5]" />
                PDF
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={handleDownloadImage}
                className="btn-outline-light px-5 py-2.5 h-12 text-sm"
              >
                <FileImage className="mr-1.5 h-4 w-4 text-[#0847F5]" />
                Image
              </Button>
            </div>
          </div>
          <Button type="button" className="valuation-next-btn" onClick={handlePrintReport}>
            <Printer className="mr-1.5 h-4 w-4" />
            Print Report
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default ValuationResult;

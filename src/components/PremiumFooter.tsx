import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import BrandMark from "@/components/BrandMark";
import SponsorBadge from "@/components/SponsorBadge";
import InteractiveFooterWordmark from "@/components/InteractiveFooterWordmark";

const PremiumFooter: React.FC = () => {
  const year = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const goToValuation = () => {
    if (location.pathname !== "/") {
      navigate("/#valuation-form");
      setTimeout(() => {
        document.getElementById("valuation-form")?.scrollIntoView({ behavior: "smooth" });
      }, 120);
      return;
    }
    document.getElementById("valuation-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="relative overflow-hidden text-[#F8FAFC]"
      style={{ backgroundColor: "#0B1220" }}
    >
      {/* Subtle studio top rule */}
      <div
        className="h-[1px] w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(8, 71, 245, 0.75), rgba(255, 151, 0, 0.55), transparent)",
        }}
      />

      <div className="car-container pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-slate-800/80">
          {/* Brand & About */}
          <div className="md:col-span-4 space-y-5">
            <Link to="/" aria-label="CarPricePro home" className="inline-block">
              <BrandMark variant="dark" size="lg" />
            </Link>
            <p className="text-sm leading-relaxed text-[#94A3B8] max-w-sm">
              Structured used car valuation intelligence designed for Indian car owners, buyers,
              and sellers — built around depreciation curves, condition signals, and regional
              demand.
            </p>
            <div>
              <SponsorBadge />
            </div>
            <div className="flex items-center gap-3 pt-1">
              {[
                { Icon: Instagram, href: "https://www.instagram.com/keshav_motor/", label: "Instagram" },
                { Icon: Facebook, href: "https://facebook.com", label: "Facebook" },
                { Icon: Twitter, href: "https://x.com", label: "Twitter" },
                { Icon: Linkedin, href: "https://in.linkedin.com/", label: "LinkedIn" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-700/80 bg-[#172337] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#0847F5] hover:bg-[#0847F5]/20 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#94A3B8] mb-5">
              Navigation
            </p>
            <ul className="space-y-3 text-sm">
              {[
                { to: "/", label: "Home" },
                { to: "/brands", label: "All Brands" },
                { to: "/articles", label: "Articles" },
                { to: "/about", label: "About Us" },
                { to: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#CBD5E1] hover:text-[#0847F5] transition-colors inline-flex items-center gap-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={goToValuation}
                  className="text-[#FF9700] hover:underline font-medium inline-flex items-center gap-1"
                >
                  Estimate Value <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & Transparency */}
          <div className="md:col-span-2">
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#94A3B8] mb-5">
              Legal
            </p>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/privacy"
                  className="text-[#CBD5E1] hover:text-[#0847F5] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="text-[#CBD5E1] hover:text-[#0847F5] transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/brands"
                  className="text-[#CBD5E1] hover:text-[#0847F5] transition-colors inline-flex items-center gap-1"
                >
                  Supported Makes <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 space-y-4">
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#94A3B8] mb-5">
              Contact
            </p>
            <ul className="space-y-3.5 text-sm text-[#CBD5E1]">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-[#0847F5] shrink-0" />
                <span>South City, Ludhiana, Punjab, India</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 text-[#0847F5] shrink-0" />
                <div className="flex flex-col gap-1 tabular-nums">
                  <a href="tel:+919888246148" className="hover:text-[#FF9700] transition-colors">
                    +91 98882 46148
                  </a>
                  <a href="tel:+919888124226" className="hover:text-[#FF9700] transition-colors">
                    +91 98881 24226
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#0847F5] shrink-0" />
                <a
                  href="mailto:info.carpricepro555@gmail.com"
                  className="hover:text-[#FF9700] transition-colors break-all"
                >
                  info.carpricepro555@gmail.com
                </a>
              </li>
              <li className="text-xs text-[#94A3B8] pt-1">
                Mon – Sat · 9:00 AM to 7:00 PM IST
              </li>
            </ul>
          </div>
        </div>

        {/* Valuation Disclaimer */}
        <div className="py-6 border-b border-slate-800/80">
          <p className="text-xs leading-relaxed text-[#94A3B8]">
            <strong className="text-[#CBD5E1] font-medium">Valuation Disclaimer:</strong>{" "}
            This valuation is an estimate based on the information provided. The actual selling
            price may vary depending on vehicle inspection, market conditions, and buyer demand.
          </p>
        </div>

        {/* Copyright + Creator credit */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#94A3B8]">
          <p>© {year} CarPricePro. All rights reserved.</p>
          <p>
            Created by <span className="text-[#F8FAFC] font-medium">Keshav Sharma</span> · Built
            in India
          </p>
        </div>

        {/* Interactive scroll & pointer wordmark */}
        <InteractiveFooterWordmark onClick={goToValuation} />
      </div>
    </footer>
  );
};

export default PremiumFooter;

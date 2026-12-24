import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import BrandMark from "@/components/BrandMark";

const navItems = [
  { label: "Home", to: "/", hash: "" },
  { label: "How It Works", to: "/", hash: "how-it-works" },
  { label: "Valuation Factors", to: "/", hash: "valuation-factors" },
  { label: "All Brands", to: "/brands", hash: "" },
  { label: "Articles", to: "/articles", hash: "" },
  { label: "About", to: "/about", hash: "" },
  { label: "Contact", to: "/contact", hash: "" },
];

const PremiumNavbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  const scrollToTarget = (id: string) => {
    setOpen(false);
    if (location.pathname !== "/") {
      navigate(`/#${id}`);
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 120);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleNavClick = (item: (typeof navItems)[number], e: React.MouseEvent) => {
    if (item.hash) {
      e.preventDefault();
      scrollToTarget(item.hash);
    } else if (item.to === "/" && location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      setOpen(false);
    }
  };

  const showSolid = !isHome || scrolled || open;

  return (
    <>
      <header
        className="fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,box-shadow] duration-300"
        style={{
          backgroundColor: showSolid ? "rgba(11, 18, 32, 0.92)" : "rgba(11, 18, 32, 0.18)",
          backdropFilter: showSolid ? "blur(14px)" : "blur(4px)",
          WebkitBackdropFilter: showSolid ? "blur(14px)" : "blur(4px)",
          borderBottom: showSolid
            ? "1px solid rgba(148, 163, 184, 0.18)"
            : "1px solid rgba(148, 163, 184, 0.08)",
          boxShadow: showSolid ? "0 12px 32px -12px rgba(0, 0, 0, 0.45)" : "none",
        }}
      >
        <div className="car-container h-[72px] flex items-center justify-between gap-4">
          <Link
            to="/"
            onClick={(e) => {
              if (location.pathname === "/") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            aria-label="CarPricePro home"
            className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0847F5] rounded-md"
          >
            <BrandMark variant="dark" size="md" />
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive =
                !item.hash &&
                (item.to === "/"
                  ? location.pathname === "/" && !location.hash
                  : location.pathname.startsWith(item.to));
              return (
                <Link
                  key={item.label}
                  to={item.hash ? `/#${item.hash}` : item.to}
                  onClick={(e) => handleNavClick(item, e)}
                  className="group relative py-1.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:text-white"
                  style={{ color: isActive ? "#F8FAFC" : "#CBD5E1" }}
                >
                  <span className="group-hover:text-white transition-colors">{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#0847F5] transition-transform duration-200 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToTarget("valuation-form")}
              className="btn-racing py-2.5 px-5 text-sm"
            >
              Get My Car Valuation
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#F8FAFC] hover:bg-[#172337] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0847F5]"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Scroll progress hairline */}
        <div className="h-[2px] w-full bg-transparent overflow-hidden">
          <div className="native-scroll-progress h-full w-full bg-gradient-to-r from-[#0847F5] via-[#3B6FF8] to-[#FF9700]" />
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden fixed inset-0 z-40 transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ backgroundColor: "#0B1220", paddingTop: 88 }}
        aria-hidden={!open}
      >
        <div className="car-container flex flex-col justify-between h-[calc(100vh-88px)] pb-10 overflow-y-auto">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2 pt-4">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.hash ? `/#${item.hash}` : item.to}
                onClick={(e) => handleNavClick(item, e)}
                className="flex items-center justify-between py-3.5 px-4 rounded-xl font-heading text-xl font-medium text-[#F8FAFC] hover:bg-[#172337] hover:text-[#FF9700] transition-colors"
              >
                <span>{item.label}</span>
                <ArrowRight className="w-4 h-4 text-[#0847F5]" />
              </Link>
            ))}
          </nav>

          <div className="pt-6 border-t border-slate-800">
            <button
              type="button"
              onClick={() => scrollToTarget("valuation-form")}
              className="btn-racing w-full py-4 text-base"
            >
              Get My Car Valuation
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default PremiumNavbar;

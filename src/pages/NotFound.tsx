import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B1220] text-[#F8FAFC] studio-grid-dark px-4">
      <div className="text-center max-w-md">
        <span className="eyebrow-dark justify-center mb-3">Route Not Found</span>
        <h1 className="font-heading text-7xl sm:text-9xl font-bold text-[#FF9700] tabular-nums">
          404
        </h1>
        <p className="text-base sm:text-lg text-[#94A3B8] mt-4 mb-8">
          This route took a wrong turn. Head back to configure your vehicle valuation.
        </p>
        <Link to="/" className="btn-racing inline-flex">
          <ArrowLeft className="w-4 h-4" /> Return Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;

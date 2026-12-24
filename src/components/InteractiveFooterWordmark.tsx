import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface InteractiveFooterWordmarkProps {
  onClick: () => void;
}

const CHARS = "CARPRICEPRO".split("");

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Interactive footer wordmark combining scroll-triggered ignition reveal,
 * pointer-tracked headlight spotlight beam, magnetic letter lift, and click-to-valuation action.
 */
const InteractiveFooterWordmark: React.FC<InteractiveFooterWordmarkProps> = ({ onClick }) => {
  const containerRef = useRef<HTMLButtonElement | null>(null);
  const rafRef = useRef<number>(0);

  const [isRevealed, setIsRevealed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [coarsePointer, setCoarsePointer] = useState(false);
  const [pointer, setPointer] = useState({
    active: false,
    xPct: 0.5,
    yPct: 0.5,
    xPx: 0,
    yPx: 0,
  });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerMq = window.matchMedia("(pointer: coarse)");
    setReducedMotion(motionMq.matches);
    setCoarsePointer(pointerMq.matches);

    if (motionMq.matches) {
      setIsRevealed(true);
    }

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion || coarsePointer) return;
    const el = containerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const xPx = e.clientX - rect.left;
    const yPx = e.clientY - rect.top;
    const xPct = Math.min(1, Math.max(0, xPx / Math.max(1, rect.width)));
    const yPct = Math.min(1, Math.max(0, yPx / Math.max(1, rect.height)));

    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      setPointer({ active: true, xPct, yPct, xPx, yPx });
    });
  };

  const handlePointerLeave = () => {
    cancelAnimationFrame(rafRef.current);
    setPointer((prev) => ({ ...prev, active: false }));
  };

  return (
    <div className="mt-10 pt-6">
      <button
        ref={containerRef}
        type="button"
        onClick={onClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        aria-label="CarPricePro — Click to jump to the car valuation configurator"
        className="group relative w-full py-5 px-2 rounded-2xl text-center cursor-pointer select-none overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0847F5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1220]"
      >
        {/* Headlight spotlight radial beam following pointer */}
        {!reducedMotion && !coarsePointer && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: pointer.active ? 1 : 0,
              background: `radial-gradient(240px circle at ${pointer.xPx}px ${pointer.yPx}px, rgba(8, 71, 245, 0.22) 0%, rgba(255, 151, 0, 0.09) 38%, rgba(11, 18, 32, 0) 72%)`,
            }}
          />
        )}

        {/* Interactive Click-to-Value Cue Pill */}
        <div
          className={`relative z-10 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-heading font-medium tracking-wider uppercase mb-3 transition-all duration-300 ${
            pointer.active
              ? "border-[#FF9700]/50 bg-[#172337] text-[#FF9700] opacity-100 translate-y-0"
              : "border-white/10 bg-[#172337]/60 text-[#94A3B8] opacity-80 group-hover:opacity-100"
          }`}
        >
          <span>Discover Your Car&apos;s Value</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>

        {/* Kinetic Letter-by-Letter Wordmark */}
        <div
          className="relative z-10 flex items-center justify-center font-heading font-bold tracking-[-0.04em] leading-none"
          style={{ fontSize: "clamp(2.85rem, 10.6vw, 9rem)" }}
        >
          {CHARS.map((char, index) => {
            const isPro = index >= 8;
            const charCenter = (index + 0.5) / CHARS.length;
            const dist = Math.abs(pointer.xPct - charCenter);
            const radius = 0.22;
            const rawIntensity =
              pointer.active && !reducedMotion && !coarsePointer
                ? Math.max(0, 1 - dist / radius)
                : 0;
            const ease = rawIntensity * rawIntensity * (3 - 2 * rawIntensity);

            const liftY = reducedMotion ? 0 : isRevealed ? -ease * 10 : 18;
            const scale = reducedMotion ? 1 : 1 + ease * 0.08;

            // Interpolate colors cleanly between resting architectural slate & spotlight highlight
            const color = isPro
              ? `rgba(${Math.round(lerp(8, 255, ease))}, ${Math.round(lerp(71, 151, ease))}, ${Math.round(lerp(245, 0, ease))}, ${lerp(0.32, 1, ease).toFixed(2)})`
              : `rgba(248, 250, 252, ${lerp(isRevealed ? 0.14 : 0.06, 0.98, ease).toFixed(2)})`;

            const strokeColor = isPro
              ? `rgba(255, 151, 0, ${lerp(0.28, 0.75, ease).toFixed(2)})`
              : `rgba(8, 71, 245, ${lerp(0.22, 0.65, ease).toFixed(2)})`;

            const glow =
              ease > 0.12
                ? isPro
                  ? `0 10px 28px rgba(255, 151, 0, ${(ease * 0.35).toFixed(2)})`
                  : `0 10px 28px rgba(8, 71, 245, ${(ease * 0.38).toFixed(2)})`
                : "none";

            return (
              <span
                key={`${char}-${index}`}
                className="inline-block will-change-transform"
                style={{
                  color,
                  WebkitTextStroke: `1px ${strokeColor}`,
                  textShadow: glow,
                  opacity: isRevealed ? 1 : 0.2,
                  transform: `translateY(${liftY}px) scale(${scale})`,
                  transition: pointer.active
                    ? "transform 110ms cubic-bezier(0.22, 1, 0.36, 1), color 110ms ease, text-shadow 110ms ease"
                    : `transform 520ms cubic-bezier(0.22, 1, 0.36, 1) ${index * 28}ms, opacity 520ms ease ${index * 28}ms, color 300ms ease`,
                }}
              >
                {char}
              </span>
            );
          })}
        </div>

        {/* Scroll-ignited Horizon Line + Interactive Pointer Tracer */}
        <div className="relative z-10 mt-5 h-[2px] w-full max-w-4xl mx-auto rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full w-full rounded-full origin-left transition-transform duration-700 ease-out"
            style={{
              background:
                "linear-gradient(90deg, rgba(8,71,245,0.2) 0%, #0847F5 50%, #FF9700 100%)",
              transform: isRevealed ? "scaleX(1)" : "scaleX(0)",
            }}
          />
          {!reducedMotion && !coarsePointer && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 h-full w-28 -translate-x-1/2 rounded-full transition-opacity duration-200"
              style={{
                left: `${pointer.xPct * 100}%`,
                opacity: pointer.active ? 1 : 0,
                background:
                  "linear-gradient(90deg, transparent, #F8FAFC 45%, #FF9700 65%, transparent)",
              }}
            />
          )}
        </div>
      </button>
    </div>
  );
};

export default InteractiveFooterWordmark;

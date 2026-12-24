import React from "react";

interface BrandMarkProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
}

/**
 * CarPricePro Twin-LED architectural brand emblem + wordmark.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = "dark",
  size = "md",
}) => {
  const isDarkBg = variant === "dark";
  const textPrimary = isDarkBg ? "#F8FAFC" : "#0B1220";
  const fontSize = size === "lg" ? 28 : size === "sm" ? 20 : 23;
  const iconSize = size === "lg" ? 34 : size === "sm" ? 26 : 30;

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="16" fill="#0847F5" />
        <path
          d="M15 21Q32 15 49 21"
          stroke="#F8FAFC"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeOpacity="0.88"
        />
        <path
          d="M10.5 27.5L21.5 32L13.5 39.5"
          stroke="#F8FAFC"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M53.5 27.5L42.5 32L50.5 39.5"
          stroke="#F8FAFC"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M32 23.5L39 34.5L32 46L25 34.5Z" fill="#FF9700" />
        <circle cx="32" cy="34.5" r="2.6" fill="#0B1220" />
      </svg>
      <span
        className="font-heading font-bold tracking-tight leading-none"
        style={{ fontSize, color: textPrimary }}
      >
        CarPrice<span style={{ color: "#0847F5" }}>Pro</span>
        <span
          className="inline-block ml-0.5 align-baseline rounded-full"
          style={{
            width: size === "lg" ? 6 : 5,
            height: size === "lg" ? 6 : 5,
            backgroundColor: "#FF9700",
          }}
        />
      </span>
    </span>
  );
};

export default BrandMark;

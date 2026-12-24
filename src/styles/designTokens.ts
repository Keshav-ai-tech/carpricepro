/**
 * CarPricePro Design System Tokens
 * Complementary Electric Blue + Racing Orange automotive palette.
 */
export const brandColors = {
  midnightNavy: "#0B1220",
  deepSlate: "#172337",
  elevatedSlate: "#1E2D45",
  electricBlue: "#0847F5",
  electricBlueBright: "#3B6FF8",
  electricBlueSoft: "rgba(8, 71, 245, 0.14)",
  racingOrange: "#FF9700",
  racingOrangeHover: "#FFA826",
  racingOrangeSoft: "rgba(255, 151, 0, 0.14)",
  pearlWhite: "#F8FAFC",
  pureWhite: "#FFFFFF",
  titaniumSilver: "#94A3B8",
  softPlatinum: "#E2E8F0",
  slateBody: "#475569",
  success: "#16A34A",
  danger: "#DC2626",
} as const;

export const typographyTokens = {
  headingFont: '"Space Grotesk", system-ui, sans-serif',
  bodyFont: '"Inter", system-ui, sans-serif',
  numericClass: "font-heading tabular-nums",
} as const;

export const motionTokens = {
  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  fastMs: 180,
  normalMs: 320,
  slowMs: 560,
} as const;

export const layoutTokens = {
  maxWidth: "1240px",
  radiusCard: "16px",
  radiusControl: "10px",
  radiusPill: "9999px",
  breakpoints: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    "2xl": 1400,
  },
} as const;

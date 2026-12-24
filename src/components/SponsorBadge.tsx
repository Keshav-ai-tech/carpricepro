import React from "react";

/**
 * Compact badge: "Powered by Keshav Motors".
 */
const SponsorBadge = ({ className = "" }: { className?: string }) => (
  <span
    className={`sponsor-badge ${className}`}
    style={{
      gap: 8,
      height: 32,
      padding: "0 14px",
      borderRadius: 9999,
      background: "#172337",
      border: "1px solid rgba(148, 163, 184, 0.22)",
      fontFamily: '"Space Grotesk", system-ui, sans-serif',
      fontSize: 11.5,
      fontWeight: 500,
      letterSpacing: "0.01em",
      lineHeight: 1,
      whiteSpace: "nowrap",
      userSelect: "none",
    }}
  >
    <span
      aria-hidden="true"
      style={{
        width: 6,
        height: 6,
        borderRadius: "50%",
        backgroundColor: "#FF9700",
        flexShrink: 0,
      }}
    />
    <span style={{ color: "#94A3B8", fontWeight: 400 }}>
      Powered by <span style={{ color: "#F8FAFC", fontWeight: 600 }}>Keshav Motors</span>
    </span>
  </span>
);

export default SponsorBadge;

"use client";
import { ReactNode } from "react";

/**
 * SectionMarker — Big roman numeral + label between major sections (Noomo/Brokerpilot style).
 * Adds dramatic visual breath between sections.
 */
export default function SectionMarker({
  number,
  label,
  align = "left",
}: {
  number: string;
  label: string;
  align?: "left" | "center" | "right";
}) {
  return (
    <div style={{
      padding: "60px 5% 0",
      maxWidth: 1400,
      margin: "0 auto",
      width: "100%",
      textAlign: align,
      position: "relative",
      zIndex: 2,
    }}>
      <div className="reveal" style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 16,
      }}>
        <span style={{
          fontFamily: "var(--font-bebas)",
          fontSize: "clamp(2.4rem, 5vw, 4rem)",
          color: "rgba(201,168,76,0.18)",
          lineHeight: 1,
          letterSpacing: 2,
        }}>{number}</span>
        <span style={{
          width: 80,
          height: 1,
          background: "linear-gradient(90deg, var(--gold), transparent)",
        }} />
        <span style={{
          fontFamily: "var(--font-bc)",
          fontSize: "0.78rem",
          color: "var(--gold)",
          letterSpacing: "3px",
          textTransform: "uppercase",
          fontWeight: 700,
        }}>{label}</span>
      </div>
    </div>
  );
}

"use client";
import { useEffect, useState } from "react";

/**
 * PageLoader — Kanak-style intro animation.
 * Shows a 0% → 100% counter + brand mark on first visit.
 * Disappears after ~2.4s. Uses sessionStorage so returning visitors skip it.
 */
export default function PageLoader() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    // Show only once per session
    if (typeof window === "undefined") return;
    const seen = sessionStorage.getItem("sp-loader-seen");
    if (seen) return;

    setHidden(false);
    setVisible(true);
    sessionStorage.setItem("sp-loader-seen", "1");

    const duration = 2200; // total time
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const p = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(p);
      if (p < 100) requestAnimationFrame(tick);
      else {
        // fade out
        setTimeout(() => setVisible(false), 350);
        setTimeout(() => setHidden(true), 900);
      }
    };
    requestAnimationFrame(tick);
  }, []);

  if (hidden) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9998,
        background: "var(--black)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.5s ease",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      {/* Background grid */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: "linear-gradient(rgba(31,45,64,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(31,45,64,0.2) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
        maskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, black 30%, transparent 100%)",
        pointerEvents: "none",
      }} />

      {/* Gold glow center */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: 500,
        height: 500,
        background: "radial-gradient(circle, rgba(201,168,76,0.10) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Brand mark */}
      <div style={{ position: "relative", marginBottom: 40, textAlign: "center" }}>
        <div style={{
          fontFamily: "var(--font-bebas)",
          fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
          letterSpacing: 4,
          color: "#fff",
          lineHeight: 1,
        }}>
          SUPERPERFORMANCE
        </div>
        <div className="shimmer-text" style={{
          fontFamily: "var(--font-bebas)",
          fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
          letterSpacing: 4,
          lineHeight: 1,
        }}>
          STOCKS
        </div>
        <div style={{
          fontFamily: "var(--font-bc)",
          fontSize: "0.78rem",
          color: "var(--gold)",
          letterSpacing: "3px",
          textTransform: "uppercase",
          fontWeight: 700,
          marginTop: 14,
        }}>
          Initialising the Super Performance Method
        </div>
      </div>

      {/* Progress counter */}
      <div style={{
        position: "relative",
        fontFamily: "var(--font-bebas)",
        fontSize: "clamp(4rem, 12vw, 9rem)",
        letterSpacing: 4,
        color: "var(--gold)",
        lineHeight: 1,
        filter: "drop-shadow(0 0 30px rgba(201,168,76,0.4))",
      }}>
        {progress}<span style={{ fontSize: "0.45em", marginLeft: 4 }}>%</span>
      </div>

      {/* Progress bar */}
      <div style={{
        position: "relative",
        width: "min(320px, 60vw)",
        height: 2,
        background: "rgba(201,168,76,0.12)",
        marginTop: 32,
        overflow: "hidden",
      }}>
        <div style={{
          height: "100%",
          width: `${progress}%`,
          background: "linear-gradient(90deg, var(--gold) 0%, var(--gold-2) 50%, var(--gold) 100%)",
          boxShadow: "0 0 14px rgba(201,168,76,0.8)",
          transition: "width 0.1s linear",
        }} />
      </div>

      {/* Bottom system text */}
      <div style={{
        position: "absolute",
        bottom: 40,
        fontFamily: "var(--font-bc)",
        fontSize: "0.7rem",
        color: "var(--grey-2)",
        letterSpacing: "2px",
        textTransform: "uppercase",
      }}>
        Loading 7 Modules · NSE + BSE · 100 Years of Wisdom
      </div>
    </div>
  );
}

"use client";
import { useEffect } from "react";
import HeroCanvas from "./HeroCanvas";

export default function Hero() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section style={{
      position: "relative",
      minHeight: "100vh",
      padding: "120px 5% 80px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
      background: "var(--obsidian)",
    }}>
      {/* 3D Candlestick Canvas Background */}
      <HeroCanvas />

      {/* Radial vignette — keeps headline razor sharp */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(7,8,9,0.7) 0%, rgba(7,8,9,0.3) 50%, transparent 100%)",
        pointerEvents: "none",
        zIndex: 1,
      }} />

      {/* Soft color blobs */}
      <div style={{
        position: "absolute",
        bottom: "-15%",
        left: "10%",
        width: 600,
        height: 600,
        background: "radial-gradient(circle, rgba(31,207,143,0.10) 0%, transparent 60%)",
        pointerEvents: "none",
        filter: "blur(40px)",
        zIndex: 1,
      }} />
      <div style={{
        position: "absolute",
        top: "10%",
        right: "10%",
        width: 500,
        height: 500,
        background: "radial-gradient(circle, rgba(231,200,115,0.08) 0%, transparent 60%)",
        pointerEvents: "none",
        filter: "blur(40px)",
        zIndex: 1,
      }} />

      {/* Content */}
      <div style={{
        position: "relative",
        zIndex: 2,
        maxWidth: 1200,
        width: "100%",
        textAlign: "center",
      }}>
        {/* Eyebrow badge */}
        <div className="animate-fade-up" style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "8px 18px",
          background: "rgba(231,200,115,0.06)",
          border: "1px solid rgba(231,200,115,0.2)",
          borderRadius: 999,
          marginBottom: 40,
          backdropFilter: "blur(12px)",
        }}>
          <span style={{
            width: 6, height: 6, background: "var(--gold)",
            borderRadius: "50%", animation: "pulseGold 2s ease infinite",
          }} />
          <span style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.7rem",
            color: "var(--gold)",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            fontWeight: 500,
          }}>Momentum & Growth Trading Education · India</span>
        </div>

        {/* Massive headline */}
        <h1 className="animate-fade-up lux-headline" style={{
          fontSize: "clamp(2.6rem, 6.2vw, 6rem)",
          marginBottom: 28,
          maxWidth: 1100,
          margin: "0 auto 28px",
        }}>
          Where Discipline<br />
          Meets the Market&apos;s{" "}
          <em>Biggest Winners.</em>
        </h1>

        {/* Subhead */}
        <p className="animate-fade-up lux-sub" style={{
          maxWidth: 720,
          margin: "0 auto 16px",
        }}>
          A research desk built on a rule-based growth-stock playbook —
          <strong style={{ color: "var(--warm-white)", fontWeight: 500 }}>{" "}
            the Trend Qualifier Checklist, Compression Breakout setups, Relative Strength
          </strong>{" "}
          — for NSE &amp; BSE. <em style={{ color: "var(--gold)" }}>Education-first. Never tips.</em>
        </p>

        {/* SEBI disclaimer line */}
        <p style={{
          fontSize: "0.7rem",
          color: "var(--grey-2)",
          fontFamily: "var(--font-mono)",
          letterSpacing: "0.08em",
          marginBottom: 40,
        }}>
          ⚠ Not SEBI-registered investment advice. Education & research only.
        </p>

        {/* CTAs */}
        <div className="animate-fade-up" style={{
          display: "flex",
          gap: 14,
          justifyContent: "center",
          flexWrap: "wrap",
          marginBottom: 48,
        }}>
          <a href="#pricing" className="cta-grad">
            Start Free <span>→</span>
          </a>
          <a href="#screener" className="cta-ghost">
            See the Screener
          </a>
        </div>

        {/* Trust line */}
        <div className="animate-fade-up" style={{
          display: "flex",
          gap: 28,
          justifyContent: "center",
          flexWrap: "wrap",
          fontSize: "0.78rem",
          color: "var(--grey)",
          fontFamily: "var(--font-body)",
          fontWeight: 400,
          marginBottom: 64,
        }}>
          {[
            "Built by a working trader",
            "100% rule-based system",
            "Education — not tips",
          ].map((t, i) => (
            <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: "var(--emerald)", fontWeight: 700 }}>✓</span>
              {t}
            </span>
          ))}
        </div>

        {/* Animated scroll cue */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}>
          <span style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.65rem",
            color: "var(--grey-2)",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
          }}>Scroll</span>
          <div style={{
            width: 1,
            height: 38,
            background: "linear-gradient(180deg, var(--gold), transparent)",
            animation: "lux-float 2.4s ease-in-out infinite",
          }} />
        </div>
      </div>
    </section>
  );
}

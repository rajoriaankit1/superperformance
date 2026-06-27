"use client";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 8, label: "Point Trend Checklist", suffix: "", duration: 1400 },
  { value: 200, label: "NSE Stocks Scanned Weekly", suffix: "+", duration: 1600 },
  { value: 52, label: "Case Studies / Year", suffix: "x", duration: 1500 },
  { value: 0, label: "Tips · Pure Education", suffix: "", duration: 1200, displayOverride: "No Tips" },
];

export default function Metrics() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(true); }),
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} style={{
      padding: "80px 5%",
      background: "var(--obsidian)",
      borderTop: "1px solid var(--border)",
      borderBottom: "1px solid var(--border)",
      position: "relative",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="sp-grid-4" style={{ gap: 0 }}>
          {stats.map((s, i) => (
            <Counter key={i} {...s} active={active} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({ value, label, suffix, duration, displayOverride, active, index }: {
  value: number; label: string; suffix: string; duration: number;
  displayOverride?: string; active: boolean; index: number;
}) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (displayOverride) return;

    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const p = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(value * eased));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [active, value, duration, displayOverride]);

  return (
    <div style={{
      padding: "32px 36px",
      borderRight: index < 3 ? "1px solid var(--border)" : "none",
      textAlign: "left",
      opacity: active ? 1 : 0,
      transform: active ? "translateY(0)" : "translateY(20px)",
      transition: `all 0.7s cubic-bezier(0.25,1,0.5,1) ${index * 0.1}s`,
    }}>
      <div style={{
        fontFamily: "var(--font-serif)",
        fontWeight: 400,
        fontSize: "clamp(2.6rem, 4vw, 3.6rem)",
        color: "var(--warm-white)",
        lineHeight: 1,
        marginBottom: 14,
        letterSpacing: "-0.02em",
      }}>
        {displayOverride ? (
          <span style={{ fontStyle: "italic", color: "var(--gold)" }}>{displayOverride}</span>
        ) : (
          <>
            {n}<span style={{ color: "var(--gold)" }}>{suffix}</span>
          </>
        )}
      </div>
      <div style={{
        fontFamily: "var(--font-mono)",
        fontSize: "0.72rem",
        color: "var(--grey)",
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        fontWeight: 500,
      }}>{label}</div>
    </div>
  );
}

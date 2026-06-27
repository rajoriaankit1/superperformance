"use client";
import { useEffect, useRef, useState } from "react";
import Tilt3D from "./Tilt3D";

export default function ChartPatterns() {
  return (
    <section id="patterns-visual" style={{
      padding: "100px 5%",
      background: "var(--dark)",
      borderTop: "1px solid var(--border)",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Floating particles */}
      <div style={{
        position: "absolute",
        top: "30%",
        left: "50%",
        transform: "translateX(-50%)",
        width: 900,
        height: 400,
        background: "radial-gradient(ellipse, rgba(201,168,76,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="section-label">Chart Patterns</div>
          <h2 style={{ fontSize: "clamp(2rem,4vw,3.2rem)", marginBottom: 16 }}>
            The Three Setups <span className="shimmer-text">We Trade</span>
          </h2>
          <p style={{
            fontSize: "1rem",
            color: "var(--grey)",
            maxWidth: 500,
            margin: "0 auto",
            lineHeight: 1.75,
          }}>
            We don&apos;t trade 50 patterns. We master three — and wait patiently for them to appear.
          </p>
        </div>

        {/* Pattern cards */}
        <div className="sp-grid-3">
          <PatternCard
            title="Compression Breakout"
            subtitle="Volatility contraction setup"
            desc="Price tightens in 3–5 contractions with declining volume. The breakout above the pivot on high volume is the entry."
            tag="High Accuracy"
            tagColor="var(--gold)"
            svg={<VcpSvg />}
            delay={0}
          />
          <PatternCard
            title="Cup & Handle"
            subtitle="Classic Accumulation Base"
            desc="A rounded base forming a 'cup' with a small consolidation 'handle'. Breakout above handle pivot with volume surge = entry."
            tag="Reliable Base"
            tagColor="var(--green)"
            svg={<CupHandleSvg />}
            delay={0.1}
          />
          <PatternCard
            title="Stage 2"
            subtitle="Trend Breakout Entry"
            desc="Stock transitions from Stage 1 base to Stage 2 advance. Confirmed by 50-day MA cross, expanding volume, and RS Rating surge."
            tag="Trend Riding"
            tagColor="var(--gold)"
            svg={<StageSvg />}
            delay={0.2}
          />
        </div>
      </div>
    </section>
  );
}

function PatternCard({ title, subtitle, desc, tag, tagColor, svg, delay }: {
  title: string;
  subtitle: string;
  desc: string;
  tag: string;
  tagColor: string;
  svg: React.ReactNode;
  delay: number;
}) {
  return (
    <Tilt3D
      maxTilt={11}
      scale={1.04}
      className="reveal"
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="glass-card depth-card" style={{
        borderRadius: 16,
        overflow: "hidden",
        height: "100%",
      }}>
        {/* Chart area */}
        <div style={{
          padding: "24px 20px 16px",
          background: "linear-gradient(180deg, var(--dark-2) 0%, var(--dark) 100%)",
          borderBottom: "1px solid var(--border)",
          height: 160,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}>
          {/* Faint grid lines */}
          <div style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "linear-gradient(rgba(31,45,64,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(31,45,64,0.4) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            opacity: 0.3,
            pointerEvents: "none",
          }} />
          {svg}
        </div>

        {/* Content */}
        <div style={{ padding: "22px 24px" }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 10,
          }}>
            <h3 style={{
              fontFamily: "var(--font-bebas)",
              fontSize: "1.8rem",
              letterSpacing: 2,
              color: "#fff",
            }}>{title}</h3>
            <div style={{
              fontSize: "0.62rem",
              fontWeight: 700,
              padding: "4px 10px",
              borderRadius: 4,
              background: `rgba(${tagColor === "var(--green)" ? "61,186,126" : "201,168,76"},0.1)`,
              border: `1px solid rgba(${tagColor === "var(--green)" ? "61,186,126" : "201,168,76"},0.25)`,
              color: tagColor,
              fontFamily: "var(--font-bc)",
              letterSpacing: "1.5px",
              textTransform: "uppercase",
            }}>{tag}</div>
          </div>
          <div style={{
            fontSize: "0.72rem",
            color: "var(--gold)",
            fontFamily: "var(--font-bc)",
            letterSpacing: "1px",
            textTransform: "uppercase",
            fontWeight: 700,
            marginBottom: 10,
          }}>{subtitle}</div>
          <p style={{ fontSize: "0.86rem", color: "var(--grey)", lineHeight: 1.7 }}>{desc}</p>
        </div>
      </div>
    </Tilt3D>
  );
}

function useDrawOnView() {
  const ref = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setDrawn(true); }),
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, drawn };
}

function VcpSvg() {
  const { ref, drawn } = useDrawOnView();
  return (
    <svg ref={ref} viewBox="0 0 320 120" width="100%" height="120" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="vcp-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#C9A84C" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0,90 L60,70 L90,80 L115,68 L130,74 L148,62 L158,66 L170,55 L178,58 L188,48 L200,30 L260,10 L320,2 L320,120 L0,120 Z"
        fill="url(#vcp-grad)" style={{ opacity: drawn ? 1 : 0, transition: "opacity 1.5s ease 0.5s" }} />
      <path d="M0,90 L60,70 L90,80 L115,68 L130,74 L148,62 L158,66 L170,55 L178,58 L188,48 L200,30 L260,10 L320,2"
        stroke="#C9A84C" strokeWidth="2.2" fill="none" strokeLinecap="round"
        strokeDasharray="600"
        strokeDashoffset={drawn ? 0 : 600}
        style={{
          transition: "stroke-dashoffset 2s ease",
          filter: "drop-shadow(0 0 6px rgba(201,168,76,0.7))",
        }} />
      <line x1="90" y1="50" x2="90" y2="120" stroke="rgba(201,168,76,0.2)" strokeWidth="1" strokeDasharray="3,3" />
      <line x1="130" y1="40" x2="130" y2="120" stroke="rgba(201,168,76,0.2)" strokeWidth="1" strokeDasharray="3,3" />
      <line x1="158" y1="30" x2="158" y2="120" stroke="rgba(201,168,76,0.2)" strokeWidth="1" strokeDasharray="3,3" />
      <line x1="178" y1="22" x2="178" y2="120" stroke="rgba(201,168,76,0.2)" strokeWidth="1" strokeDasharray="3,3" />
      <circle cx="200" cy="30" r="5" fill="#C9A84C"
        style={{ filter: "drop-shadow(0 0 8px rgba(201,168,76,0.9))", opacity: drawn ? 1 : 0, transition: "opacity 0.5s ease 1.8s" }}>
        <animate attributeName="r" values="5;7;5" dur="2s" repeatCount="indefinite" />
      </circle>
      <text x="84" y="45" fill="rgba(201,168,76,0.6)" fontSize="8">C1</text>
      <text x="124" y="35" fill="rgba(201,168,76,0.6)" fontSize="8">C2</text>
      <text x="152" y="25" fill="rgba(201,168,76,0.6)" fontSize="8">C3</text>
      <text x="205" y="28" fill="#C9A84C" fontSize="9" fontWeight="bold">PIVOT</text>
    </svg>
  );
}

function CupHandleSvg() {
  const { ref, drawn } = useDrawOnView();
  return (
    <svg ref={ref} viewBox="0 0 320 120" width="100%" height="120">
      <defs>
        <linearGradient id="cup-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3DBA7E" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#3DBA7E" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0,20 L40,20 C80,20 80,90 160,90 C240,90 240,20 260,20 L270,20 L270,35 L280,32 L290,38 L300,33 L310,20 L320,2 L320,120 L0,120 Z"
        fill="url(#cup-grad)" style={{ opacity: drawn ? 1 : 0, transition: "opacity 1.5s ease 0.5s" }} />
      <path d="M0,20 L40,20 C80,20 80,90 160,90 C240,90 240,20 260,20 L270,20 L270,35 L280,32 L290,38 L300,33 L310,20 L320,2"
        stroke="#3DBA7E" strokeWidth="2.2" fill="none" strokeLinecap="round"
        strokeDasharray="800"
        strokeDashoffset={drawn ? 0 : 800}
        style={{
          transition: "stroke-dashoffset 2.5s ease",
          filter: "drop-shadow(0 0 6px rgba(61,186,126,0.6))",
        }} />
      <text x="265" y="15" fill="rgba(61,186,126,0.7)" fontSize="8">Handle</text>
      <text x="140" y="108" fill="rgba(61,186,126,0.6)" fontSize="8" textAnchor="middle">Cup Base</text>
      <circle cx="320" cy="2" r="4" fill="#3DBA7E"
        style={{ filter: "drop-shadow(0 0 6px rgba(61,186,126,0.9))", opacity: drawn ? 1 : 0, transition: "opacity 0.5s ease 2.3s" }} />
    </svg>
  );
}

function StageSvg() {
  const { ref, drawn } = useDrawOnView();
  return (
    <svg ref={ref} viewBox="0 0 320 120" width="100%" height="120">
      <defs>
        <linearGradient id="stage-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#C9A84C" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0,95 L80,95 L80,88 L0,88 Z" fill="rgba(61,186,126,0.08)" />
      <path d="M0,92 L80,92" stroke="rgba(61,186,126,0.4)" strokeWidth="1.5" strokeDasharray="4,3" />
      <text x="35" y="86" fill="rgba(61,186,126,0.6)" fontSize="8" textAnchor="middle">Stage 1</text>
      <path d="M80,92 L160,55 L240,20 L320,2 L320,120 L80,120 Z"
        fill="url(#stage-grad)" style={{ opacity: drawn ? 1 : 0, transition: "opacity 1.5s ease 0.5s" }} />
      <path d="M80,92 L160,55 L240,20 L320,2"
        stroke="#C9A84C" strokeWidth="2.5" fill="none" strokeLinecap="round"
        strokeDasharray="400"
        strokeDashoffset={drawn ? 0 : 400}
        style={{
          transition: "stroke-dashoffset 2s ease",
          filter: "drop-shadow(0 0 7px rgba(201,168,76,0.7))",
        }} />
      <text x="190" y="55" fill="rgba(201,168,76,0.8)" fontSize="9" fontWeight="bold">Stage 2 ↑</text>
      <circle cx="80" cy="92" r="5" fill="#C9A84C"
        style={{ filter: "drop-shadow(0 0 7px rgba(201,168,76,0.9))", opacity: drawn ? 1 : 0, transition: "opacity 0.5s ease 1.5s" }}>
        <animate attributeName="r" values="5;7;5" dur="2s" repeatCount="indefinite" />
      </circle>
      <path d="M0,100 L80,96 L160,70 L240,38 L320,18"
        stroke="rgba(61,186,126,0.4)" strokeWidth="1" fill="none" strokeDasharray="5,3" />
      <text x="295" y="15" fill="rgba(61,186,126,0.6)" fontSize="7">50MA</text>
    </svg>
  );
}

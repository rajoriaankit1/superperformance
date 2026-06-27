"use client";
import Tilt3D from "./Tilt3D";

const masters = [
  {
    name: "Mark Minervini",
    years: "1990s–Present",
    title: "2× US Investing Champion",
    quote: "Every great trade starts with a great setup. Never trade without one.",
    key: "Momentum method — stage analysis, compression breakouts, trend qualification",
    color: "#C9A84C",
  },
  {
    name: "William O'Neil",
    years: "1960s–2000s",
    title: "Founder, Investor's Business Daily",
    quote: "The whole secret to winning in the stock market is to lose the least amount possible when you're wrong.",
    key: "CAN SLIM System — Growth + Technical + Volume",
    color: "#E8C56A",
  },
  {
    name: "Jesse Livermore",
    years: "1900s–1930s",
    title: "The Greatest Trader of All Time",
    quote: "It never was my thinking that made the big money — it was always my sitting.",
    key: "Pivotal Points, Tape Reading, Patience",
    color: "#C9A84C",
  },
  {
    name: "Nicolas Darvas",
    years: "1950s–1960s",
    title: "Made $2M as a Dancer",
    quote: "I only buy stocks making new highs on increased volume, in a box formation.",
    key: "Darvas Box — Momentum + Volume Expansion",
    color: "#E8C56A",
  },
  {
    name: "Richard Wyckoff",
    years: "1900s–1920s",
    title: "Market Structure Pioneer",
    quote: "Study the market's own actions to understand its real intentions.",
    key: "Accumulation/Distribution, Composite Operator",
    color: "#C9A84C",
  },
  {
    name: "Gerald Loeb",
    years: "1920s–1970s",
    title: "Wall Street Legend",
    quote: "The most important single factor in shaping security markets is public psychology.",
    key: "Concentration, Risk Control, Cutting Losses",
    color: "#E8C56A",
  },
];

export default function MastersWall() {
  return (
    <section id="method" style={{
      padding: "100px 5%",
      background: "var(--dark)",
      borderTop: "1px solid var(--border)",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Atmospheric glow */}
      <div style={{
        position: "absolute",
        top: "10%",
        left: "50%",
        transform: "translateX(-50%)",
        width: 1000,
        height: 600,
        background: "radial-gradient(ellipse, rgba(201,168,76,0.04) 0%, transparent 60%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="section-label">The Shoulders We Stand On</div>
          <h2 style={{ fontSize: "clamp(2rem,4vw,3.2rem)", marginBottom: 16 }}>
            100 Years of Market
            <span className="shimmer-text" style={{ display: "block" }}>
              Master Wisdom
            </span>
          </h2>
          <p style={{ fontSize: "1rem", color: "var(--grey)", maxWidth: 520, margin: "0 auto", lineHeight: 1.75 }}>
            Our system synthesizes the greatest trading minds in history — distilled into
            a single framework built for Indian markets.
          </p>
        </div>

        {/* Grid */}
        <div className="sp-grid-3">
          {masters.map((m, i) => (
            <Tilt3D
              key={i}
              maxTilt={10}
              scale={1.04}
              glowColor={`${m.color}33`}
              className="reveal"
              style={{ transitionDelay: `${i * 0.05}s` }}
            >
              <div className="glass-card depth-card" style={{
                borderRadius: 16,
                padding: "28px 26px",
                position: "relative",
                overflow: "hidden",
                height: "100%",
                cursor: "default",
              }}>
                {/* Top accent line */}
                <div style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 2,
                  background: `linear-gradient(90deg, transparent, ${m.color}, transparent)`,
                  filter: `drop-shadow(0 0 8px ${m.color}99)`,
                }} />

                {/* Corner orbit glow */}
                <div style={{
                  position: "absolute",
                  top: -40,
                  right: -40,
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  background: `radial-gradient(circle, ${m.color}22 0%, transparent 70%)`,
                  pointerEvents: "none",
                }} />

                {/* Name + era */}
                <div style={{ marginBottom: 14, position: "relative" }}>
                  <h3 style={{
                    fontFamily: "var(--font-bebas)",
                    fontSize: "1.6rem",
                    letterSpacing: 1,
                    color: "#fff",
                    lineHeight: 1,
                    marginBottom: 4,
                  }}>{m.name}</h3>
                  <div style={{
                    fontSize: "0.7rem",
                    color: "var(--gold)",
                    fontFamily: "var(--font-bc)",
                    letterSpacing: "1.5px",
                    textTransform: "uppercase",
                    fontWeight: 700,
                  }}>
                    {m.years} · {m.title}
                  </div>
                </div>

                {/* Quote */}
                <blockquote style={{
                  fontSize: "0.84rem",
                  color: "var(--grey)",
                  lineHeight: 1.7,
                  fontStyle: "italic",
                  marginBottom: 18,
                  paddingLeft: 14,
                  borderLeft: `2px solid ${m.color}`,
                  position: "relative",
                }}>
                  &ldquo;{m.quote}&rdquo;
                </blockquote>

                {/* Key concept */}
                <div style={{
                  background: "rgba(201,168,76,0.06)",
                  border: "1px solid rgba(201,168,76,0.15)",
                  borderRadius: 8,
                  padding: "10px 14px",
                  position: "relative",
                }}>
                  <div style={{
                    fontSize: "0.65rem",
                    color: "var(--gold)",
                    fontFamily: "var(--font-bc)",
                    letterSpacing: "1.5px",
                    textTransform: "uppercase",
                    fontWeight: 700,
                    marginBottom: 4,
                  }}>
                    Key Contribution
                  </div>
                  <div style={{ fontSize: "0.82rem", color: "var(--grey)", lineHeight: 1.5 }}>{m.key}</div>
                </div>
              </div>
            </Tilt3D>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";
import Tilt3D from "./Tilt3D";

const cards = [
  {
    title: "Trend Qualifier Checklist",
    desc: "An 8-point checklist filters every stock — 50/150/200 MA alignment, 52-week proximity, RS Rating. Only the strongest qualify. No exceptions.",
    icon: "▲",
    tag: "Filter",
  },
  {
    title: "Compression Breakout",
    desc: "The compression breakout setup. The signature setup of the world's most-disciplined growth traders. Tightening price, drying volume, precise pivot.",
    icon: "◈",
    tag: "Entry",
  },
  {
    title: "Relative Strength",
    desc: "Only stocks outperforming the Nifty 50 qualify. Leaders lead. Laggards lag. The market tells us where the institutional money is going — we listen.",
    icon: "⬆",
    tag: "Leadership",
  },
  {
    title: "Risk First",
    desc: "Stop-loss defined BEFORE the trade. 1–2% portfolio risk maximum. Position sizing calculated, not guessed. Survive every bad week. Compound every good year.",
    icon: "🛡",
    tag: "Defense",
  },
];

export default function TheMethod() {
  return (
    <section id="method" style={{
      padding: "140px 5%",
      background: "var(--obsidian)",
      borderTop: "1px solid var(--border)",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background atmosphere */}
      <div style={{
        position: "absolute",
        top: "15%",
        right: "5%",
        width: 600,
        height: 600,
        background: "radial-gradient(circle, rgba(231,200,115,0.05) 0%, transparent 70%)",
        pointerEvents: "none",
        filter: "blur(40px)",
      }} />
      <div style={{
        position: "absolute",
        bottom: "10%",
        left: "5%",
        width: 500,
        height: 500,
        background: "radial-gradient(circle, rgba(31,207,143,0.05) 0%, transparent 70%)",
        pointerEvents: "none",
        filter: "blur(40px)",
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div className="reveal" style={{ marginBottom: 80, maxWidth: 800 }}>
          <div className="lux-eyebrow" style={{ marginBottom: 28 }}>The Method</div>
          <h2 className="lux-headline" style={{ marginBottom: 24 }}>
            Four pillars. <em>Zero opinions.</em>
          </h2>
          <p className="lux-sub" style={{ maxWidth: 640 }}>
            Every setup we study passes the same four filters —
            <em style={{ color: "var(--warm-white)", fontStyle: "normal", fontWeight: 500 }}> a disciplined, rule-based growth-stock method</em>, refined for the rhythm of NSE &amp; BSE.
          </p>
        </div>

        {/* Cards */}
        <div className="sp-grid-2" style={{ gap: 28 }}>
          {cards.map((c, i) => (
            <Tilt3D
              key={i}
              maxTilt={5}
              scale={1.015}
              glowColor="rgba(231,200,115,0.18)"
              className="reveal"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="glass" style={{
                borderRadius: 18,
                padding: "36px 36px 32px",
                position: "relative",
                overflow: "hidden",
                height: "100%",
                minHeight: 260,
              }}>
                {/* Top gold line */}
                <div style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 1,
                  background: "linear-gradient(90deg, transparent, var(--gold), transparent)",
                  opacity: 0.5,
                }} />

                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: 24,
                }}>
                  <div style={{
                    fontSize: "2.4rem",
                    color: "var(--gold)",
                    fontFamily: "var(--font-serif)",
                    lineHeight: 1,
                    filter: "drop-shadow(0 0 14px rgba(231,200,115,0.4))",
                  }}>{c.icon}</div>
                  <div style={{
                    fontSize: "0.62rem",
                    fontFamily: "var(--font-mono)",
                    color: "var(--gold)",
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    padding: "4px 10px",
                    border: "1px solid rgba(231,200,115,0.3)",
                    borderRadius: 999,
                    fontWeight: 500,
                  }}>{c.tag}</div>
                </div>

                <h3 style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "2rem",
                  fontWeight: 400,
                  color: "var(--warm-white)",
                  letterSpacing: "-0.01em",
                  marginBottom: 16,
                  lineHeight: 1.1,
                }}>{c.title}</h3>

                <p style={{
                  fontSize: "0.95rem",
                  color: "var(--grey)",
                  lineHeight: 1.7,
                  fontFamily: "var(--font-body)",
                }}>{c.desc}</p>
              </div>
            </Tilt3D>
          ))}
        </div>
      </div>
    </section>
  );
}

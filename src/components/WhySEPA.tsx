"use client";
import Tilt3D from "./Tilt3D";

const rows = [
  { feature: "Entry logic", sepa: "Rule-based entry with a Compression Breakout", others: "Random tips, gut feel" },
  { feature: "Risk management", sepa: "Stop-loss defined before every trade", others: "Hope-based exits" },
  { feature: "Market timing", sepa: "Only trade in confirmed uptrends", others: "Trade in all conditions" },
  { feature: "Stock selection", sepa: "RS Rating + Stage 2 + Volume filter", others: "News, rumours, operator calls" },
  { feature: "Position sizing", sepa: "1–2% max risk per trade rule", others: "All-in gambles" },
  { feature: "Methodology", sepa: "A rule-based growth-stock method, refined for NSE & BSE", others: "Anonymous, unverified claims" },
  { feature: "Education", sepa: "You learn the system — trade independently", others: "You stay dependent on the tipster" },
];

export default function WhySEPA() {
  return (
    <section style={{
      padding: "100px 5%",
      background: "var(--dark)",
      borderTop: "1px solid var(--border)",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background atmosphere */}
      <div style={{
        position: "absolute",
        top: "10%",
        left: "50%",
        transform: "translateX(-50%)",
        width: 800,
        height: 500,
        background: "radial-gradient(ellipse, rgba(201,168,76,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 900, margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: "center", marginBottom: 56 }}>
          <div className="section-label">Why this method?</div>
          <h2 style={{ fontSize: "clamp(2rem,4vw,3.2rem)", marginBottom: 14 }}>
            System vs. <span className="shimmer-text">Speculation</span>
          </h2>
          <p style={{
            fontSize: "1rem",
            color: "var(--grey)",
            maxWidth: 500,
            margin: "0 auto",
            lineHeight: 1.75,
          }}>
            Most Indian traders lose money not because markets are unfair — but because they trade without a system.
            Here&apos;s how The Super Performance Method changes that.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="glass-card depth-card reveal" style={{
          borderRadius: 16,
          overflow: "hidden",
        }}>
          {/* Table Header */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            background: "linear-gradient(180deg, var(--dark-2) 0%, rgba(15,24,37,0.95) 100%)",
            borderBottom: "1px solid var(--border)",
            padding: "16px 24px",
          }}>
            <div style={{
              fontSize: "0.72rem",
              fontWeight: 700,
              color: "var(--grey-2)",
              textTransform: "uppercase",
              letterSpacing: "1.5px",
              fontFamily: "var(--font-bc)",
            }}>Criteria</div>
            <div style={{
              fontSize: "0.72rem",
              fontWeight: 700,
              color: "var(--gold)",
              textTransform: "uppercase",
              letterSpacing: "1.5px",
              textAlign: "center",
              fontFamily: "var(--font-bc)",
            }}>⚡ The Method</div>
            <div style={{
              fontSize: "0.72rem",
              fontWeight: 700,
              color: "var(--grey-2)",
              textTransform: "uppercase",
              letterSpacing: "1.5px",
              textAlign: "center",
              fontFamily: "var(--font-bc)",
            }}>❌ Tip-based Trading</div>
          </div>

          {/* Rows with hover glow */}
          {rows.map((row, i) => (
            <div key={i} style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              padding: "16px 24px",
              borderBottom: i < rows.length - 1 ? "1px solid var(--border)" : "none",
              background: i % 2 === 0 ? "rgba(15,24,37,0.4)" : "rgba(19,31,46,0.3)",
              transition: "background 0.2s",
              position: "relative",
            }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.background = "rgba(201,168,76,0.05)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.background = i % 2 === 0 ? "rgba(15,24,37,0.4)" : "rgba(19,31,46,0.3)";
              }}
            >
              <div style={{
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "var(--grey)",
                display: "flex",
                alignItems: "center",
              }}>
                {row.feature}
              </div>
              <div style={{
                fontSize: "0.84rem",
                color: "#4ade80",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                gap: 8,
              }}>
                <span style={{ color: "#4ade80", fontWeight: 700, flexShrink: 0 }}>✓</span> {row.sepa}
              </div>
              <div style={{
                fontSize: "0.84rem",
                color: "var(--grey-2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                gap: 8,
                opacity: 0.7,
              }}>
                <span style={{ color: "#ff4d6a", fontWeight: 700, flexShrink: 0 }}>✕</span> {row.others}
              </div>
            </div>
          ))}
        </div>

        {/* Stats — Bento Grid */}
        <div className="sp-grid-3" style={{ marginTop: 40 }}>
          {[
            { num: "90%", label: "of traders lose money without a systematic approach", icon: "📉" },
            { num: "1", label: "rule-based framework, built by a working trader + Chartered Accountant", icon: "🎓" },
            { num: "₹0", label: "to start — no credit card required for free plan", icon: "🎯" },
          ].map((s, i) => (
            <Tilt3D
              key={i}
              maxTilt={8}
              scale={1.03}
              className="reveal"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="glass-card depth-card" style={{
                borderRadius: 12,
                padding: "28px 24px",
                textAlign: "center",
                height: "100%",
                position: "relative",
                overflow: "hidden",
              }}>
                <div style={{
                  fontSize: "1.5rem",
                  marginBottom: 10,
                  filter: "drop-shadow(0 0 10px rgba(201,168,76,0.3))",
                }}>{s.icon}</div>
                <div style={{
                  fontFamily: "var(--font-bebas)",
                  fontSize: "2.8rem",
                  letterSpacing: 1,
                  color: "var(--gold)",
                  marginBottom: 8,
                  lineHeight: 1,
                }}>{s.num}</div>
                <div style={{
                  fontSize: "0.84rem",
                  color: "var(--grey)",
                  lineHeight: 1.6,
                }}>{s.label}</div>
              </div>
            </Tilt3D>
          ))}
        </div>
      </div>
    </section>
  );
}

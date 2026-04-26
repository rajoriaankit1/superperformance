"use client";

const rows = [
  { feature: "Entry logic", sepa: "Specific entry point with VCP breakout", others: "Random tips, gut feel" },
  { feature: "Risk management", sepa: "Stop-loss defined before every trade", others: "Hope-based exits" },
  { feature: "Market timing", sepa: "Only trade in confirmed uptrends", others: "Trade in all conditions" },
  { feature: "Stock selection", sepa: "RS Rating + Stage 2 + Volume filter", others: "News, rumours, operator calls" },
  { feature: "Position sizing", sepa: "1–2% max risk per trade rule", others: "All-in gambles" },
  { feature: "Track record", sepa: "Based on 2× US Investing Champion results", others: "Anonymous, unverified claims" },
  { feature: "Education", sepa: "You learn the system — trade independently", others: "You stay dependent on the tipster" },
];

export default function WhySEPA() {
  return (
    <section style={{ padding: "100px 5%", background: "var(--navy-2)", borderTop: "1px solid var(--border)" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{
            display: "inline-block", background: "rgba(240,165,0,0.1)",
            border: "1px solid rgba(240,165,0,0.25)", color: "var(--gold)",
            fontSize: "0.72rem", fontWeight: 700, padding: "5px 14px",
            borderRadius: 20, letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 16,
          }}>Why SEPA?</div>
          <h2 style={{ fontSize: "clamp(1.8rem,3.5vw,2.6rem)", marginBottom: 14, letterSpacing: "-0.5px" }}>
            System vs. Speculation
          </h2>
          <p style={{ fontSize: "1rem", color: "var(--grey-1)", maxWidth: 500, margin: "0 auto", lineHeight: 1.7 }}>
            Most Indian traders lose money not because markets are unfair — but because they trade without a system.
            Here&apos;s how SEPA changes that.
          </p>
        </div>

        {/* Comparison Table */}
        <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden" }}>
          {/* Table Header */}
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
            background: "var(--navy-2)", borderBottom: "1px solid var(--border)", padding: "16px 24px",
          }}>
            <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--grey-2)", textTransform: "uppercase", letterSpacing: "1px" }}>Criteria</div>
            <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--gold)", textTransform: "uppercase", letterSpacing: "1px", textAlign: "center" }}>⚡ SEPA System</div>
            <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--grey-2)", textTransform: "uppercase", letterSpacing: "1px", textAlign: "center" }}>❌ Tip-based Trading</div>
          </div>

          {/* Rows */}
          {rows.map((row, i) => (
            <div key={i} style={{
              display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
              padding: "18px 24px", borderBottom: i < rows.length - 1 ? "1px solid var(--border)" : "none",
              background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.02)",
            }}>
              <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--grey-1)", display: "flex", alignItems: "center" }}>
                {row.feature}
              </div>
              <div style={{ fontSize: "0.84rem", color: "#4ade80", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", gap: 8 }}>
                <span style={{ color: "#4ade80", fontWeight: 700 }}>✓</span> {row.sepa}
              </div>
              <div style={{ fontSize: "0.84rem", color: "var(--grey-2)", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", gap: 8, opacity: 0.7 }}>
                <span style={{ color: "#ff4d6a", fontWeight: 700 }}>✕</span> {row.others}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom stat */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, marginTop: 40 }}>
          {[
            { num: "90%", label: "of traders lose money without a system" },
            { num: "2×", label: "US Investing Champion — the methodology behind SEPA" },
            { num: "₹499", label: "per month to trade with a proven system" },
          ].map((s, i) => (
            <div key={i} style={{
              background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12,
              padding: "24px 20px", textAlign: "center",
            }}>
              <div style={{ fontFamily: "var(--font-space)", fontSize: "2rem", fontWeight: 800, color: "var(--gold)", marginBottom: 8 }}>
                {s.num}
              </div>
              <div style={{ fontSize: "0.82rem", color: "var(--grey-1)", lineHeight: 1.5 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

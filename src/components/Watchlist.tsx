"use client";
export default function Watchlist() {
  return (
    <section id="watchlist" style={{
      background: "var(--navy-2)",
      borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)",
      padding: "100px 5%",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}
        className="grid-cols-1 lg:grid-cols-2">

        {/* Left */}
        <div>
          <div style={{
            display: "inline-block", background: "rgba(240,165,0,0.1)",
            border: "1px solid rgba(240,165,0,0.25)", color: "var(--gold)",
            fontSize: "0.72rem", fontWeight: 700, padding: "5px 14px",
            borderRadius: 20, letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 16,
          }}>Historical Case Studies</div>

          <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.4rem)", marginBottom: 16, letterSpacing: "-0.5px" }}>
            Every Setup Explained.<br />
            <span style={{ color: "var(--gold)" }}>Not Just a List.</span>
          </h2>

          <p style={{ color: "var(--grey-1)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 32 }}>
            We break down real Indian stocks that formed Compression Breakout setups
            in Stage 2 uptrends — using price data at least 3 months old, studied with hindsight.
            Each case includes the full method breakdown so you can learn how to define your
            own entry, stop and risk. Past examples for education only — never tips.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 36 }}>
            {[
              { icon: "📅", text: "Studied with hindsight using data at least 3 months old" },
              { icon: "🎯", text: "Learn how to define your own entry, stop and risk" },
              { icon: "📊", text: "Full method breakdown: fundamentals + technicals + RS rating" },
              { icon: "🔔", text: "See how a base resolves around its pivot point" },
            ].map(item => (
              <div key={item.text} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                <span style={{ fontSize: "1.1rem", flexShrink: 0 }}>{item.icon}</span>
                <span style={{ fontSize: "0.9rem", color: "var(--grey-1)", lineHeight: 1.55 }}>{item.text}</span>
              </div>
            ))}
          </div>

          <a href="#pricing" style={{
            background: "var(--gold)", color: "#000", fontFamily: "var(--font-space)",
            fontWeight: 700, fontSize: "0.92rem", padding: "13px 26px",
            borderRadius: 8, textDecoration: "none", display: "inline-block",
            transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "var(--gold-2)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "var(--gold)"; e.currentTarget.style.transform = "translateY(0)"; }}
          >Explore the Case Studies →</a>
        </div>

        {/* Right — Sample Stock Card */}
        <div>
          <div style={{ marginBottom: 10, fontSize: "0.75rem", color: "var(--grey-2)", textAlign: "right", letterSpacing: "0.5px" }}>
            SAMPLE CASE STUDY · DATA 3+ MONTHS OLD
          </div>
          <div style={{
            background: "var(--card)", border: "1px solid var(--border)",
            borderRadius: 14, overflow: "hidden",
            boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
          }}>
            {/* Card Header */}
            <div style={{
              background: "var(--navy-3)", padding: "16px 20px",
              display: "flex", alignItems: "center", justifyContent: "space-between",
              borderBottom: "1px solid var(--border)",
            }}>
              <div>
                <div style={{ fontFamily: "var(--font-space)", fontSize: "1.1rem", fontWeight: 800 }}>DIXON TECH</div>
                <div style={{ fontSize: "0.73rem", color: "var(--grey-2)", marginTop: 2 }}>Dixon Technologies · NSE</div>
              </div>
              <div style={{
                background: "rgba(0,212,138,0.1)", border: "1px solid rgba(0,212,138,0.3)",
                color: "var(--green)", fontSize: "0.68rem", fontWeight: 700,
                padding: "5px 10px", borderRadius: 6,
              }}>STAGE 2</div>
            </div>

            {/* Metrics */}
            <div style={{ padding: "18px 20px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 18 }}>
                {[
                  { label: "RS Rating", value: "94", color: "var(--green)" },
                  { label: "EPS Growth", value: "+68% YoY", color: "var(--green)" },
                  { label: "Base Length", value: "9 Weeks", color: "#fff" },
                  { label: "Contractions", value: "3 Tightenings", color: "var(--gold)" },
                  { label: "Float", value: "Low Float", color: "#fff" },
                  { label: "Pattern", value: "Compression ✓", color: "var(--gold)" },
                ].map(m => (
                  <div key={m.label} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    <span style={{ fontSize: "0.62rem", color: "var(--grey-2)", textTransform: "uppercase", letterSpacing: "1px" }}>{m.label}</span>
                    <span style={{ fontFamily: "var(--font-space)", fontSize: "0.88rem", fontWeight: 700, color: m.color }}>{m.value}</span>
                  </div>
                ))}
              </div>

              {/* Analysis */}
              <div style={{
                background: "var(--navy-3)", border: "1px solid var(--border)",
                borderRadius: 10, padding: "14px 16px", marginBottom: 16,
              }}>
                <div style={{ fontSize: "0.65rem", color: "var(--gold)", fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", marginBottom: 8 }}>
                  Method Breakdown
                </div>
                <p style={{ fontSize: "0.82rem", color: "var(--grey-1)", lineHeight: 1.65 }}>
                  Historical example (price data 3+ months old). In this base, Dixon formed a textbook 9-week Compression Breakout base with 3 contractions. Volume dried up 65% in the final week. EPS had grown 68% YoY. An RS Rating of 94 showed strong relative strength vs Nifty 500. The pivot sat near ₹17,450 — study how price behaved around it and how you would have defined your own entry, stop and risk. Past educational case, not a recommendation.
                </p>
              </div>

              {/* What to learn */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
                {[
                  { label: "Define Entry", value: "Your Pivot", color: "var(--gold)" },
                  { label: "Define Stop", value: "Your Risk", color: "var(--red)" },
                  { label: "Define Target", value: "Your Plan", color: "var(--green)" },
                ].map(l => (
                  <div key={l.label} style={{
                    background: "var(--navy-3)", border: "1px solid var(--border)",
                    borderRadius: 8, padding: "10px 12px", textAlign: "center",
                  }}>
                    <span style={{ display: "block", fontSize: "0.6rem", color: "var(--grey-2)", textTransform: "uppercase", letterSpacing: "1px", marginBottom: 5 }}>{l.label}</span>
                    <span style={{ fontFamily: "var(--font-space)", fontSize: "0.82rem", fontWeight: 700, color: l.color }}>{l.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Locked section */}
            <div style={{
              borderTop: "1px solid var(--border)", padding: "16px 20px",
              textAlign: "center", background: "rgba(240,165,0,0.02)",
            }}>
              <div style={{ fontSize: "0.78rem", color: "var(--grey-2)", marginBottom: 10 }}>
                🔒 More historical case studies — available to members only
              </div>
              <a href="#pricing" style={{
                background: "var(--gold)", color: "#000", fontFamily: "var(--font-space)",
                fontWeight: 700, fontSize: "0.82rem", padding: "9px 22px",
                borderRadius: 7, textDecoration: "none", display: "inline-block",
              }}>Unlock All Case Studies →</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

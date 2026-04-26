"use client";
export default function Footer() {
  const footerLinks = {
    Learn: ["Stage Analysis", "VCP Pattern", "SEPA Explained", "Risk Management", "Trading Psychology", "Free Articles"],
    Tools: ["NSE/BSE Screener", "Weekly Watchlist", "RS Rating Tool", "Stage 2 Scanner", "VCP Detector"],
    Company: ["About Us", "Our Methodology", "Contact", "Privacy Policy", "Terms of Service", "Disclaimer"],
    Community: ["Private Telegram", "Weekly Live Sessions", "Member Stories", "Trading Journal", "Refer a Trader"],
  };

  return (
    <>
      {/* Final CTA */}
      <section style={{
        padding: "100px 5%", textAlign: "center",
        background: "var(--navy-2)", borderTop: "1px solid var(--border)",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
          width: 600, height: 300, pointerEvents: "none",
          background: "radial-gradient(ellipse, rgba(240,165,0,0.07) 0%, transparent 70%)",
        }} />

        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{
            display: "inline-block", background: "rgba(240,165,0,0.1)",
            border: "1px solid rgba(240,165,0,0.25)", color: "var(--gold)",
            fontSize: "0.72rem", fontWeight: 700, padding: "5px 14px",
            borderRadius: 20, letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 20,
          }}>Join 1,000+ Indian Traders</div>

          <h2 style={{ fontSize: "clamp(2rem,4vw,3rem)", marginBottom: 18, letterSpacing: "-0.5px", maxWidth: 620, margin: "0 auto 18px" }}>
            India Has 14 Crore Investors.<br />
            <span style={{
              background: "linear-gradient(135deg, var(--gold) 0%, var(--gold-2) 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>Be Part of the 1% with a System.</span>
          </h2>

          <p style={{ fontSize: "1rem", color: "var(--grey-1)", maxWidth: 480, margin: "0 auto 40px", lineHeight: 1.7 }}>
            Stop taking random tips. Stop gambling. Start trading with the same
            methodology used by a 2× US Investing Champion — built for Indian markets.
          </p>

          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#pricing" style={{
              background: "var(--gold)", color: "#000", fontFamily: "var(--font-space)",
              fontWeight: 700, fontSize: "1rem", padding: "15px 32px",
              borderRadius: 9, textDecoration: "none", display: "inline-flex",
              alignItems: "center", gap: 8, transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "var(--gold-2)"; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 10px 30px rgba(240,165,0,0.25)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "var(--gold)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              Start Your Free Trial →
            </a>
            <a href="#watchlist" style={{
              background: "transparent", color: "#fff", fontFamily: "var(--font-space)",
              fontWeight: 600, fontSize: "1rem", padding: "14px 32px",
              borderRadius: 9, textDecoration: "none", border: "1.5px solid var(--border-2)",
              display: "inline-flex", alignItems: "center", gap: 8, transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.color = "var(--gold)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border-2)"; e.currentTarget.style.color = "#fff"; }}
            >
              See Sample Picks
            </a>
          </div>

          <p style={{ marginTop: 20, fontSize: "0.78rem", color: "var(--grey-2)" }}>
            7-day free trial · No credit card required · Cancel anytime
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: "var(--navy)", borderTop: "1px solid var(--border)", padding: "64px 5% 32px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>

          {/* Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }}
            className="grid-cols-1 md:grid-cols-2 lg:grid-cols-4">

            {/* Brand */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{
                  width: 36, height: 36, background: "var(--gold)", borderRadius: 8,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "var(--font-space)", fontWeight: 800, fontSize: "1rem", color: "#000",
                }}>SP</div>
                <div>
                  <div style={{ fontFamily: "var(--font-space)", fontWeight: 700, fontSize: "0.9rem" }}>SuperPerformance</div>
                  <div style={{ fontSize: "0.6rem", color: "var(--gold)", letterSpacing: "2px", textTransform: "uppercase" }}>India</div>
                </div>
              </div>
              <p style={{ fontSize: "0.84rem", color: "var(--grey-2)", lineHeight: 1.7, maxWidth: 260, marginBottom: 20 }}>
                India&apos;s first platform for SEPA-based momentum trading. Helping Indian traders stop gambling and start winning with a proven system.
              </p>
              {/* Socials */}
              <div style={{ display: "flex", gap: 8 }}>
                {[
                  { label: "𝕏", title: "Twitter/X" },
                  { label: "▶", title: "YouTube" },
                  { label: "📸", title: "Instagram" },
                  { label: "✈", title: "Telegram" },
                ].map(s => (
                  <a key={s.title} href="#" title={s.title} style={{
                    width: 36, height: 36, borderRadius: 8,
                    background: "var(--card)", border: "1px solid var(--border)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "var(--grey-1)", textDecoration: "none", fontSize: "0.85rem",
                    transition: "all 0.2s",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.color = "var(--gold)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--grey-1)"; }}
                  >{s.label}</a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading}>
                <h4 style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1.5px", color: "var(--grey-2)", marginBottom: 20, fontWeight: 700 }}>
                  {heading}
                </h4>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                  {links.map(link => (
                    <li key={link}>
                      <a href="#" style={{
                        textDecoration: "none", color: "var(--grey-1)",
                        fontSize: "0.85rem", transition: "color 0.2s",
                      }}
                        onMouseEnter={e => { e.currentTarget.style.color = "#fff"; }}
                        onMouseLeave={e => { e.currentTarget.style.color = "var(--grey-1)"; }}
                      >{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Disclaimer */}
          <div style={{
            background: "var(--navy-2)", border: "1px solid var(--border)",
            borderRadius: 8, padding: "16px 20px", marginBottom: 28,
          }}>
            <p style={{ fontSize: "0.73rem", color: "var(--grey-2)", lineHeight: 1.65 }}>
              <strong style={{ color: "var(--grey-1)" }}>Disclaimer:</strong> SuperPerformance Stocks is an educational platform only. We are not SEBI registered investment advisors. All content is for educational purposes only and does not constitute financial advice. Trading in stocks involves risk. Past performance is not indicative of future results. Please consult a SEBI registered advisor before making any investment decisions.
            </p>
          </div>

          {/* Bottom bar */}
          <div style={{
            borderTop: "1px solid var(--border)", paddingTop: 24,
            display: "flex", alignItems: "center", justifyContent: "space-between",
            flexWrap: "wrap", gap: 12,
          }}>
            <p style={{ fontSize: "0.78rem", color: "var(--grey-2)" }}>
              © 2025 SuperPerformanceStocks.com · All rights reserved
            </p>
            <div style={{ display: "flex", gap: 20 }}>
              {["Privacy Policy", "Terms of Service", "Refund Policy"].map(l => (
                <a key={l} href="#" style={{ fontSize: "0.78rem", color: "var(--grey-2)", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => { e.currentTarget.style.color = "var(--grey-1)"; }}
                  onMouseLeave={e => { e.currentTarget.style.color = "var(--grey-2)"; }}
                >{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

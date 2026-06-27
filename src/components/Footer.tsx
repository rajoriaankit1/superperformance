"use client";

const footerLinks: Record<string, { label: string; href: string; soon?: boolean }[]> = {
  Method: [
    { label: "Trend Qualifier Checklist", href: "#method" },
    { label: "Compression Breakout", href: "#method" },
    { label: "Relative Strength", href: "#method" },
    { label: "Risk First", href: "#method" },
  ],
  Tools: [
    { label: "Weekly Screener", href: "#screener" },
    { label: "Risk Calculator", href: "#risk-calc" },
    { label: "Setup Library", href: "#", soon: true },
    { label: "Case-Study Library", href: "#", soon: true },
  ],
  Desk: [
    { label: "Membership", href: "#pricing" },
    { label: "Telegram", href: "#", soon: true },
    { label: "Sunday Live Session", href: "#", soon: true },
    { label: "WhatsApp Founder", href: "https://wa.me/917208951266" },
  ],
  Compliance: [
    { label: "Disclaimer", href: "/disclaimer" },
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Refund", href: "/refund" },
    { label: "Contact", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer style={{
      background: "var(--obsidian-2)",
      borderTop: "1px solid var(--border)",
      padding: "80px 5% 32px",
      position: "relative",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>

        {/* Grid */}
        <div className="sp-grid-footer" style={{ marginBottom: 56 }}>

          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <span style={{
                width: 32, height: 32, borderRadius: 7,
                background: "var(--grad-cta)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 600,
                color: "#0a0a0a", fontSize: "1.1rem",
              }}>S</span>
              <span style={{
                fontFamily: "var(--font-serif)",
                fontSize: "1.4rem",
                color: "var(--warm-white)",
              }}>
                Super Performance
                <span style={{ color: "var(--gold)", fontStyle: "italic" }}> Stocks</span>
              </span>
            </div>

            <p style={{
              fontSize: "0.88rem",
              color: "var(--grey)",
              lineHeight: 1.7,
              maxWidth: 280,
              marginBottom: 24,
            }}>
              India&apos;s research desk for momentum &amp; growth-stock trading — a rule-based
              growth-stock method, refined for NSE &amp; BSE. Education-first. Never tips.
            </p>

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {[
                { l: "𝕏", t: "X / Twitter", h: "#" },
                { l: "▶", t: "YouTube", h: "#" },
                { l: "📸", t: "Instagram", h: "#" },
                { l: "✈", t: "Telegram", h: "#" },
                { l: "🟢", t: "WhatsApp", h: "https://wa.me/917208951266" },
              ].map((s) => (
                <a key={s.t} href={s.h} title={s.t}
                  target={s.h.startsWith("http") ? "_blank" : undefined}
                  rel={s.h.startsWith("http") ? "noopener noreferrer" : undefined}
                  style={{
                    width: 38, height: 38, borderRadius: 999,
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "var(--grey)", textDecoration: "none", fontSize: "0.95rem",
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--gold)";
                    e.currentTarget.style.color = "var(--gold)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                    e.currentTarget.style.color = "var(--grey)";
                  }}
                >{s.l}</a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 style={{
                fontSize: "0.66rem",
                fontFamily: "var(--font-mono)",
                fontWeight: 500,
                color: "var(--gold)",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                marginBottom: 22,
              }}>{heading}</h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      style={{
                        textDecoration: "none",
                        color: link.soon ? "var(--grey-2)" : "var(--grey)",
                        fontSize: "0.86rem",
                        transition: "color 0.2s",
                        opacity: link.soon ? 0.55 : 1,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                      onMouseEnter={(e) => { if (!link.soon) e.currentTarget.style.color = "var(--warm-white)"; }}
                      onMouseLeave={(e) => { if (!link.soon) e.currentTarget.style.color = "var(--grey)"; }}
                      onClick={(e) => { if (link.soon) e.preventDefault(); }}
                    >
                      {link.label}
                      {link.soon && (
                        <span style={{
                          fontSize: "0.56rem",
                          color: "var(--gold)",
                          fontFamily: "var(--font-mono)",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          border: "1px solid rgba(231,200,115,0.25)",
                          padding: "1px 5px",
                          borderRadius: 3,
                        }}>Soon</span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Full disclaimer */}
        <div id="disclaimer" className="glass" style={{
          padding: "20px 24px",
          borderRadius: 12,
          marginBottom: 28,
        }}>
          <div style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.65rem",
            color: "var(--gold)",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            fontWeight: 500,
            marginBottom: 10,
          }}>⚠ Important Disclaimer</div>
          <p style={{
            fontSize: "0.78rem",
            color: "var(--grey)",
            lineHeight: 1.7,
            fontFamily: "var(--font-body)",
          }}>
            Super Performance Stocks is an <strong style={{ color: "var(--warm-white)" }}>EDUCATION and RESEARCH platform only</strong>.
            We are <strong style={{ color: "var(--gold)" }}>NOT a SEBI-registered Investment Adviser or Research Analyst</strong>.
            Nothing on this site is investment advice, or a buy, sell or hold
            recommendation. We do not provide tips, targets, model portfolios or
            guaranteed returns. Any securities named anywhere on this platform are
            historical teaching examples only, discussed using price data that is at
            least 3 months old, and are not current recommendations. Trading and
            investing in securities is subject to market risks including the loss of
            principal. Past performance is not indicative of future results. Always do
            your own research and consult a SEBI-registered investment adviser before
            taking any position.
          </p>
        </div>

        {/* Bottom bar */}
        <div className="sp-footer-bottom" style={{
          borderTop: "1px solid var(--border)",
          paddingTop: 24,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}>
          <p style={{
            fontSize: "0.76rem",
            color: "var(--grey-2)",
            fontFamily: "var(--font-mono)",
            letterSpacing: "0.05em",
          }}>
            © 2026 Super Performance Stocks · Made with discipline in Mumbai
          </p>
          <p style={{
            fontSize: "0.72rem",
            color: "var(--grey-2)",
            fontFamily: "var(--font-mono)",
            letterSpacing: "0.05em",
          }}>
            Education platform · India
          </p>
        </div>
      </div>
    </footer>
  );
}

"use client";

const items = [
  {
    quote: "The discipline of the method and its case studies is what changed my trading. I stopped guessing and started executing.",
    name: "Founding Trader · Bengaluru",
    role: "Pro Desk Member",
    stars: 5,
  },
  {
    quote: "Finally a platform that teaches the WHY behind each setup, not just tips. The risk calculator alone is worth Pro.",
    name: "Founding Trader · Mumbai",
    role: "Pro Desk Member",
    stars: 5,
  },
  {
    quote: "I lost money for 3 years on Telegram tips. One month into the method I understood what I was missing.",
    name: "Founding Trader · Pune",
    role: "Pro Desk Member",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section style={{
      padding: "140px 5%",
      background: "var(--obsidian-2)",
      borderTop: "1px solid var(--border)",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div className="reveal" style={{ textAlign: "center", marginBottom: 64 }}>
          <div className="lux-eyebrow" style={{ marginBottom: 28, justifyContent: "center" }}>From the Desk</div>
          <h2 className="lux-headline">
            What members <em>are saying.</em>
          </h2>
          <p style={{
            fontSize: "0.74rem",
            color: "var(--grey-2)",
            fontFamily: "var(--font-mono)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginTop: 14,
          }}>Illustrative · Founding member quotes shown anonymously</p>
        </div>

        <div className="sp-grid-3" style={{ gap: 24 }}>
          {items.map((t, i) => (
            <div key={i} className="reveal glass" style={{
              borderRadius: 18,
              padding: "32px 28px",
              transitionDelay: `${i * 0.08}s`,
              position: "relative",
            }}>
              <div style={{ display: "flex", gap: 3, marginBottom: 18, color: "var(--gold)", fontSize: "0.9rem" }}>
                {Array.from({ length: t.stars }).map((_, j) => (
                  <span key={j}>★</span>
                ))}
              </div>

              <blockquote style={{
                fontFamily: "var(--font-serif)",
                fontSize: "1.05rem",
                color: "var(--warm-white)",
                lineHeight: 1.55,
                fontWeight: 400,
                marginBottom: 20,
                fontStyle: "italic",
                letterSpacing: "-0.01em",
              }}>
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div style={{
                paddingTop: 16,
                borderTop: "1px solid rgba(255,255,255,0.08)",
              }}>
                <div style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.82rem",
                  color: "var(--warm-white)",
                  fontWeight: 600,
                }}>{t.name}</div>
                <div style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.65rem",
                  color: "var(--gold)",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  marginTop: 4,
                  fontWeight: 500,
                }}>{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

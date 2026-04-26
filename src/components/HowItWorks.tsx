const steps = [
  {
    num: "01",
    icon: "🎯",
    title: "Learn the SEPA System",
    desc: "Start with our structured courses. Understand Stage Analysis, VCP patterns, and how to read fundamentals — all with Indian stock examples.",
  },
  {
    num: "02",
    icon: "🔍",
    title: "Scan with Our Screener",
    desc: "Run our NSE/BSE screener every week. It filters thousands of stocks down to only those passing all Minervini Trend Template criteria.",
  },
  {
    num: "03",
    icon: "📋",
    title: "Get the Weekly Watchlist",
    desc: "Receive 5–8 curated setups every Sunday with entry, stop-loss, and target levels. Know exactly what to watch and when to act.",
  },
  {
    num: "04",
    icon: "⚡",
    title: "Execute with Precision",
    desc: "Enter only at the pivot. Use proper position sizing. Let the trade work. Our community is there every step of the way.",
  },
];

export default function HowItWorks() {
  return (
    <section style={{ padding: "100px 5%", background: "var(--navy)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{
            display: "inline-block", background: "rgba(240,165,0,0.1)",
            border: "1px solid rgba(240,165,0,0.25)", color: "var(--gold)",
            fontSize: "0.72rem", fontWeight: 700, padding: "5px 14px",
            borderRadius: 20, letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 16,
          }}>How It Works</div>
          <h2 style={{ fontSize: "clamp(1.8rem,3.5vw,2.6rem)", marginBottom: 14, letterSpacing: "-0.5px" }}>
            From Zero to Systematic Trader
          </h2>
          <p style={{ fontSize: "1rem", color: "var(--grey-1)", maxWidth: 500, margin: "0 auto", lineHeight: 1.7 }}>
            A simple 4-step process that turns any Indian trader into a disciplined, rule-based investor.
          </p>
        </div>

        {/* Steps */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 0, position: "relative" }}
          className="grid-cols-1 md:grid-cols-2 lg:grid-cols-4">

          {/* Connector line — desktop only */}
          <div className="hidden lg:block" style={{
            position: "absolute", top: 36, left: "calc(12.5% + 20px)", right: "calc(12.5% + 20px)",
            height: 1,
            background: "linear-gradient(90deg, var(--gold), var(--border-2), var(--gold), var(--border-2), var(--gold))",
            opacity: 0.35,
          }} />

          {steps.map((step, i) => (
            <div key={i} style={{ padding: "0 24px", textAlign: "center", position: "relative" }}>
              {/* Circle */}
              <div style={{
                width: 72, height: 72, borderRadius: "50%",
                background: "var(--card)", border: "1.5px solid var(--gold)",
                display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto 24px",
                fontFamily: "var(--font-space)", fontSize: "1.4rem", fontWeight: 800, color: "var(--gold)",
                position: "relative", zIndex: 1,
                boxShadow: "0 0 0 8px rgba(240,165,0,0.08)",
              }}>
                <span style={{ fontSize: "1.5rem" }}>{step.icon}</span>
              </div>

              {/* Step number */}
              <div style={{ fontSize: "0.65rem", color: "var(--gold)", fontWeight: 700, letterSpacing: "2px", marginBottom: 8 }}>
                STEP {step.num}
              </div>

              <h3 style={{ fontSize: "1.05rem", marginBottom: 10, color: "#fff" }}>{step.title}</h3>
              <p style={{ fontSize: "0.85rem", color: "var(--grey-1)", lineHeight: 1.65 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

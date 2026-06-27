"use client";

const steps = [
  {
    n: "01",
    title: "Study the Scan",
    desc: "Using price data at least 3 months old, we walk through how a scan of 200+ NSE & BSE stocks works — applying the Trend Qualifier Checklist and learning to spot tightening Compression Breakout setups.",
  },
  {
    n: "02",
    title: "We Curate",
    desc: "Work through historical case studies a working trader has reviewed. Past setups that passed both system AND human discretion become teaching examples of the method in hindsight.",
  },
  {
    n: "03",
    title: "You Learn the Why",
    desc: "Study each case study to understand setup type and relative strength — and learn how to define your OWN entry, stop and risk. You learn the why, not just the what.",
  },
];

export default function HowItWorks() {
  return (
    <section style={{
      padding: "140px 5%",
      background: "var(--obsidian-2)",
      borderTop: "1px solid var(--border)",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute",
        top: "30%",
        right: "10%",
        width: 500,
        height: 500,
        background: "radial-gradient(circle, rgba(231,200,115,0.05) 0%, transparent 70%)",
        pointerEvents: "none",
        filter: "blur(40px)",
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div className="reveal" style={{ textAlign: "center", marginBottom: 80 }}>
          <div className="lux-eyebrow" style={{ marginBottom: 28, justifyContent: "center" }}>How It Works</div>
          <h2 className="lux-headline" style={{ maxWidth: 800, margin: "0 auto" }}>
            From thousands of stocks to <em>five names a week.</em>
          </h2>
        </div>

        <div className="sp-grid-3" style={{ gap: 28 }}>
          {steps.map((s, i) => (
            <div key={i} className="reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="glass" style={{
                borderRadius: 18,
                padding: "40px 32px 36px",
                position: "relative",
                overflow: "hidden",
                height: "100%",
                minHeight: 280,
              }}>
                <div style={{
                  position: "absolute",
                  top: 10,
                  right: 18,
                  fontFamily: "var(--font-serif)",
                  fontSize: "6rem",
                  color: "rgba(231,200,115,0.06)",
                  lineHeight: 1,
                  fontWeight: 300,
                  letterSpacing: "-0.05em",
                }}>{s.n}</div>

                <div style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.7rem",
                  color: "var(--gold)",
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  fontWeight: 500,
                  marginBottom: 24,
                }}>Step {s.n}</div>

                <h3 style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "2.2rem",
                  fontWeight: 400,
                  color: "var(--warm-white)",
                  letterSpacing: "-0.01em",
                  marginBottom: 18,
                  lineHeight: 1.05,
                }}>{s.title}</h3>

                <p style={{
                  fontSize: "0.95rem",
                  color: "var(--grey)",
                  lineHeight: 1.7,
                }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

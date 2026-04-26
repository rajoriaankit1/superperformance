"use client";
const pillars = [
  {
    icon: "📚",
    title: "SEPA Education",
    desc: "Learn the complete Specific Entry Point Analysis system adapted for Indian stocks — from Stage Analysis to VCP pattern recognition.",
    features: ["Stage 1–4 analysis with NSE examples", "VCP pattern identification", "Risk management & position sizing", "Real Indian multibagger case studies"],
  },
  {
    icon: "🔍",
    title: "Live NSE/BSE Screener",
    desc: "Our proprietary screener filters thousands of Indian stocks down to only those meeting strict Minervini Trend Template criteria.",
    features: ["Stage 2 momentum filter", "VCP contraction detector", "Relative Strength (RS) rating", "EPS & revenue growth filter"],
  },
  {
    icon: "📋",
    title: "Weekly Watchlist",
    desc: "Every weekend, get a curated list of 5–8 Indian stocks in perfect Stage 2 VCP setups — with entry, stop-loss, and target levels.",
    features: ["Entry zone & pivot point", "Stop-loss placement", "Risk/reward analysis", "Why this stock qualifies (full SEPA score)"],
  },
  {
    icon: "🧠",
    title: "Trading Psychology",
    desc: "90% of traders fail because of psychology, not strategy. We cover the mental game that separates consistent winners from losers.",
    features: ["Mindset of a champion trader", "Handling losses without panic", "Building discipline & consistency", "Journal framework for improvement"],
  },
  {
    icon: "👥",
    title: "Private Community",
    desc: "Join India's most serious trading community. Share setups, get feedback, and grow alongside traders who use the same system.",
    features: ["Private Telegram group", "Weekly live chart sessions", "Member setup reviews", "Monthly performance tracking"],
  },
  {
    icon: "🎓",
    title: "Structured Courses",
    desc: "From complete beginner to advanced breakout trader — our courses walk you through every step of the SEPA system with Indian examples.",
    features: ["Beginner to advanced levels", "Video lessons + workbooks", "Quizzes & self-assessments", "Certificate of completion"],
  },
];

export default function Pillars() {
  return (
    <section id="learn" style={{ padding: "100px 5%", background: "var(--navy)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 56 }}>
          <div style={{
            display: "inline-block", background: "rgba(240,165,0,0.1)",
            border: "1px solid rgba(240,165,0,0.25)", color: "var(--gold)",
            fontSize: "0.72rem", fontWeight: 700, padding: "5px 14px",
            borderRadius: 20, letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 16,
          }}>Everything You Need</div>
          <h2 style={{ fontSize: "clamp(1.8rem,3.5vw,2.6rem)", marginBottom: 14, letterSpacing: "-0.5px" }}>
            One Platform. Complete System.
          </h2>
          <p style={{ fontSize: "1rem", color: "var(--grey-1)", maxWidth: 540, lineHeight: 1.7 }}>
            We have built everything a serious Indian trader needs — education, tools, curated picks, and community — all in one place.
          </p>
        </div>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: 22,
        }} className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p, i) => (
            <div key={i} style={{
              background: "var(--card)", border: "1px solid var(--border)",
              borderRadius: 16, padding: 32, position: "relative",
              overflow: "hidden", transition: "all 0.3s ease", cursor: "default",
            }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border-2)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 20px 40px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
              }}
            >
              {/* Icon */}
              <div style={{
                width: 50, height: 50, borderRadius: 12, fontSize: "1.4rem",
                background: "rgba(240,165,0,0.1)", border: "1px solid rgba(240,165,0,0.18)",
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: 18,
              }}>{p.icon}</div>

              <h3 style={{ fontSize: "1.1rem", marginBottom: 10, color: "#fff" }}>{p.title}</h3>
              <p style={{ fontSize: "0.86rem", color: "var(--grey-1)", lineHeight: 1.65, marginBottom: 18 }}>{p.desc}</p>

              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {p.features.map(f => (
                  <div key={f} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: "0.82rem", color: "var(--grey-1)" }}>
                    <span style={{ color: "var(--green)", fontWeight: 700, flexShrink: 0, marginTop: 1 }}>✓</span>
                    {f}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

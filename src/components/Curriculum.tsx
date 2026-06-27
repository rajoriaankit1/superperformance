"use client";

const modules = [
  {
    num: "01",
    title: "Markets & Mindset",
    duration: "4 lessons · 45 min",
    desc: "Why 90% of traders fail. The psychology edge. How markets really work. Building a trader&apos;s identity.",
    topics: ["Market structure basics", "Trader psychology", "Building discipline", "Setting up a trading journal"],
    free: true,
  },
  {
    num: "02",
    title: "Stage Analysis",
    duration: "6 lessons · 1.2 hrs",
    desc: "The four stages every stock goes through. How to identify Stage 2 on NSE/BSE. Real Indian stock examples.",
    topics: ["Stage 1–4 identification", "Moving average alignment", "Volume confirmation", "NSE/BSE case studies"],
    free: true,
  },
  {
    num: "03",
    title: "The Trend Qualifier Checklist",
    duration: "5 lessons · 55 min",
    desc: "A 9-point stock-qualification checklist. Every criterion explained with Indian stock examples.",
    topics: ["50/150/200 MA criteria", "52-week range filter", "RS Rating calculation", "EPS & revenue filters"],
    free: false,
  },
  {
    num: "04",
    title: "Compression Breakout & Chart Patterns",
    duration: "8 lessons · 1.8 hrs",
    desc: "The Compression Breakout (volatility contraction) in depth. Cup &amp; Handle. Pivot points. Precise entry identification.",
    topics: ["Compression contraction phases", "Volume analysis", "Pivot point mechanics", "Cup, Handle & Flat Base"],
    free: false,
  },
  {
    num: "05",
    title: "Risk Management",
    duration: "5 lessons · 1 hr",
    desc: "Position sizing formulas. Stop-loss placement. Portfolio heat management. Never blow up your account.",
    topics: ["1–2% risk rule", "Stop-loss calculation", "Position sizing math", "Portfolio heat limits"],
    free: false,
  },
  {
    num: "06",
    title: "Market Timing",
    duration: "4 lessons · 50 min",
    desc: "Follow-Through Days. Market trend assessment. When to be fully invested vs. 100% cash. Distribution signals.",
    topics: ["Follow-Through Days", "Market trend analysis", "Distribution day counting", "Cash position management"],
    free: false,
  },
  {
    num: "07",
    title: "Live Trading System",
    duration: "6 lessons · 2 hrs",
    desc: "Building a complete weekly trading routine. Using our screener. Reading historical case studies. Managing open positions.",
    topics: ["Weekend analysis routine", "Screener walkthrough", "Entry & exit execution", "Tracking open positions"],
    free: false,
  },
];

export default function Curriculum() {
  return (
    <section id="curriculum" style={{
      padding: "100px 5%",
      background: "var(--dark-2)",
      borderTop: "1px solid var(--border)",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Atmosphere */}
      <div style={{
        position: "absolute",
        top: "30%",
        right: "10%",
        width: 400,
        height: 400,
        background: "radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 900, margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="section-label">The Curriculum</div>
          <h2 style={{ fontSize: "clamp(2rem,4vw,3.2rem)", marginBottom: 16 }}>
            7 Modules to Master
            <span className="shimmer-text" style={{ display: "block" }}>
              Breakout Trading
            </span>
          </h2>
          <p style={{
            fontSize: "1rem",
            color: "var(--grey)",
            maxWidth: 500,
            margin: "0 auto",
            lineHeight: 1.75,
          }}>
            From complete beginner to systematic breakout trader.
            Modules 1–2 are free. Premium unlocks everything.
          </p>
        </div>

        {/* Module list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {modules.map((m, i) => (
            <ModuleRow key={i} m={m} i={i} total={modules.length} />
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: "center", marginTop: 48 }}>
          <a href="#pricing" className="btn-gold" style={{
            padding: "14px 40px",
            boxShadow: "0 10px 30px rgba(201,168,76,0.25), inset 0 1px 0 rgba(255,255,255,0.2)",
          }}>
            Unlock All 7 Modules →
          </a>
          <p style={{ marginTop: 14, fontSize: "0.8rem", color: "var(--grey)" }}>
            Modules 1 &amp; 2 are always free · Premium from ₹1,499/month
          </p>
        </div>
      </div>
    </section>
  );
}

function ModuleRow({ m, i, total }: { m: typeof modules[0]; i: number; total: number }) {
  return (
    <div className="reveal" style={{
      background: "var(--card)",
      border: "1px solid var(--border)",
      borderTop: i === 0 ? "1px solid var(--border)" : "none",
      borderRadius: i === 0 ? "12px 12px 0 0" : i === total - 1 ? "0 0 12px 12px" : 0,
      padding: "22px 24px",
      display: "flex",
      alignItems: "flex-start",
      gap: 20,
      transition: "all 0.25s cubic-bezier(0.25,1,0.5,1)",
      position: "relative",
      transitionDelay: `${i * 0.04}s`,
    }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.background = "linear-gradient(90deg, rgba(201,168,76,0.06), var(--card-2))";
        el.style.transform = "translateX(4px)";
        el.style.borderColor = "rgba(201,168,76,0.3)";
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.background = "var(--card)";
        el.style.transform = "translateX(0)";
        el.style.borderColor = "var(--border)";
      }}
    >
      {/* Number with glow if free */}
      <div style={{
        fontFamily: "var(--font-bebas)",
        fontSize: "2.2rem",
        color: m.free ? "var(--gold)" : "var(--grey-2)",
        lineHeight: 1,
        minWidth: 50,
        letterSpacing: 1,
        flexShrink: 0,
        paddingTop: 2,
        filter: m.free ? "drop-shadow(0 0 12px rgba(201,168,76,0.4))" : "none",
      }}>{m.num}</div>

      {/* Content */}
      <div style={{ flex: 1 }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 6,
          flexWrap: "wrap",
        }}>
          <h3 style={{
            fontFamily: "var(--font-bebas)",
            fontSize: "1.3rem",
            letterSpacing: 1,
            color: "#fff",
            lineHeight: 1,
          }}>{m.title}</h3>
          {m.free ? (
            <span style={{
              fontSize: "0.6rem",
              fontWeight: 700,
              padding: "3px 8px",
              borderRadius: 4,
              background: "rgba(61,186,126,0.12)",
              border: "1px solid rgba(61,186,126,0.3)",
              color: "var(--green)",
              fontFamily: "var(--font-bc)",
              letterSpacing: "1.5px",
              textTransform: "uppercase",
            }}>Free</span>
          ) : (
            <span style={{
              fontSize: "0.6rem",
              fontWeight: 700,
              padding: "3px 8px",
              borderRadius: 4,
              background: "linear-gradient(135deg, rgba(201,168,76,0.15), rgba(232,197,106,0.1))",
              border: "1px solid rgba(201,168,76,0.3)",
              color: "var(--gold)",
              fontFamily: "var(--font-bc)",
              letterSpacing: "1.5px",
              textTransform: "uppercase",
            }}>Premium</span>
          )}
          <span style={{
            fontSize: "0.75rem",
            color: "var(--grey-2)",
            fontFamily: "var(--font-bc)",
          }}>{m.duration}</span>
        </div>
        <p style={{
          fontSize: "0.85rem",
          color: "var(--grey)",
          lineHeight: 1.6,
          marginBottom: 10,
        }}
          dangerouslySetInnerHTML={{ __html: m.desc }} />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {m.topics.map(t => (
            <span key={t} style={{
              fontSize: "0.72rem",
              color: "var(--grey-2)",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid var(--border)",
              borderRadius: 4,
              padding: "3px 8px",
              fontFamily: "var(--font-bc)",
            }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

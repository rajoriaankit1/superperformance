"use client";

export default function Hero() {
  const s = {
    section: {
      minHeight: "calc(100vh - 110px)", display: "flex", alignItems: "center",
      padding: "80px 5%", position: "relative" as const, overflow: "hidden",
    },
    bg: {
      position: "absolute" as const, inset: 0, pointerEvents: "none" as const,
      background: "radial-gradient(ellipse 70% 60% at 60% 40%, rgba(240,165,0,0.06) 0%, transparent 70%), radial-gradient(ellipse 50% 50% at 80% 80%, rgba(0,212,138,0.04) 0%, transparent 60%)",
    },
    grid: {
      position: "absolute" as const, inset: 0, pointerEvents: "none" as const,
      backgroundImage: "linear-gradient(rgba(30,46,71,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(30,46,71,0.25) 1px, transparent 1px)",
      backgroundSize: "60px 60px",
      maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)",
    },
  };

  return (
    <section style={s.section}>
      <div style={s.bg} />
      <div style={s.grid} />

      {/* Left Content */}
      <div className="sp-hero-content" style={{ maxWidth: 620, position: "relative", zIndex: 2 }}>

        {/* Tag */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(240,165,0,0.1)", border: "1px solid rgba(240,165,0,0.3)",
          color: "var(--gold)", fontSize: "0.72rem", fontWeight: 700,
          padding: "6px 14px", borderRadius: 20, letterSpacing: "1px",
          textTransform: "uppercase", marginBottom: 28,
        }}>
          <span className="animate-pulse-dot" style={{ width: 6, height: 6, background: "var(--gold)", borderRadius: "50%", display: "inline-block" }} />
          India&apos;s First SEPA-Based Trading Platform
        </div>

        {/* Headline */}
        <h1 style={{ fontSize: "clamp(2.4rem,5vw,3.8rem)", marginBottom: 24, letterSpacing: "-1px", color: "#fff" }}>
          Stop Gambling.<br />
          <span style={{
            background: "linear-gradient(135deg, var(--gold) 0%, var(--gold-2) 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>Trade Like a Champion.</span>
        </h1>

        {/* Sub */}
        <p style={{ fontSize: "1.08rem", color: "var(--grey-1)", lineHeight: 1.75, marginBottom: 36, maxWidth: 540 }}>
          India has 14 crore investors. Less than 1% trade with a proven system.
          We teach the <strong style={{ color: "#fff" }}>SEPA methodology</strong> — used by US Investing
          Champion Mark Minervini — adapted for <strong style={{ color: "#fff" }}>NSE &amp; BSE stocks</strong>.
        </p>

        {/* Buttons */}
        <div className="sp-hero-btns" style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 44 }}>
          <a href="#pricing" style={{
            background: "var(--gold)", color: "#000", fontFamily: "var(--font-space)",
            fontWeight: 700, fontSize: "0.95rem", padding: "14px 28px",
            borderRadius: 8, textDecoration: "none", display: "inline-flex",
            alignItems: "center", gap: 8, transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "var(--gold-2)"; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(240,165,0,0.25)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "var(--gold)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
          >
            Start Free Trial →
          </a>
          <a href="#watchlist" style={{
            background: "transparent", color: "#fff", fontFamily: "var(--font-space)",
            fontWeight: 600, fontSize: "0.95rem", padding: "13px 28px",
            borderRadius: 8, textDecoration: "none", border: "1.5px solid var(--border-2)",
            display: "inline-flex", alignItems: "center", gap: 8, transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.color = "var(--gold)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border-2)"; e.currentTarget.style.color = "#fff"; }}
          >
            See This Week&apos;s Picks
          </a>
        </div>

        {/* Social proof */}
        <div className="sp-hero-badges" style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
          {[
            "Weekly VCP Watchlist",
            "Stage 2 NSE Screener",
            "Private Trader Community",
          ].map(item => (
            <div key={item} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{
                width: 18, height: 18, borderRadius: "50%",
                background: "rgba(0,212,138,0.12)", border: "1px solid var(--green)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "0.6rem", color: "var(--green)", flexShrink: 0,
              }}>✓</div>
              <span style={{ fontSize: "0.83rem", color: "var(--grey-1)" }}>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right — Chart Panel */}
      <div className="animate-float" style={{
        position: "absolute", right: "5%", top: "50%", transform: "translateY(-50%)",
        width: "42%", maxWidth: 520, zIndex: 2,
      }}
        // Hide on mobile via inline — Tailwind class added to wrapper
      >
        <div className="hidden lg:block">
          <ChartPanel />
        </div>
      </div>
    </section>
  );
}

function ChartPanel() {
  const cardStyle = {
    background: "var(--card)", border: "1px solid var(--border)",
    borderRadius: 16, padding: 22,
    boxShadow: "0 40px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.03)",
    position: "relative" as const, overflow: "hidden",
  };

  return (
    <div style={cardStyle}>
      {/* Top gold line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 1,
        background: "linear-gradient(90deg, transparent, var(--gold), transparent)", opacity: 0.5,
      }} />

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div>
          <div style={{ fontFamily: "var(--font-space)", fontWeight: 800, fontSize: "1rem" }}>DIXON TECH</div>
          <div style={{ fontSize: "0.72rem", color: "var(--grey-2)", marginTop: 2 }}>NSE · Stage 2 · VCP Setup</div>
        </div>
        <div style={{
          background: "rgba(0,212,138,0.1)", border: "1px solid rgba(0,212,138,0.3)",
          color: "var(--green)", fontSize: "0.68rem", fontWeight: 700,
          padding: "5px 10px", borderRadius: 6, letterSpacing: "0.5px",
        }}>STAGE 2 ↑</div>
      </div>

      {/* Price */}
      <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 18 }}>
        <span style={{ fontFamily: "var(--font-space)", fontSize: "2rem", fontWeight: 800 }}>₹17,240</span>
        <span style={{ color: "var(--green)", fontWeight: 700, fontSize: "0.9rem" }}>▲ +3.45%</span>
      </div>

      {/* SVG Chart */}
      <div style={{ width: "100%", height: 130, marginBottom: 16, position: "relative" }}>
        <svg viewBox="0 0 400 130" style={{ width: "100%", height: "100%" }} preserveAspectRatio="none">
          <defs>
            <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F0A500" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#F0A500" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Area */}
          <path d="M0,100 L40,95 L80,85 L110,88 L130,82 L150,78 L165,80 L175,74 L185,70 L195,65 L205,58 L220,52 L240,45 L270,35 L310,20 L350,10 L400,5 L400,130 L0,130 Z"
            fill="url(#goldGrad)" />
          {/* Line */}
          <path d="M0,100 L40,95 L80,85 L110,88 L130,82 L150,78 L165,80 L175,74 L185,70 L195,65 L205,58 L220,52 L240,45 L270,35 L310,20 L350,10 L400,5"
            stroke="#F0A500" strokeWidth="2.5" fill="none"
            strokeLinecap="round" strokeLinejoin="round"
            style={{ filter: "drop-shadow(0 0 6px rgba(240,165,0,0.6))" }} />
          {/* VCP contraction lines */}
          <line x1="130" y1="60" x2="130" y2="130" stroke="rgba(240,165,0,0.2)" strokeWidth="1" strokeDasharray="4,3" />
          <line x1="175" y1="45" x2="175" y2="130" stroke="rgba(240,165,0,0.2)" strokeWidth="1" strokeDasharray="4,3" />
          <line x1="205" y1="30" x2="205" y2="130" stroke="rgba(240,165,0,0.2)" strokeWidth="1" strokeDasharray="4,3" />
          {/* Breakout point */}
          <circle cx="240" cy="45" r="5" fill="var(--gold)" style={{ filter: "drop-shadow(0 0 6px rgba(240,165,0,0.8))" }} />
          {/* Pivot label */}
          <text x="248" y="42" fill="#F0A500" fontSize="10" fontWeight="bold">PIVOT</text>
        </svg>
      </div>

      {/* VCP Label */}
      <div style={{
        display: "inline-block", background: "rgba(240,165,0,0.1)",
        border: "1px solid rgba(240,165,0,0.35)", color: "var(--gold)",
        fontSize: "0.65rem", fontWeight: 800, padding: "4px 10px",
        borderRadius: 5, letterSpacing: "1px", marginBottom: 16,
      }}>VCP — 3 CONTRACTIONS DETECTED</div>

      {/* Metrics */}
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12,
        paddingTop: 14, borderTop: "1px solid var(--border)",
      }}>
        {[
          { label: "RS Rating", value: "94", color: "var(--green)" },
          { label: "EPS Growth", value: "+68%", color: "var(--green)" },
          { label: "Base Weeks", value: "9 wks", color: "#fff" },
        ].map(m => (
          <div key={m.label} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: "0.62rem", color: "var(--grey-2)", textTransform: "uppercase", letterSpacing: "1px" }}>{m.label}</span>
            <span style={{ fontFamily: "var(--font-space)", fontSize: "0.95rem", fontWeight: 700, color: m.color }}>{m.value}</span>
          </div>
        ))}
      </div>

      {/* Floating cards */}
      <div className="animate-float" style={{
        position: "absolute", top: -18, left: -28,
        background: "var(--card-2)", border: "1px solid var(--border-2)",
        borderRadius: 10, padding: "10px 14px", fontSize: "0.75rem",
        display: "flex", alignItems: "center", gap: 10,
        boxShadow: "0 20px 40px rgba(0,0,0,0.45)",
      }}>
        <div style={{ width: 30, height: 30, borderRadius: 8, background: "rgba(0,212,138,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem" }}>📈</div>
        <div>
          <div style={{ fontWeight: 700, color: "#fff" }}>Stage 2 Breakout</div>
          <div style={{ color: "var(--green)", fontSize: "0.7rem" }}>High Volume Confirmed</div>
        </div>
      </div>

      <div className="animate-float-2" style={{
        position: "absolute", bottom: -14, right: -18,
        background: "var(--card-2)", border: "1px solid var(--border-2)",
        borderRadius: 10, padding: "10px 14px", fontSize: "0.75rem",
        display: "flex", alignItems: "center", gap: 10,
        boxShadow: "0 20px 40px rgba(0,0,0,0.45)",
      }}>
        <div style={{ width: 30, height: 30, borderRadius: 8, background: "var(--gold-glow)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem" }}>🎯</div>
        <div>
          <div style={{ fontWeight: 700, color: "#fff" }}>Risk/Reward</div>
          <div style={{ color: "var(--gold)", fontSize: "0.7rem" }}>1 : 3.2 Setup</div>
        </div>
      </div>
    </div>
  );
}

"use client";

const rows = [
  { sym: "DIXON", setup: "Compression Breakout · Stage 2", rs: 94, trend: "Stage 2 ↑", spark: [40, 38, 42, 44, 41, 45, 48, 46, 52, 58, 62, 68, 72] },
  { sym: "CDSL", setup: "Cup & Handle", rs: 89, trend: "Stage 2 ↑", spark: [35, 38, 33, 36, 40, 38, 42, 46, 50, 54, 58, 62, 66] },
  { sym: "BSE", setup: "Compression · Tight", rs: 92, trend: "Stage 2 ↑", spark: [42, 40, 44, 41, 43, 45, 48, 52, 55, 60, 64, 68, 74] },
  { sym: "MCX", setup: "Stage 2 Breakout", rs: 85, trend: "Stage 2 ↑", spark: [38, 36, 40, 42, 41, 44, 47, 50, 53, 56, 60, 64, 70] },
  { sym: "POLYCAB", setup: "Pivot Setup", rs: 81, trend: "Stage 2 ↑", spark: [44, 46, 43, 47, 45, 49, 52, 55, 58, 60, 63, 66, 68] },
];

export default function Screener() {
  return (
    <section id="screener" style={{
      padding: "140px 5%",
      background: "var(--obsidian-2)",
      borderTop: "1px solid var(--border)",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute",
        top: "20%",
        left: "50%",
        transform: "translateX(-50%)",
        width: 900,
        height: 500,
        background: "radial-gradient(ellipse, rgba(31,207,143,0.05) 0%, transparent 70%)",
        pointerEvents: "none",
        filter: "blur(40px)",
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div className="reveal" style={{ marginBottom: 56, maxWidth: 800 }}>
          <div className="lux-eyebrow" style={{ marginBottom: 28 }}>Case Studies</div>
          <h2 className="lux-headline" style={{ marginBottom: 24 }}>
            The method, <em>on past winners.</em>
          </h2>
          <p className="lux-sub" style={{ maxWidth: 640 }}>
            These are historical teaching examples — we apply the Trend Qualifier Checklist to NSE/BSE
            names using price data at least 3 months old, so you can study how the rules read in hindsight.
            Past educational case studies only — not current calls or recommendations.
          </p>
        </div>

        {/* Dashboard Panel */}
        <div className="glass depth-card reveal" style={{
          borderRadius: 18,
          overflow: "hidden",
        }}>
          {/* Header */}
          <div style={{
            padding: "18px 24px",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
            background: "linear-gradient(180deg, rgba(7,8,9,0.4) 0%, transparent 100%)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "4px 10px",
                background: "rgba(31,207,143,0.12)",
                border: "1px solid rgba(31,207,143,0.3)",
                borderRadius: 999,
                fontSize: "0.65rem",
                fontFamily: "var(--font-mono)",
                color: "var(--emerald)",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                fontWeight: 600,
              }}>
                <span style={{
                  width: 5, height: 5, background: "var(--emerald)",
                  borderRadius: "50%", animation: "pulseGold 1.4s ease infinite",
                }} />
                Historical · Education only
              </span>
              <div style={{
                fontFamily: "var(--font-serif)",
                fontSize: "1.2rem",
                color: "var(--warm-white)",
                fontWeight: 400,
              }}>Historical Case Studies</div>
            </div>
            <div style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.7rem",
              color: "var(--grey)",
              letterSpacing: "0.1em",
            }}>Price data ≥ 3 months old</div>
          </div>

          {/* Table head */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "120px 1.6fr 80px 110px 1fr",
            gap: 16,
            padding: "12px 24px",
            borderBottom: "1px solid var(--border)",
            background: "rgba(7,8,9,0.4)",
            fontFamily: "var(--font-mono)",
            fontSize: "0.65rem",
            color: "var(--grey-2)",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            fontWeight: 500,
          }}>
            <div>Symbol</div>
            <div>Setup</div>
            <div>RS</div>
            <div>Trend</div>
            <div style={{ textAlign: "right" }}>3-Month</div>
          </div>

          {/* Rows */}
          {rows.map((r, i) => (
            <div key={i} style={{
              display: "grid",
              gridTemplateColumns: "120px 1.6fr 80px 110px 1fr",
              gap: 16,
              padding: "16px 24px",
              borderBottom: i < rows.length - 1 ? "1px solid var(--border)" : "none",
              alignItems: "center",
              transition: "background 0.2s",
            }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.background = "rgba(231,200,115,0.04)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.background = "transparent"; }}
            >
              <div style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.95rem",
                fontWeight: 600,
                color: "var(--warm-white)",
                letterSpacing: "0.02em",
              }}>{r.sym}</div>

              <div>
                <span style={{
                  display: "inline-block",
                  padding: "4px 10px",
                  background: "rgba(231,200,115,0.08)",
                  border: "1px solid rgba(231,200,115,0.25)",
                  borderRadius: 999,
                  fontSize: "0.72rem",
                  color: "var(--gold)",
                  fontFamily: "var(--font-mono)",
                  letterSpacing: "0.05em",
                  fontWeight: 500,
                }}>{r.setup}</span>
              </div>

              <div style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.95rem",
                color: "var(--emerald)",
                fontWeight: 600,
              }}>{r.rs}</div>

              <div style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.8rem",
                color: "var(--emerald)",
                letterSpacing: "0.05em",
              }}>{r.trend}</div>

              <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center" }}>
                <Sparkline data={r.spark} />
              </div>
            </div>
          ))}

          {/* Footer disclaimer */}
          <div style={{
            padding: "14px 24px",
            background: "rgba(7,8,9,0.5)",
            borderTop: "1px solid var(--border)",
            fontSize: "0.72rem",
            color: "var(--grey-2)",
            fontFamily: "var(--font-mono)",
            letterSpacing: "0.05em",
            textAlign: "center",
          }}>
            Historical teaching examples (price data ≥ 3 months old) · Past educational case studies, not current calls · Not recommendations · Not SEBI-registered investment advice. Education &amp; research only.
          </div>
        </div>
      </div>
    </section>
  );
}

function Sparkline({ data }: { data: number[] }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 120;
  const h = 32;
  const path = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / range) * h;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  const area = `${path} L${w},${h} L0,${h} Z`;

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="spark-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1fcf8f" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#1fcf8f" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#spark-grad)" />
      <path d={path} stroke="#1fcf8f" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={w} cy={h - ((data[data.length - 1] - min) / range) * h} r="3" fill="#1fcf8f" style={{ filter: "drop-shadow(0 0 5px rgba(31,207,143,0.8))" }} />
    </svg>
  );
}

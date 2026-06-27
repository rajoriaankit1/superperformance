"use client";
import { useState, useMemo } from "react";

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
const inrDec = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 });

export default function RiskCalculator() {
  const [capital, setCapital] = useState(500000);
  const [riskPct, setRiskPct] = useState(1);
  const [entry, setEntry] = useState(2700);
  const [stop, setStop] = useState(2570);

  const results = useMemo(() => {
    const riskPerShare = Math.max(0, entry - stop);
    const amountAtRisk = (capital * riskPct) / 100;
    const shares = riskPerShare > 0 ? Math.floor(amountAtRisk / riskPerShare) : 0;
    const positionValue = shares * entry;
    const capitalDeployedPct = capital > 0 ? (positionValue / capital) * 100 : 0;
    return { riskPerShare, amountAtRisk, shares, positionValue, capitalDeployedPct };
  }, [capital, riskPct, entry, stop]);

  return (
    <section id="risk-calc" style={{
      padding: "140px 5%",
      background: "var(--obsidian)",
      borderTop: "1px solid var(--border)",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Atmospheric glow */}
      <div style={{
        position: "absolute",
        top: "20%",
        left: "10%",
        width: 700,
        height: 700,
        background: "radial-gradient(circle, rgba(231,200,115,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
        filter: "blur(40px)",
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div className="reveal" style={{ marginBottom: 56, maxWidth: 800 }}>
          <div className="lux-eyebrow" style={{ marginBottom: 28 }}>Risk Calculator</div>
          <h2 className="lux-headline" style={{ marginBottom: 24 }}>
            Size every position. <em>Survive every drawdown.</em>
          </h2>
          <p className="lux-sub" style={{ maxWidth: 640 }}>
            The single most important calculation in trading. Set your capital,
            your acceptable risk, your entry and stop — get the exact share count.
            No emotion. No guessing.
          </p>
        </div>

        <div className="reveal" style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 28,
        }} >
          <div className="sp-grid-2-fix" />
          {/* LEFT — Inputs */}
          <div className="glass depth-card" style={{
            borderRadius: 18,
            padding: "36px",
          }}>
            <div style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.7rem",
              color: "var(--grey-2)",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              marginBottom: 28,
              fontWeight: 500,
            }}>Inputs</div>

            {/* Capital slider */}
            <SliderInput
              label="Account Capital"
              value={capital}
              setValue={setCapital}
              min={50000}
              max={10000000}
              step={10000}
              format={(v) => `₹${inr.format(v)}`}
            />

            {/* Risk % slider */}
            <SliderInput
              label="Risk Per Trade"
              value={riskPct}
              setValue={setRiskPct}
              min={0.25}
              max={3}
              step={0.05}
              format={(v) => `${v.toFixed(2)}%`}
              accent="emerald"
            />

            {/* Entry & Stop */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 8 }}>
              <NumberInput label="Entry Price" value={entry} setValue={setEntry} prefix="₹" />
              <NumberInput label="Stop Loss" value={stop} setValue={setStop} prefix="₹" />
            </div>
          </div>

          {/* RIGHT — Outputs */}
          <div className="glass-gold depth-card" style={{
            borderRadius: 18,
            padding: "36px",
            position: "relative",
            overflow: "hidden",
          }}>
            {/* Top gradient line */}
            <div style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 1,
              background: "linear-gradient(90deg, transparent, var(--gold), var(--emerald), transparent)",
              opacity: 0.6,
            }} />

            <div style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.7rem",
              color: "var(--gold)",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              marginBottom: 28,
              fontWeight: 500,
            }}>Position Sizing · Live</div>

            {/* Big result — shares to buy */}
            <div style={{ marginBottom: 32 }}>
              <div style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.7rem",
                color: "var(--grey)",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                marginBottom: 10,
              }}>Shares to Buy</div>
              <div style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(3rem, 6vw, 4.5rem)",
                lineHeight: 1,
                color: "var(--warm-white)",
                fontWeight: 400,
                letterSpacing: "-0.02em",
              }}>
                {inr.format(results.shares)}
              </div>
            </div>

            {/* Sub metrics */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 20,
              paddingTop: 24,
              borderTop: "1px solid rgba(255,255,255,0.08)",
            }}>
              <Stat label="Risk Per Share" value={`₹${inrDec.format(results.riskPerShare)}`} />
              <Stat label="Amount at Risk" value={`₹${inr.format(results.amountAtRisk)}`} />
              <Stat label="Position Value" value={`₹${inr.format(results.positionValue)}`} accent="emerald" />
              <Stat label="Capital Deployed" value={`${results.capitalDeployedPct.toFixed(1)}%`} accent="gold" />
            </div>

            <div style={{
              marginTop: 28,
              padding: "12px 14px",
              background: "rgba(7,8,9,0.4)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              fontSize: "0.72rem",
              color: "var(--grey-2)",
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.05em",
              lineHeight: 1.5,
            }}>
              ⚠ For education only. Not investment advice.
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #risk-calc > div > div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

function SliderInput({ label, value, setValue, min, max, step, format, accent = "gold" }: {
  label: string; value: number; setValue: (v: number) => void;
  min: number; max: number; step: number; format: (v: number) => string;
  accent?: "gold" | "emerald";
}) {
  const accentColor = accent === "gold" ? "var(--gold)" : "var(--emerald)";
  return (
    <div style={{ marginBottom: 28 }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "baseline",
        marginBottom: 12,
      }}>
        <span style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.7rem",
          color: "var(--grey)",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          fontWeight: 500,
        }}>{label}</span>
        <span style={{
          fontFamily: "var(--font-mono)",
          fontSize: "1rem",
          color: accentColor,
          fontWeight: 600,
        }}>{format(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => setValue(parseFloat(e.target.value))}
        style={{
          width: "100%",
          height: 4,
          appearance: "none",
          WebkitAppearance: "none",
          background: `linear-gradient(90deg, ${accentColor} 0%, ${accentColor} ${((value - min) / (max - min)) * 100}%, var(--border) ${((value - min) / (max - min)) * 100}%, var(--border) 100%)`,
          borderRadius: 999,
          outline: "none",
          cursor: "pointer",
        }}
        className="lux-range"
      />
      <style>{`
        .lux-range::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 18px; height: 18px;
          border-radius: 50%;
          background: ${accentColor};
          box-shadow: 0 0 12px ${accent === "gold" ? "rgba(231,200,115,0.6)" : "rgba(31,207,143,0.6)"};
          cursor: pointer;
          border: 2px solid var(--obsidian);
        }
        .lux-range::-moz-range-thumb {
          width: 18px; height: 18px;
          border-radius: 50%;
          background: ${accentColor};
          box-shadow: 0 0 12px ${accent === "gold" ? "rgba(231,200,115,0.6)" : "rgba(31,207,143,0.6)"};
          cursor: pointer;
          border: 2px solid var(--obsidian);
        }
      `}</style>
    </div>
  );
}

function NumberInput({ label, value, setValue, prefix }: {
  label: string; value: number; setValue: (v: number) => void; prefix?: string;
}) {
  return (
    <div>
      <div style={{
        fontFamily: "var(--font-mono)",
        fontSize: "0.7rem",
        color: "var(--grey)",
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        marginBottom: 8,
        fontWeight: 500,
      }}>{label}</div>
      <div style={{ position: "relative" }}>
        {prefix && (
          <span style={{
            position: "absolute",
            left: 14,
            top: "50%",
            transform: "translateY(-50%)",
            color: "var(--grey)",
            fontFamily: "var(--font-mono)",
            fontSize: "0.95rem",
            pointerEvents: "none",
          }}>{prefix}</span>
        )}
        <input
          type="number"
          value={value}
          onChange={(e) => setValue(parseFloat(e.target.value) || 0)}
          style={{
            width: "100%",
            padding: prefix ? "12px 14px 12px 32px" : "12px 14px",
            background: "rgba(7,8,9,0.5)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            color: "var(--warm-white)",
            fontFamily: "var(--font-mono)",
            fontSize: "0.95rem",
            outline: "none",
            transition: "border-color 0.2s",
          }}
          onFocus={(e) => { e.currentTarget.style.borderColor = "var(--gold)"; }}
          onBlur={(e) => { e.currentTarget.style.borderColor = "var(--border)"; }}
        />
      </div>
    </div>
  );
}

function Stat({ label, value, accent = "white" }: {
  label: string; value: string; accent?: "white" | "gold" | "emerald";
}) {
  const color =
    accent === "gold" ? "var(--gold)" :
    accent === "emerald" ? "var(--emerald)" :
    "var(--warm-white)";
  return (
    <div>
      <div style={{
        fontFamily: "var(--font-mono)",
        fontSize: "0.65rem",
        color: "var(--grey)",
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        marginBottom: 6,
        fontWeight: 500,
      }}>{label}</div>
      <div style={{
        fontFamily: "var(--font-mono)",
        fontSize: "1.2rem",
        color,
        fontWeight: 600,
        letterSpacing: "0.02em",
      }}>{value}</div>
    </div>
  );
}

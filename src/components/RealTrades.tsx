"use client";
import { useState } from "react";
import Tilt3D from "./Tilt3D";

const trades = [
  {
    stock: "MCX",
    fullName: "Multi Commodity Exchange of India",
    exchange: "NSE",
    image: "/trades/mcx-breakout.png",
    setup: "Stage 2 Breakout",
    entry: "~₹2,700",
    current: "₹3,400",
    gain: "+25%",
    duration: "~2 months",
    note: "Textbook horizontal resistance breakout. Volume confirmed the move.",
  },
  {
    stock: "BSE Ltd",
    fullName: "Bombay Stock Exchange Limited",
    exchange: "NSE",
    image: "/trades/bse-breakout.png",
    setup: "Compression Breakout",
    entry: "~₹3,000",
    current: "₹4,200",
    gain: "+40%",
    duration: "~7 weeks",
    note: "Multi-month base breakout. 50MA reclaimed. RS Rating surge.",
  },
];

export default function RealTrades() {
  return (
    <section id="real-trades" style={{
      padding: "100px 5%",
      background: "var(--dark)",
      borderTop: "1px solid var(--border)",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background atmosphere */}
      <div style={{
        position: "absolute",
        top: "30%",
        left: "50%",
        transform: "translateX(-50%)",
        width: 1000,
        height: 400,
        background: "radial-gradient(ellipse, rgba(201,168,76,0.05) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: "center", marginBottom: 56 }}>
          <div className="section-label">Historical Case Studies · The Method in Hindsight</div>
          <h2 style={{ fontSize: "clamp(2rem,4vw,3.2rem)", marginBottom: 16, lineHeight: 1 }}>
            I Don&apos;t Teach Theory.<br />
            <span className="shimmer-text">I Study Real Charts.</span>
          </h2>
          <p style={{
            fontSize: "1rem",
            color: "var(--grey)",
            maxWidth: 580,
            margin: "0 auto",
            lineHeight: 1.75,
          }}>
            Real Indian stocks, studied in hindsight. These are past educational case
            studies built on price data at least 3 months old — used to show how the
            framework reads a chart. Not live calls, not current recommendations, and
            not a record of returns. The goal is to teach you how to read these setups
            yourself, on any stock, in any market.
          </p>
        </div>

        {/* Trade cards */}
        <div className="sp-grid-2" style={{ gap: 32 }}>
          {trades.map((t, i) => (
            <TradeCard key={i} trade={t} delay={i * 0.1} />
          ))}
        </div>

        {/* Disclaimer + CTA */}
        <div className="reveal" style={{
          marginTop: 48,
          textAlign: "center",
          padding: "20px 24px",
          background: "rgba(201,168,76,0.04)",
          border: "1px solid rgba(201,168,76,0.15)",
          borderRadius: 12,
          maxWidth: 720,
          margin: "48px auto 0",
        }}>
          <p style={{ fontSize: "0.82rem", color: "var(--grey)", lineHeight: 1.7 }}>
            <strong style={{ color: "var(--gold)" }}>Educational only.</strong>{" "}
            Past performance does not guarantee future results.
            These are historical case studies built on price data at least 3 months old —
            past educational examples, not live calls and not a record of returns.
            What I teach is the SYSTEM — how to read these setups yourself, on any stock,
            in any market — not specific tips. We make no performance or profit guarantees;
            your results depend on your own discipline, risk management and the market.
            Not SEBI-registered investment advice. Education &amp; research only.
          </p>
        </div>
      </div>
    </section>
  );
}

function TradeCard({ trade, delay }: { trade: typeof trades[0]; delay: number }) {
  const [imgError, setImgError] = useState(false);

  return (
    <Tilt3D
      maxTilt={6}
      scale={1.02}
      className="reveal"
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="glass-card depth-card" style={{
        borderRadius: 16,
        overflow: "hidden",
        height: "100%",
      }}>
        {/* Chart image */}
        <div style={{
          position: "relative",
          background: "var(--black)",
          borderBottom: "1px solid var(--border)",
          aspectRatio: "16/9",
          overflow: "hidden",
        }}>
          {!imgError ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={trade.image}
              alt={`${trade.stock} ${trade.setup} chart`}
              onError={() => setImgError(true)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
              }}
            />
          ) : (
            <div style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              gap: 12,
              color: "var(--grey-2)",
              fontFamily: "var(--font-bc)",
            }}>
              <div style={{ fontSize: "3rem", opacity: 0.4 }}>📈</div>
              <div style={{ fontSize: "0.85rem", letterSpacing: "1px" }}>
                {trade.stock} chart loading...
              </div>
            </div>
          )}

          {/* Gain badge — top right */}
          <div style={{
            position: "absolute",
            top: 16,
            right: 16,
            background: "rgba(61,186,126,0.15)",
            border: "1px solid rgba(61,186,126,0.5)",
            color: "var(--green)",
            padding: "6px 14px",
            borderRadius: 6,
            fontFamily: "var(--font-bebas)",
            fontSize: "1.3rem",
            letterSpacing: 1,
            backdropFilter: "blur(8px)",
            boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
          }}>{trade.gain}</div>

          {/* Setup badge — top left */}
          <div style={{
            position: "absolute",
            top: 16,
            left: 16,
            background: "rgba(201,168,76,0.15)",
            border: "1px solid rgba(201,168,76,0.4)",
            color: "var(--gold)",
            padding: "5px 12px",
            borderRadius: 6,
            fontFamily: "var(--font-bc)",
            fontSize: "0.7rem",
            fontWeight: 700,
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            backdropFilter: "blur(8px)",
          }}>{trade.setup}</div>
        </div>

        {/* Trade details */}
        <div style={{ padding: "24px 26px" }}>
          {/* Header */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 16,
          }}>
            <div>
              <h3 style={{
                fontFamily: "var(--font-bebas)",
                fontSize: "1.8rem",
                letterSpacing: 2,
                color: "#fff",
                lineHeight: 1,
              }}>{trade.stock}</h3>
              <div style={{
                fontSize: "0.72rem",
                color: "var(--grey-2)",
                fontFamily: "var(--font-bc)",
                marginTop: 4,
              }}>{trade.fullName} · {trade.exchange}</div>
            </div>
          </div>

          {/* Metrics grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 12,
            paddingTop: 14,
            borderTop: "1px solid var(--border)",
          }}>
            {[
              { label: "Pivot", value: trade.entry, color: "#fff" },
              { label: "Later", value: trade.current, color: "var(--gold)" },
              { label: "Window", value: trade.duration, color: "var(--grey)" },
            ].map(m => (
              <div key={m.label}>
                <div style={{
                  fontSize: "0.6rem",
                  fontFamily: "var(--font-bc)",
                  fontWeight: 700,
                  color: "var(--grey-2)",
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  marginBottom: 4,
                }}>{m.label}</div>
                <div style={{
                  fontFamily: "var(--font-bebas)",
                  fontSize: "1.1rem",
                  letterSpacing: 1,
                  color: m.color,
                }}>{m.value}</div>
              </div>
            ))}
          </div>

          {/* Note */}
          <div style={{
            marginTop: 14,
            padding: "10px 12px",
            background: "rgba(201,168,76,0.05)",
            border: "1px solid rgba(201,168,76,0.15)",
            borderRadius: 6,
            fontSize: "0.78rem",
            color: "var(--grey)",
            lineHeight: 1.5,
            fontStyle: "italic",
          }}>
            <span style={{ color: "var(--gold)", fontWeight: 700, marginRight: 6 }}>Setup:</span>
            {trade.note}
          </div>
        </div>
      </div>
    </Tilt3D>
  );
}

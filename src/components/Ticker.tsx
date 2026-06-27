"use client";
import { useState } from "react";

const stocks = [
  { name: "NIFTY 50", price: "22,475.85", change: "+1.24%", up: true },
  { name: "BANKNIFTY", price: "48,920.30", change: "+0.78%", up: true },
  { name: "SENSEX", price: "74,119.49", change: "+1.18%", up: true },
  { name: "RELIANCE", price: "2,890.40", change: "+1.05%", up: true },
  { name: "TITAN", price: "3,410.00", change: "-0.32%", up: false },
  { name: "CDSL", price: "1,820.60", change: "+2.85%", up: true },
  { name: "BSE", price: "4,193.80", change: "+0.16%", up: true },
  { name: "DIXON", price: "17,240.00", change: "+3.45%", up: true },
  { name: "INFY", price: "1,635.20", change: "-0.55%", up: false },
  { name: "MCX", price: "3,269.90", change: "-1.59%", up: false },
  { name: "POLYCAB", price: "5,890.00", change: "+2.10%", up: true },
  { name: "TATA ELXSI", price: "6,780.00", change: "-0.85%", up: false },
];

const doubled = [...stocks, ...stocks];

export default function Ticker() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={{
        background: "var(--obsidian-2)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        overflow: "hidden",
        height: 42,
        display: "flex",
        alignItems: "center",
        marginTop: 68,
        position: "relative",
        zIndex: 5,
      }}>
      <div style={{
        background: "var(--grad-cta)",
        color: "#0a0a0a",
        fontSize: "0.62rem",
        fontWeight: 700,
        padding: "0 18px",
        height: "100%",
        display: "flex",
        alignItems: "center",
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        whiteSpace: "nowrap",
        flexShrink: 0,
        fontFamily: "var(--font-mono)",
      }}>
        <span style={{
          width: 6, height: 6, background: "#000",
          borderRadius: "50%", marginRight: 8,
          animation: "pulseGold 1.4s ease infinite",
        }} />
        Live · NSE
      </div>

      <div style={{ overflow: "hidden", flex: 1 }}>
        <div className="animate-ticker" style={{
          display: "flex",
          width: "max-content",
          animationPlayState: paused ? "paused" : "running",
        }}>
          {doubled.map((s, i) => (
            <div key={i} style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "0 22px",
              borderRight: "1px solid var(--border)",
              whiteSpace: "nowrap",
              fontSize: "0.78rem",
              height: 42,
            }}>
              <span style={{
                color: "var(--grey)",
                fontWeight: 500,
                fontFamily: "var(--font-mono)",
                letterSpacing: "0.05em",
              }}>{s.name}</span>
              <span style={{
                color: "var(--warm-white)",
                fontWeight: 600,
                fontFamily: "var(--font-mono)",
              }}>₹{s.price}</span>
              <span style={{
                color: s.up ? "var(--emerald)" : "var(--red)",
                fontWeight: 700,
                fontFamily: "var(--font-mono)",
                fontSize: "0.72rem",
              }}>
                {s.up ? "▲" : "▼"} {s.change}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

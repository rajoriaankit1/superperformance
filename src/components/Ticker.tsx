"use client";

const stocks = [
  { name: "NIFTY 50", price: "22,475.85", change: "+1.24%", up: true },
  { name: "SENSEX", price: "74,119.49", change: "+1.18%", up: true },
  { name: "DIXON TECH", price: "17,240.00", change: "+3.45%", up: true },
  { name: "POLYCAB", price: "5,890.00", change: "+2.10%", up: true },
  { name: "TATA ELXSI", price: "6,780.00", change: "-0.85%", up: false },
  { name: "DEEPAK NITRITE", price: "2,340.00", change: "+1.75%", up: true },
  { name: "ASTRAL", price: "1,850.00", change: "+0.92%", up: true },
  { name: "TITAN", price: "3,410.00", change: "-0.32%", up: false },
  { name: "IREDA", price: "198.40", change: "+4.20%", up: true },
  { name: "SUZLON", price: "54.80", change: "+2.90%", up: true },
  { name: "NIFTY MIDCAP", price: "49,210.00", change: "+0.88%", up: true },
  { name: "ADANI PORTS", price: "1,240.00", change: "+1.50%", up: true },
];

const doubled = [...stocks, ...stocks];

export default function Ticker() {
  return (
    <div style={{
      background: "var(--navy-2)", borderBottom: "1px solid var(--border)",
      overflow: "hidden", height: 40, display: "flex", alignItems: "center",
      marginTop: 70,
    }}>
      {/* Label */}
      <div style={{
        background: "var(--gold)", color: "#000", fontSize: "0.68rem", fontWeight: 800,
        padding: "0 16px", height: "100%", display: "flex", alignItems: "center",
        letterSpacing: "1.5px", textTransform: "uppercase", whiteSpace: "nowrap",
        flexShrink: 0,
      }}>LIVE</div>

      {/* Scrolling items */}
      <div style={{ overflow: "hidden", flex: 1 }}>
        <div className="animate-ticker" style={{ display: "flex", width: "max-content" }}>
          {doubled.map((s, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "0 22px", borderRight: "1px solid var(--border)",
              whiteSpace: "nowrap", fontSize: "0.78rem", height: 40,
            }}>
              <span style={{ color: "var(--grey-1)", fontWeight: 600 }}>{s.name}</span>
              <span style={{ color: "#fff", fontWeight: 700, fontFamily: "var(--font-space)" }}>₹{s.price}</span>
              <span style={{ color: s.up ? "var(--green)" : "var(--red)", fontWeight: 700 }}>
                {s.up ? "▲" : "▼"} {s.change}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

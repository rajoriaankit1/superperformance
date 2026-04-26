const stats = [
  { number: "12.2Cr+", desc: "Registered investors in India — most without a system" },
  { number: "₹499", desc: "Starting price — less than a dinner for life-changing knowledge" },
  { number: "SEPA", desc: "Proven methodology by 2× US Investing Champion" },
  { number: "NSE+BSE", desc: "All setups curated exclusively for Indian markets" },
];

export default function Stats() {
  return (
    <section style={{
      background: "var(--navy-2)",
      borderTop: "1px solid var(--border)",
      borderBottom: "1px solid var(--border)",
      padding: "48px 5%",
    }}>
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(4,1fr)",
        gap: 0, maxWidth: 1100, margin: "0 auto",
      }}
        className="grid-cols-2 md:grid-cols-4"
      >
        {stats.map((s, i) => (
          <div key={i} style={{
            textAlign: "center", padding: "10px 20px",
            borderRight: i < 3 ? "1px solid var(--border)" : "none",
          }}>
            <div style={{
              fontFamily: "var(--font-space)", fontSize: "clamp(1.8rem,3vw,2.4rem)",
              fontWeight: 800, color: "var(--gold)", lineHeight: 1, marginBottom: 8,
            }}>{s.number}</div>
            <div style={{ fontSize: "0.83rem", color: "var(--grey-1)", lineHeight: 1.5 }}>{s.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

"use client";

export default function FinalCTA() {
  return (
    <section style={{
      padding: "140px 5%",
      background: "var(--obsidian)",
      borderTop: "1px solid var(--border)",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute",
        inset: 0,
        background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(231,200,115,0.10) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 50% 70%, rgba(31,207,143,0.06) 0%, transparent 60%)",
        pointerEvents: "none",
      }} />

      <div className="reveal glass-gold" style={{
        maxWidth: 1000,
        margin: "0 auto",
        padding: "72px 56px",
        borderRadius: 28,
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute",
          top: 0, left: 0, right: 0,
          height: 1,
          background: "linear-gradient(90deg, transparent, var(--gold), var(--emerald), transparent)",
          opacity: 0.7,
        }} />

        <div className="lux-eyebrow" style={{ marginBottom: 28, justifyContent: "center" }}>The Final Decision</div>

        <h2 className="lux-headline" style={{
          fontSize: "clamp(2.4rem, 5vw, 4.5rem)",
          marginBottom: 22,
          maxWidth: 800,
          margin: "0 auto 22px",
        }}>
          Stop guessing.<br />
          <em>Start engineering your edge.</em>
        </h2>

        <p className="lux-sub" style={{ maxWidth: 600, margin: "0 auto 40px" }}>
          14 Crore Indians trade the market. Only the disciplined ones win.
          You can be one of them — starting today, for free.
        </p>

        <div style={{
          display: "flex",
          gap: 14,
          justifyContent: "center",
          flexWrap: "wrap",
        }}>
          <a href="#pricing" className="cta-grad" style={{ padding: "16px 36px", fontSize: "0.95rem" }}>
            Start Free <span>→</span>
          </a>
          <a href="#pricing" className="cta-ghost" style={{ padding: "15px 34px" }}>
            Get Pro Desk · ₹999/mo
          </a>
        </div>
      </div>
    </section>
  );
}

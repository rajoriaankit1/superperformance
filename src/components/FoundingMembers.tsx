"use client";

const TOTAL_SPOTS = 50;
const CLAIMED = 7; // update this manually as spots fill up

export default function FoundingMembers() {
  const left = TOTAL_SPOTS - CLAIMED;

  return (
    <section id="founding-members" style={{
      padding: "100px 5%",
      background: "var(--black)",
      borderTop: "1px solid var(--border)",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Subtle gold glow */}
      <div style={{
        position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
        width: 800, height: 400, pointerEvents: "none",
        background: "radial-gradient(ellipse, rgba(201,168,76,0.06) 0%, transparent 70%)",
      }} />

      <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>

        {/* Badge */}
        <div style={{
          display: "inline-block", marginBottom: 28,
          padding: "8px 20px",
          border: "1px solid var(--gold)",
          color: "var(--gold)",
          fontFamily: "var(--font-bc)", fontWeight: 700,
          fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase",
        }}>
          Limited · Founding Member Program
        </div>

        {/* Headline */}
        <h2 style={{
          fontFamily: "var(--font-bebas)",
          fontSize: "clamp(3rem, 8vw, 6rem)",
          letterSpacing: 2, lineHeight: 0.95,
          color: "#fff", marginBottom: 24,
        }}>
          Be Among the First 50
        </h2>

        {/* Sub */}
        <p style={{
          fontSize: "1.1rem", color: "var(--grey)",
          maxWidth: 580, margin: "0 auto 56px",
          lineHeight: 1.8,
        }}>
          Superperformance Stocks is just beginning. The first 50 traders who
          believe in this method — before the crowd arrives — get lifetime access
          at a price that will <strong style={{ color: "#fff" }}>never come back</strong>.
        </p>

        {/* 3 stats */}
        <div className="sp-grid-3" style={{ maxWidth: 720, margin: "0 auto 56px", gap: 0 }}>
          {[
            { value: "₹4,999", label: "Founding Price", sub: "vs ₹9,999 regular" },
            { value: `${left}`, label: "Spots Left", sub: `of ${TOTAL_SPOTS} total — never repeated` },
            { value: "∞", label: "Lifetime Access", sub: "all future modules included" },
          ].map((item, i) => (
            <div key={i} style={{
              border: "1px solid var(--border)",
              borderLeft: i > 0 ? "none" : "1px solid var(--border)",
              padding: "32px 24px",
              background: "var(--card)",
            }}>
              <div style={{
                fontFamily: "var(--font-bebas)",
                fontSize: "clamp(2.2rem, 5vw, 3.2rem)",
                letterSpacing: 1, color: "var(--gold)", lineHeight: 1, marginBottom: 8,
              }}>{item.value}</div>
              <div style={{
                fontFamily: "var(--font-bc)", fontWeight: 700,
                fontSize: "0.72rem", letterSpacing: "2px",
                textTransform: "uppercase", color: "#fff", marginBottom: 6,
              }}>{item.label}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--grey-2)" }}>{item.sub}</div>
            </div>
          ))}
        </div>

        {/* What you get */}
        <div style={{
          background: "var(--card)", border: "1px solid var(--border)",
          borderRadius: 16, padding: "32px 36px", maxWidth: 620,
          margin: "0 auto 44px", textAlign: "left",
        }}>
          <div style={{
            fontFamily: "var(--font-bc)", fontWeight: 700, fontSize: "0.7rem",
            letterSpacing: "2px", textTransform: "uppercase",
            color: "var(--gold)", marginBottom: 20,
          }}>Founding Member Gets</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              "Lifetime access to all 7 curriculum modules",
              "All future modules — added free, forever",
              "Weekly historical case-study breakdowns — lifetime",
              "Trend Qualifier screening tools — lifetime",
              "Private Telegram community — lifetime",
              "3 personal 1-on-1 coaching sessions",
              "Founding Member badge — recognised in community",
              "Lock in ₹4,999 before price goes to ₹9,999",
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                <span style={{ color: "var(--gold)", fontWeight: 700, flexShrink: 0, fontSize: "0.85rem" }}>✓</span>
                <span style={{ fontSize: "0.88rem", color: "var(--grey)", lineHeight: 1.5 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <a href="#pricing" className="btn-gold" style={{ padding: "16px 44px", fontSize: "1rem", letterSpacing: "1.5px" }}>
          Claim Your Founding Spot →
        </a>

        {/* Spots left bar */}
        <div style={{ maxWidth: 360, margin: "28px auto 0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontSize: "0.75rem", color: "var(--grey-2)", fontFamily: "var(--font-bc)" }}>
              {CLAIMED} spots claimed
            </span>
            <span style={{ fontSize: "0.75rem", color: "var(--gold)", fontFamily: "var(--font-bc)", fontWeight: 700 }}>
              {left} remaining
            </span>
          </div>
          <div style={{ height: 4, background: "var(--border)", borderRadius: 2 }}>
            <div style={{
              height: "100%", borderRadius: 2,
              width: `${(CLAIMED / TOTAL_SPOTS) * 100}%`,
              background: "linear-gradient(90deg, var(--gold), var(--gold-2))",
              transition: "width 0.5s ease",
            }} />
          </div>
        </div>

        <p style={{ marginTop: 20, fontSize: "0.78rem", color: "var(--grey-2)" }}>
          Your early belief funds the movement. Your access lasts forever.
        </p>
      </div>
    </section>
  );
}

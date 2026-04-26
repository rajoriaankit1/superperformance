"use client";
const plans = [
  {
    name: "Explorer",
    price: "Free",
    period: "",
    desc: "Get started. Learn the basics and explore our free tools.",
    featured: false,
    cta: "Start Free",
    features: [
      { text: "5 free educational articles/month", included: true },
      { text: "Basic Stage 2 screener (limited)", included: true },
      { text: "Weekly market commentary", included: true },
      { text: "Community read-only access", included: true },
      { text: "Weekly watchlist picks", included: false },
      { text: "Full screener access", included: false },
      { text: "Live chart sessions", included: false },
      { text: "Private Telegram community", included: false },
    ],
  },
  {
    name: "Momentum",
    price: "499",
    period: "/month",
    desc: "For serious traders who want weekly setups and full screener access.",
    featured: true,
    popular: true,
    cta: "Start 7-Day Free Trial",
    features: [
      { text: "All free features", included: true },
      { text: "Weekly watchlist (5–8 NSE/BSE picks)", included: true },
      { text: "Full Stage 2 + VCP screener", included: true },
      { text: "Entry, stop-loss & target for every pick", included: true },
      { text: "Private Telegram community", included: true },
      { text: "Weekly live chart session", included: true },
      { text: "1-on-1 coaching sessions", included: false },
      { text: "Annual workshop access", included: false },
    ],
  },
  {
    name: "Champion",
    price: "1,999",
    period: "/month",
    desc: "The full experience for traders committed to mastering the system.",
    featured: false,
    cta: "Become a Champion",
    features: [
      { text: "Everything in Momentum", included: true },
      { text: "Daily pre-market scan report", included: true },
      { text: "Portfolio tracker with SEPA scoring", included: true },
      { text: "Monthly 1-on-1 coaching (30 min)", included: true },
      { text: "Annual workshop (online, 2 days)", included: true },
      { text: "All courses included", included: true },
      { text: "Priority Telegram support", included: true },
      { text: "Early access to new features", included: true },
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" style={{ padding: "100px 5%", background: "var(--navy-2)", borderTop: "1px solid var(--border)" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{
            display: "inline-block", background: "rgba(240,165,0,0.1)",
            border: "1px solid rgba(240,165,0,0.25)", color: "var(--gold)",
            fontSize: "0.72rem", fontWeight: 700, padding: "5px 14px",
            borderRadius: 20, letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 16,
          }}>Transparent Pricing</div>
          <h2 style={{ fontSize: "clamp(1.8rem,3.5vw,2.6rem)", marginBottom: 14, letterSpacing: "-0.5px" }}>
            Choose Your Edge
          </h2>
          <p style={{ fontSize: "1rem", color: "var(--grey-1)", maxWidth: 460, margin: "0 auto", lineHeight: 1.7 }}>
            Start free. Upgrade when you are ready to trade with a real system.
            Cancel anytime — no lock-in.
          </p>
        </div>

        {/* Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 22 }}
          className="grid-cols-1 md:grid-cols-3">
          {plans.map((plan, i) => (
            <div key={i} style={{
              background: plan.featured ? "linear-gradient(160deg, rgba(240,165,0,0.07) 0%, var(--card) 50%)" : "var(--card)",
              border: `1px solid ${plan.featured ? "var(--gold)" : "var(--border)"}`,
              borderRadius: 18, padding: "36px 28px",
              position: "relative", transition: "all 0.3s ease",
              boxShadow: plan.featured ? "0 0 0 1px rgba(240,165,0,0.15), 0 24px 48px rgba(0,0,0,0.4)" : "none",
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"; }}
            >
              {/* Popular Badge */}
              {"popular" in plan && plan.popular && (
                <div style={{
                  position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)",
                  background: "var(--gold)", color: "#000", fontSize: "0.65rem",
                  fontWeight: 800, padding: "5px 16px", borderRadius: 20,
                  letterSpacing: "1.5px", textTransform: "uppercase", whiteSpace: "nowrap",
                }}>Most Popular</div>
              )}

              <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--grey-1)", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: 16 }}>
                {plan.name}
              </div>

              {/* Price */}
              <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 6 }}>
                {plan.price === "Free" ? (
                  <span style={{ fontFamily: "var(--font-space)", fontSize: "2.8rem", fontWeight: 800, lineHeight: 1 }}>Free</span>
                ) : (
                  <>
                    <span style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--gold)", marginTop: 6 }}>₹</span>
                    <span style={{ fontFamily: "var(--font-space)", fontSize: "2.8rem", fontWeight: 800, lineHeight: 1 }}>{plan.price}</span>
                    <span style={{ fontSize: "0.85rem", color: "var(--grey-2)" }}>{plan.period}</span>
                  </>
                )}
              </div>

              <p style={{ fontSize: "0.84rem", color: "var(--grey-1)", marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid var(--border)", lineHeight: 1.6 }}>
                {plan.desc}
              </p>

              {/* Features */}
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 11, marginBottom: 30 }}>
                {plan.features.map((f, fi) => (
                  <li key={fi} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: "0.85rem", color: f.included ? "var(--grey-1)" : "var(--grey-2)", opacity: f.included ? 1 : 0.5 }}>
                    <span style={{ color: f.included ? "var(--green)" : "var(--grey-2)", fontWeight: 800, flexShrink: 0, marginTop: 1, fontSize: "0.78rem" }}>
                      {f.included ? "✓" : "✕"}
                    </span>
                    {f.text}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a href="#" style={{
                display: "block", textAlign: "center",
                background: plan.featured ? "var(--gold)" : "transparent",
                color: plan.featured ? "#000" : "#fff",
                border: plan.featured ? "none" : "1.5px solid var(--border-2)",
                fontFamily: "var(--font-space)", fontWeight: 700, fontSize: "0.9rem",
                padding: "13px 0", borderRadius: 9, textDecoration: "none",
                transition: "all 0.2s",
              }}
                onMouseEnter={e => {
                  if (plan.featured) { e.currentTarget.style.background = "var(--gold-2)"; }
                  else { e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.color = "var(--gold)"; }
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseLeave={e => {
                  if (plan.featured) { e.currentTarget.style.background = "var(--gold)"; }
                  else { e.currentTarget.style.borderColor = "var(--border-2)"; e.currentTarget.style.color = "#fff"; }
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >{plan.cta}</a>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p style={{ textAlign: "center", fontSize: "0.8rem", color: "var(--grey-2)", marginTop: 28 }}>
          All plans include GST. Payments via Razorpay — UPI, cards, netbanking accepted. Cancel anytime.
        </p>
      </div>
    </section>
  );
}

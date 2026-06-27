"use client";
import PaymentButton from "@/components/PaymentButton";
import { useRouter } from "next/navigation";
import Tilt3D from "./Tilt3D";

const plans = [
  {
    name: "Free",
    price: "0",
    period: "",
    desc: "Learn the foundation. No card required.",
    featured: false,
    cta: "Start Free",
    plan: null,
    features: [
      "Modules 1 & 2 — Markets, Mindset, Stage Analysis",
      "Weekly market commentary",
      "3 sample watchlist picks",
      "Community read-only access",
    ],
  },
  {
    name: "Pro Desk",
    price: "999",
    period: "/month",
    desc: "Full access to every weekly watchlist, screener, and live session.",
    featured: true,
    popular: true,
    cta: "Get Pro Desk",
    plan: "momentum",
    features: [
      "All 7 curriculum modules",
      "Weekly VCP + Stage 2 watchlist (5–8 NSE/BSE picks)",
      "Full Trend Template screener",
      "Risk + position-size calculator (pro version)",
      "Entry · stop-loss · target for every setup",
      "Private Telegram community",
      "Weekly live chart session — Sunday 7 PM IST",
      "Cancel anytime · 30-day full refund",
    ],
  },
];

export default function Pricing() {
  const router = useRouter();

  return (
    <section id="pricing" style={{
      padding: "140px 5%",
      background: "var(--obsidian)",
      borderTop: "1px solid var(--border)",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: 1000,
        height: 700,
        background: "radial-gradient(ellipse, rgba(231,200,115,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
        filter: "blur(40px)",
      }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div className="reveal" style={{ textAlign: "center", marginBottom: 64 }}>
          <div className="lux-eyebrow" style={{ marginBottom: 28, justifyContent: "center" }}>Membership</div>
          <h2 className="lux-headline" style={{ marginBottom: 18 }}>
            Two plans. <em>Pick your edge.</em>
          </h2>
          <p className="lux-sub" style={{ maxWidth: 540, margin: "0 auto" }}>
            Start free. Upgrade when you&apos;re ready to trade with a real system.
          </p>
        </div>

        <div className="sp-grid-2" style={{ gap: 28, alignItems: "stretch", maxWidth: 900, margin: "0 auto" }}>
          {plans.map((plan, i) => (
            <Tilt3D
              key={i}
              maxTilt={plan.featured ? 5 : 4}
              scale={plan.featured ? 1.025 : 1.015}
              glowColor={plan.featured ? "rgba(231,200,115,0.3)" : "rgba(231,200,115,0.12)"}
              className="reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div style={{
                background: plan.featured
                  ? "linear-gradient(160deg, rgba(231,200,115,0.10) 0%, rgba(31,207,143,0.05) 50%, rgba(20,24,30,0.6) 100%)"
                  : "linear-gradient(160deg, rgba(255,255,255,0.025) 0%, rgba(255,255,255,0.005) 100%)",
                border: `1px solid ${plan.featured ? "rgba(231,200,115,0.4)" : "rgba(255,255,255,0.06)"}`,
                borderRadius: 22,
                padding: "44px 36px",
                position: "relative",
                height: "100%",
                backdropFilter: "blur(24px) saturate(140%)",
                boxShadow: plan.featured
                  ? "0 32px 80px rgba(0,0,0,0.6), 0 0 80px rgba(231,200,115,0.15)"
                  : "0 16px 48px rgba(0,0,0,0.4)",
              }}>
                {plan.popular && (
                  <div style={{
                    position: "absolute",
                    top: -14,
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "var(--grad-cta)",
                    color: "#0a0a0a",
                    fontSize: "0.62rem",
                    fontWeight: 700,
                    padding: "6px 18px",
                    borderRadius: 999,
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                    fontFamily: "var(--font-mono)",
                    boxShadow: "0 8px 24px rgba(231,200,115,0.4)",
                  }}>Most Popular</div>
                )}

                {/* Plan name */}
                <div style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.6rem",
                  color: plan.featured ? "var(--gold)" : "var(--warm-white)",
                  marginBottom: 14,
                  fontWeight: 400,
                  fontStyle: plan.featured ? "italic" : "normal",
                }}>{plan.name}</div>

                {/* Price */}
                <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 14 }}>
                  {plan.price === "0" ? (
                    <span style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "3.4rem",
                      color: "var(--warm-white)",
                      lineHeight: 1,
                      fontWeight: 300,
                    }}>Free</span>
                  ) : (
                    <>
                      <span style={{
                        fontSize: "1.1rem",
                        color: "var(--gold)",
                        fontWeight: 600,
                        alignSelf: "flex-start",
                        marginTop: 12,
                        fontFamily: "var(--font-serif)",
                      }}>₹</span>
                      <span style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "3.4rem",
                        lineHeight: 1,
                        color: "var(--warm-white)",
                        fontWeight: 300,
                        letterSpacing: "-0.02em",
                      }}>{plan.price}</span>
                      <span style={{
                        fontSize: "0.85rem",
                        color: "var(--grey)",
                        marginLeft: 4,
                        fontFamily: "var(--font-body)",
                      }}>{plan.period}</span>
                    </>
                  )}
                </div>

                <p style={{
                  fontSize: "0.9rem",
                  color: "var(--grey)",
                  marginBottom: 28,
                  paddingBottom: 24,
                  borderBottom: "1px solid rgba(255,255,255,0.08)",
                  lineHeight: 1.6,
                }}>{plan.desc}</p>

                <ul style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  marginBottom: 32,
                }}>
                  {plan.features.map((f, fi) => (
                    <li key={fi} style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 12,
                      fontSize: "0.88rem",
                      color: "var(--warm-white-2)",
                      lineHeight: 1.5,
                    }}>
                      <span style={{
                        color: plan.featured ? "var(--gold)" : "var(--emerald)",
                        fontSize: "0.85rem",
                        flexShrink: 0,
                        marginTop: 3,
                      }}>✦</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                {plan.plan ? (
                  <PaymentButton
                    plan={plan.plan as "momentum" | "champion"}
                    label={plan.cta}
                    featured={plan.featured}
                  />
                ) : (
                  <button onClick={() => router.push("/login")} className="cta-ghost" style={{
                    width: "100%",
                    justifyContent: "center",
                    padding: "14px 0",
                  }}>{plan.cta}</button>
                )}
              </div>
            </Tilt3D>
          ))}
        </div>

        <p style={{
          textAlign: "center",
          fontSize: "0.74rem",
          color: "var(--grey-2)",
          fontFamily: "var(--font-mono)",
          letterSpacing: "0.05em",
          marginTop: 32,
        }}>
          GST included · UPI / cards / net banking via Instamojo · Education-only platform · Not SEBI-registered advice
        </p>
      </div>
    </section>
  );
}

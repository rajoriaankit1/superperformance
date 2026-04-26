"use client";
import { useState } from "react";

const faqs = [
  {
    q: "What is SEPA and how is it different from regular stock tips?",
    a: "SEPA (Specific Entry Point Analysis) is a proven methodology developed by 2× US Investing Champion Mark Minervini. Unlike random tips, SEPA uses strict criteria — Stage 2 trend, VCP pattern, RS Rating, volume analysis — to identify only the highest-probability setups. Every pick comes with a specific entry, stop-loss, and target.",
  },
  {
    q: "Do I need to be an experienced trader to join?",
    a: "No. We have members ranging from complete beginners to 10+ year traders. Our education section starts from basics (what is Stage Analysis?) and builds up to advanced VCP pattern recognition. The system is rule-based — if you follow the rules, you don't need years of experience.",
  },
  {
    q: "How many stock picks do I get per week?",
    a: "Momentum members get 5–8 curated NSE/BSE picks every weekend, ready for the next trading week. Each pick includes entry price, stop-loss, and price target. Champion members also get a daily pre-market scan report every morning.",
  },
  {
    q: "Is this SEBI registered? Is it legal?",
    a: "SuperPerformance Stocks is an educational platform only. We are not SEBI registered investment advisors. All content is for educational purposes — we teach you how to identify setups yourself using the SEPA framework. We do not manage your money or give personalised investment advice.",
  },
  {
    q: "What markets do you cover?",
    a: "We focus exclusively on NSE and BSE listed stocks — the Indian equity markets. Our screener is built for Indian market data, Indian trading hours, and Indian market conditions. We do not cover F&O, crypto, or international markets.",
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "Yes, absolutely. There is no lock-in period. You can cancel anytime from your dashboard. If you cancel, you retain access until the end of your current billing period. We also offer a 7-day free trial on the Momentum plan — no credit card required to start.",
  },
  {
    q: "How is this different from Telegram tip groups?",
    a: "Telegram tip groups give you a stock name with no reasoning — you have no idea when to exit, what your risk is, or whether it fits your portfolio. We teach you the complete system so you can evaluate any stock yourself. Our picks come with full analysis, and more importantly, we teach you to fish rather than giving you a fish.",
  },
  {
    q: "What if the market is falling? Does SEPA still work?",
    a: "SEPA includes strict market direction filters. In a bear market or correction, the system keeps you in cash — avoiding big losses is just as important as catching big winners. Mark Minervini's research shows that 90% of big winners start their moves during market uptrends. We follow the market, not fight it.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" style={{ padding: "100px 5%", background: "var(--navy)", borderTop: "1px solid var(--border)" }}>
      <div style={{ maxWidth: 780, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{
            display: "inline-block", background: "rgba(240,165,0,0.1)",
            border: "1px solid rgba(240,165,0,0.25)", color: "var(--gold)",
            fontSize: "0.72rem", fontWeight: 700, padding: "5px 14px",
            borderRadius: 20, letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 16,
          }}>Got Questions?</div>
          <h2 style={{ fontSize: "clamp(1.8rem,3.5vw,2.6rem)", marginBottom: 14, letterSpacing: "-0.5px" }}>
            Frequently Asked Questions
          </h2>
          <p style={{ fontSize: "1rem", color: "var(--grey-1)", maxWidth: 480, margin: "0 auto", lineHeight: 1.7 }}>
            Everything you need to know before joining India&apos;s first SEPA-based trading education platform.
          </p>
        </div>

        {/* FAQ Items */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{
              background: "var(--card)", border: `1px solid ${open === i ? "rgba(240,165,0,0.4)" : "var(--border)"}`,
              borderRadius: 12, overflow: "hidden", transition: "border-color 0.2s",
            }}>
              <button onClick={() => setOpen(open === i ? null : i)} style={{
                width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "20px 24px", background: "none", border: "none", cursor: "pointer",
                textAlign: "left", gap: 16,
              }}>
                <span style={{ fontSize: "0.95rem", fontWeight: 600, color: open === i ? "var(--gold)" : "#fff", lineHeight: 1.5, transition: "color 0.2s" }}>
                  {faq.q}
                </span>
                <span style={{
                  flexShrink: 0, width: 28, height: 28, borderRadius: "50%",
                  background: open === i ? "var(--gold)" : "var(--navy-2)",
                  border: `1px solid ${open === i ? "var(--gold)" : "var(--border)"}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1rem", color: open === i ? "#000" : "var(--grey-1)",
                  transition: "all 0.2s", transform: open === i ? "rotate(45deg)" : "rotate(0)",
                }}>+</span>
              </button>
              {open === i && (
                <div style={{ padding: "0 24px 20px", borderTop: "1px solid var(--border)" }}>
                  <p style={{ fontSize: "0.88rem", color: "var(--grey-1)", lineHeight: 1.75, paddingTop: 16 }}>
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{ textAlign: "center", marginTop: 48 }}>
          <p style={{ fontSize: "0.9rem", color: "var(--grey-1)", marginBottom: 16 }}>
            Still have questions?
          </p>
          <a href="mailto:support@superperformancestocks.com" style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "transparent", color: "var(--gold)",
            border: "1.5px solid rgba(240,165,0,0.4)", borderRadius: 9,
            padding: "11px 24px", textDecoration: "none",
            fontFamily: "var(--font-space)", fontWeight: 600, fontSize: "0.88rem",
            transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(240,165,0,0.08)"; e.currentTarget.style.borderColor = "var(--gold)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(240,165,0,0.4)"; }}
          >
            📧 Email Us at support@superperformancestocks.com
          </a>
        </div>
      </div>
    </section>
  );
}

"use client";
import { useState } from "react";

const faqs = [
  {
    q: "Is this investment advice?",
    a: "No. Super Performance Stocks is an education and research platform. We are not SEBI-registered investment advisors. Nothing on this site constitutes a recommendation to buy or sell any security. All content is for educational purposes only.",
  },
  {
    q: "Do you guarantee profits?",
    a: "No, and anyone who does is lying. Trading involves real risk. What we do guarantee is the SYSTEM — a rule-based framework used by the world's best growth traders. Your results depend on your discipline, your risk management, and the market you trade in.",
  },
  {
    q: "What's included in Pro Desk?",
    a: "All 7 curriculum modules, the weekly NSE/BSE watchlist every Sunday 7 PM IST, the full screener, the position-size calculator (pro version), private Telegram community, and a weekly live chart session. Cancel anytime, 30-day full refund.",
  },
  {
    q: "Can a complete beginner follow this?",
    a: "Yes — Modules 1 and 2 are designed for beginners and they are free forever. We assume zero prior knowledge. By the time you complete them you will understand market structure, stage analysis, and basic risk management.",
  },
  {
    q: "How is the weekly watchlist generated?",
    a: "Our scanner runs an 8-point trend template across 200+ NSE/BSE stocks every weekend, then filters for active VCP or stage-2 breakout setups. A working trader reviews the shortlist and only the strongest 5–8 names make it into the watchlist.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" style={{
      padding: "140px 5%",
      background: "var(--obsidian)",
      borderTop: "1px solid var(--border)",
      position: "relative",
    }}>
      <div style={{ maxWidth: 880, margin: "0 auto" }}>
        <div className="reveal" style={{ textAlign: "center", marginBottom: 64 }}>
          <div className="lux-eyebrow" style={{ marginBottom: 28, justifyContent: "center" }}>FAQ</div>
          <h2 className="lux-headline">
            Questions, <em>answered honestly.</em>
          </h2>
        </div>

        <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {faqs.map((f, i) => (
            <div key={i} className="glass" style={{
              borderRadius: 14,
              overflow: "hidden",
            }}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: "100%",
                  padding: "22px 26px",
                  background: "transparent",
                  border: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  cursor: "pointer",
                  textAlign: "left",
                  color: "var(--warm-white)",
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.1rem",
                  fontWeight: 400,
                  letterSpacing: "-0.01em",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "var(--gold)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "var(--warm-white)"; }}
              >
                {f.q}
                <span style={{
                  fontSize: "1.5rem",
                  color: "var(--gold)",
                  transform: open === i ? "rotate(45deg)" : "rotate(0)",
                  transition: "transform 0.3s cubic-bezier(0.25,1,0.5,1)",
                  display: "inline-block",
                  fontFamily: "var(--font-body)",
                  fontWeight: 300,
                }}>+</span>
              </button>
              <div style={{
                maxHeight: open === i ? 500 : 0,
                overflow: "hidden",
                transition: "max-height 0.4s cubic-bezier(0.25,1,0.5,1)",
              }}>
                <div style={{
                  padding: "0 26px 24px",
                  fontSize: "0.95rem",
                  color: "var(--grey)",
                  lineHeight: 1.75,
                  fontFamily: "var(--font-body)",
                }}>
                  {f.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

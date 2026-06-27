"use client";
import { useState } from "react";

export default function LeadMagnet() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setSubmitted(true);
    setLoading(false);
  }

  return (
    <section style={{
      padding: "80px 5%", background: "var(--dark)",
      borderTop: "1px solid var(--border)",
      position: "relative", overflow: "hidden",
    }}>
      {/* Background glow */}
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%,-50%)",
        width: 600, height: 300, pointerEvents: "none",
        background: "radial-gradient(ellipse, rgba(201,168,76,0.06) 0%, transparent 70%)",
      }} />

      <div style={{
        maxWidth: 700, margin: "0 auto", textAlign: "center",
        position: "relative", zIndex: 1,
      }}>
        {/* Icon */}
        <div style={{
          width: 60, height: 60, borderRadius: 14, margin: "0 auto 20px",
          background: "rgba(201,168,76,0.12)", border: "1px solid rgba(201,168,76,0.3)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "1.8rem",
        }}>📊</div>

        <div className="section-label" style={{ display: "block", marginBottom: 16 }}>Free Resource</div>

        <h2 style={{ fontSize: "clamp(1.8rem,3.5vw,2.8rem)", marginBottom: 14 }}>
          Get Our Free Stage 2 Watchlist
        </h2>
        <p style={{ fontSize: "1rem", color: "var(--grey)", lineHeight: 1.75, marginBottom: 32, maxWidth: 520, margin: "0 auto 32px" }}>
          We scan 5,000+ NSE &amp; BSE stocks every weekend. Get this week&apos;s top
          Stage 2 setups — with entry zones, stop-loss levels, and RS ratings.
          Delivered free, every Sunday.
        </p>

        {submitted ? (
          <div style={{
            background: "rgba(61,186,126,0.1)", border: "1px solid rgba(61,186,126,0.3)",
            borderRadius: 12, padding: "24px 32px",
          }}>
            <div style={{ fontSize: "2rem", marginBottom: 10 }}>✅</div>
            <div style={{ fontFamily: "var(--font-bebas)", fontSize: "1.6rem", letterSpacing: 1, color: "#fff", marginBottom: 8 }}>
              You&apos;re on the list!
            </div>
            <p style={{ color: "var(--green)", fontSize: "0.9rem" }}>
              Check your inbox this Sunday for your first Stage 2 watchlist.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", gap: 10, maxWidth: 480, margin: "0 auto", flexWrap: "wrap" }}>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              style={{
                flex: 1, minWidth: 200, padding: "13px 18px",
                background: "var(--dark-2)", border: "1px solid var(--border-2)",
                borderRadius: 8, color: "#fff", fontSize: "0.9rem",
                fontFamily: "var(--font-barlow)", outline: "none",
              }}
              onFocus={e => { e.currentTarget.style.borderColor = "var(--gold)"; }}
              onBlur={e => { e.currentTarget.style.borderColor = "var(--border-2)"; }}
            />
            <button type="submit" className="btn-gold" style={{ padding: "13px 28px", flexShrink: 0 }} disabled={loading}>
              {loading ? "Sending..." : "Get Free Picks →"}
            </button>
          </form>
        )}

        <p style={{ marginTop: 14, fontSize: "0.75rem", color: "var(--grey-2)" }}>
          No spam. Unsubscribe anytime. 100% free — no card required.
        </p>
      </div>
    </section>
  );
}

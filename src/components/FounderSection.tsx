"use client";
import { useState } from "react";
import Tilt3D from "./Tilt3D";

/**
 * FounderSection — Ankit's real story with photo.
 * The redemption arc: ₹11 Lakh loss → Minervini discovery → cash-only winner.
 * This is the MOAT of the entire brand.
 */
export default function FounderSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="founder" style={{
      padding: "100px 5%",
      background: "var(--dark-2)",
      borderTop: "1px solid var(--border)",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Atmospheric gold glow */}
      <div style={{
        position: "absolute",
        top: "10%",
        right: "5%",
        width: 600,
        height: 600,
        background: "radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 60%)",
        pointerEvents: "none",
      }} />

      <div style={{
        maxWidth: 1100,
        margin: "0 auto",
        position: "relative",
        zIndex: 1,
        display: "grid",
        gridTemplateColumns: "1fr 1.2fr",
        gap: 60,
        alignItems: "center",
      }} className="sp-grid-2">

        {/* LEFT — Photo with 3D tilt */}
        <Tilt3D maxTilt={6} scale={1.02} glow={false}>
          <div className="glass-card depth-card" style={{
            borderRadius: 24,
            padding: 24,
            position: "relative",
            overflow: "hidden",
          }}>
            {/* Top gold accent */}
            <div style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 2,
              background: "linear-gradient(90deg, transparent, var(--gold), transparent)",
              filter: "drop-shadow(0 0 8px rgba(201,168,76,0.6))",
            }} />

            {/* Photo */}
            <div style={{
              position: "relative",
              borderRadius: 16,
              overflow: "hidden",
              aspectRatio: "3/4",
              background: "linear-gradient(135deg, var(--card) 0%, var(--card-2) 100%)",
            }}>
              {!imgError ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src="/founder/ankit-hero.jpg"
                  alt="Ankit Prajapati — Founder, Superperformance Stocks"
                  onError={() => setImgError(true)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center top",
                    filter: "contrast(1.05) brightness(0.98)",
                  }}
                />
              ) : (
                /* Placeholder until photo uploaded */
                <div style={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                  gap: 12,
                  color: "var(--grey-2)",
                  fontFamily: "var(--font-bc)",
                  fontSize: "0.9rem",
                  letterSpacing: "1px",
                }}>
                  <div style={{ fontSize: "3rem", opacity: 0.4 }}>👤</div>
                  <div>Founder photo loading...</div>
                </div>
              )}

              {/* Gold border overlay */}
              <div style={{
                position: "absolute",
                inset: 0,
                border: "1px solid rgba(201,168,76,0.3)",
                borderRadius: 16,
                pointerEvents: "none",
              }} />
            </div>

            {/* Caption strip */}
            <div style={{
              marginTop: 18,
              padding: "12px 16px",
              background: "rgba(201,168,76,0.06)",
              border: "1px solid rgba(201,168,76,0.18)",
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              flexWrap: "wrap",
            }}>
              <div>
                <div style={{
                  fontFamily: "var(--font-bebas)",
                  fontSize: "1.4rem",
                  letterSpacing: 1,
                  color: "#fff",
                  lineHeight: 1,
                }}>Ankit Prajapati</div>
                <div style={{
                  fontSize: "0.7rem",
                  color: "var(--gold)",
                  fontFamily: "var(--font-bc)",
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  fontWeight: 700,
                  marginTop: 4,
                }}>Founder · Superperformance Stocks</div>
              </div>
              <div style={{
                display: "flex",
                gap: 8,
                flexWrap: "wrap",
              }}>
                {["NISM Derivatives", "Currency", "SORM"].map(c => (
                  <span key={c} style={{
                    fontSize: "0.62rem",
                    fontFamily: "var(--font-bc)",
                    fontWeight: 700,
                    color: "var(--gold)",
                    letterSpacing: "1px",
                    padding: "3px 8px",
                    border: "1px solid rgba(201,168,76,0.3)",
                    borderRadius: 4,
                    textTransform: "uppercase",
                  }}>{c}</span>
                ))}
              </div>
            </div>
          </div>
        </Tilt3D>

        {/* RIGHT — Story */}
        <div className="reveal">
          <div className="section-label">The Founder</div>
          <h2 style={{
            fontSize: "clamp(2rem,4.5vw,3.6rem)",
            lineHeight: 1,
            marginBottom: 24,
          }}>
            I Lost <span className="shimmer-text">₹11 Lakhs</span><br />
            Before I Found <span style={{ color: "var(--gold)" }}>The Method</span>
          </h2>

          <div style={{ fontSize: "1rem", color: "var(--grey)", lineHeight: 1.85, marginBottom: 24 }}>
            <p style={{ marginBottom: 16 }}>
              I started trading at 18, in the second year of college. Like every Indian beginner,
              I chased options. Margin. Leverage. Tips. Adrenaline.
            </p>
            <p style={{ marginBottom: 16 }}>
              For a while it worked. <strong style={{ color: "#fff" }}>MTAR, BSE Ltd, Quick Heal</strong> —
              I caught 50% to 70% moves. I thought I had it figured out.
            </p>
            <p style={{ marginBottom: 16, color: "#fff", fontWeight: 500 }}>
              Then in one stretch of options trades, I lost <strong style={{ color: "var(--gold)" }}>₹11 Lakhs</strong>.
              Everything. Gone.
            </p>
            <p style={{ marginBottom: 16 }}>
              I opened my trading journal. Read every entry. The truth was brutal —
              I had no system. No edge. No risk control. I was gambling with charts.
            </p>
            <p style={{ marginBottom: 16 }}>
              That night I found Mark Minervini&apos;s book. Then William O&apos;Neil. Then Jesse Livermore.
              They had ONE thing in common — they traded <strong style={{ color: "#fff" }}>cash equities,
              breakouts, compression patterns</strong>, and they treated risk like religion.
            </p>
            <p style={{ marginBottom: 16 }}>
              I stopped options completely. Switched to cash and futures.
              Learned position sizing. Learned to lose 1-2% instead of 50%.
              Today I run a tight, rule-based book — <strong style={{ color: "#fff" }}>small fixed losses, disciplined position sizing, and the patience to let winners run</strong>
              — the math that compounds for a lifetime.
            </p>
            <p style={{ color: "var(--gold)", fontStyle: "italic", borderLeft: "2px solid var(--gold)", paddingLeft: 16, marginTop: 24 }}>
              I built Superperformance Stocks because no Indian platform teaches
              this disciplined, rule-based method to retail traders in their own language.
              I am here to make sure you never lose ₹11 Lakhs to learn what I learned.
            </p>
          </div>

          {/* Stats strip */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 16,
            marginTop: 32,
            paddingTop: 24,
            borderTop: "1px solid var(--border)",
          }}>
            {[
              { num: "7+", label: "Years Trading", sub: "Since 2018" },
              { num: "CA", label: "Chartered Accountant", sub: "Real fundamentals edge" },
              { num: "3", label: "NISM Certs", sub: "Derivatives · Currency · SORM" },
            ].map((s, i) => (
              <div key={i}>
                <div style={{
                  fontFamily: "var(--font-bebas)",
                  fontSize: "2rem",
                  color: "var(--gold)",
                  letterSpacing: 1,
                  lineHeight: 1,
                }}>{s.num}</div>
                <div style={{
                  fontFamily: "var(--font-bc)",
                  fontSize: "0.75rem",
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  fontWeight: 700,
                  color: "#fff",
                  marginTop: 6,
                }}>{s.label}</div>
                <div style={{ fontSize: "0.72rem", color: "var(--grey-2)", marginTop: 2 }}>{s.sub}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

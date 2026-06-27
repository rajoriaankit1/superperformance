"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Stats — Minimal Noomo-style strip. One huge statement, four metric callouts.
 * Much more whitespace than before. Premium feel.
 */
export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setVisible(true); }),
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={sectionRef} style={{
      background: "var(--dark)",
      borderTop: "1px solid var(--border)",
      borderBottom: "1px solid var(--border)",
      padding: "120px 5%",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background atmosphere */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: 1000,
        height: 500,
        background: "radial-gradient(ellipse, rgba(201,168,76,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{
        maxWidth: 1200,
        margin: "0 auto",
        position: "relative",
        zIndex: 1,
      }}>
        {/* HUGE statement */}
        <div style={{
          textAlign: "center",
          marginBottom: 100,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "all 0.8s cubic-bezier(0.25,1,0.5,1)",
        }}>
          <div style={{
            fontFamily: "var(--font-bc)",
            fontSize: "0.78rem",
            color: "var(--gold)",
            letterSpacing: "3px",
            textTransform: "uppercase",
            fontWeight: 700,
            marginBottom: 28,
          }}>
            The Reality of Indian Markets
          </div>
          <h2 style={{
            fontFamily: "var(--font-bebas)",
            fontSize: "clamp(2.4rem, 6vw, 5.5rem)",
            color: "#fff",
            lineHeight: 0.95,
            letterSpacing: 1,
            maxWidth: 1000,
            margin: "0 auto",
          }}>
            12 Crore Indians Invest.<br />
            <span className="shimmer-text">9 Out Of 10 Lose Money.</span>
          </h2>
          <p style={{
            fontSize: "1.1rem",
            color: "var(--grey)",
            maxWidth: 620,
            margin: "32px auto 0",
            lineHeight: 1.75,
          }}>
            Not because the market is unfair.<br />
            Because <strong style={{ color: "#fff" }}>nobody taught them a real system.</strong>
          </p>
        </div>

        {/* Four big metrics */}
        <div className="sp-grid-4" style={{
          gap: 0,
          borderTop: "1px solid var(--border)",
        }}>
          {[
            { num: "12.2 Cr+", label: "Demat accounts in India", sub: "Most without a method" },
            { num: "₹0", label: "To start learning", sub: "Modules 1 & 2 free" },
            { num: "100", label: "Years of method", sub: "Tested across decades of market history" },
            { num: "NSE+BSE", label: "Indian markets only", sub: "Built for our market" },
          ].map((s, i) => (
            <div key={i} style={{
              padding: "44px 32px",
              borderRight: i < 3 ? "1px solid var(--border)" : "none",
              borderBottom: "1px solid var(--border)",
              textAlign: "left",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(40px)",
              transition: `all 0.7s cubic-bezier(0.25,1,0.5,1) ${0.1 + i * 0.08}s`,
              position: "relative",
            }}>
              <div style={{
                fontFamily: "var(--font-bebas)",
                fontSize: "clamp(2.4rem, 4vw, 3.4rem)",
                color: "var(--gold)",
                lineHeight: 1,
                letterSpacing: 1,
                marginBottom: 16,
              }}>{s.num}</div>
              <div style={{
                fontFamily: "var(--font-bc)",
                fontSize: "0.8rem",
                color: "#fff",
                letterSpacing: "2px",
                textTransform: "uppercase",
                fontWeight: 700,
                marginBottom: 6,
              }}>{s.label}</div>
              <div style={{
                fontSize: "0.78rem",
                color: "var(--grey-2)",
                lineHeight: 1.5,
              }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

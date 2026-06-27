import Link from "next/link";
import { ReactNode } from "react";

/**
 * LegalPage — shared on-brand wrapper for all legal/policy pages
 * (/disclaimer, /terms, /privacy, /refund, /contact).
 * Keeps typography + business identity consistent across every page.
 */
export default function LegalPage({
  title,
  updated = "27 June 2026",
  children,
}: {
  title: string;
  updated?: string;
  children: ReactNode;
}) {
  const legalNav = [
    { label: "Disclaimer", href: "/disclaimer" },
    { label: "Terms", href: "/terms" },
    { label: "Privacy", href: "/privacy" },
    { label: "Refund", href: "/refund" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <main style={{ background: "var(--obsidian)", minHeight: "100vh", color: "var(--warm-white)" }}>
      <style>{`
        .legal-prose h2 { font-family: var(--font-serif); font-weight: 400; font-size: 1.4rem; color: var(--warm-white); margin: 40px 0 14px; letter-spacing: -0.01em; }
        .legal-prose h3 { font-family: var(--font-body); font-weight: 600; font-size: 1.02rem; color: var(--warm-white); margin: 26px 0 10px; }
        .legal-prose p, .legal-prose li { font-family: var(--font-body); font-size: 0.95rem; color: var(--grey); line-height: 1.75; }
        .legal-prose p { margin-bottom: 14px; }
        .legal-prose ul { margin: 0 0 16px 0; padding-left: 22px; display: flex; flex-direction: column; gap: 8px; }
        .legal-prose strong { color: var(--warm-white); font-weight: 600; }
        .legal-prose a { color: var(--gold); text-decoration: none; }
        .legal-prose a:hover { text-decoration: underline; }
        .legal-prose .note { font-size: 0.82rem; color: var(--grey-2); font-family: var(--font-mono); border-left: 2px solid var(--border-2); padding-left: 14px; margin: 18px 0; }
      `}</style>

      {/* Slim top bar */}
      <div style={{
        borderBottom: "1px solid var(--border)",
        padding: "20px 5%",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        position: "sticky", top: 0, zIndex: 10,
        background: "rgba(7,8,9,0.85)", backdropFilter: "blur(12px)",
      }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <span style={{
            width: 30, height: 30, borderRadius: 7, background: "var(--grad-cta)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 600,
            color: "#0a0a0a", fontSize: "1rem",
          }}>S</span>
          <span style={{ fontFamily: "var(--font-serif)", fontSize: "1.15rem", color: "var(--warm-white)" }}>
            Super Performance<span style={{ color: "var(--gold)", fontStyle: "italic" }}> Stocks</span>
          </span>
        </Link>
        <Link href="/" style={{
          fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--grey)",
          textDecoration: "none", letterSpacing: "0.05em",
        }}>← Back to home</Link>
      </div>

      <div style={{ maxWidth: 820, margin: "0 auto", padding: "64px 5% 80px" }}>
        <div style={{
          fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--gold)",
          letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: 16,
        }}>Super Performance Stocks · Legal</div>

        <h1 style={{
          fontFamily: "var(--font-serif)", fontWeight: 400,
          fontSize: "clamp(2rem, 4vw, 2.8rem)", lineHeight: 1.05,
          letterSpacing: "-0.02em", marginBottom: 12,
        }}>{title}</h1>

        <p style={{
          fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: "var(--grey-2)",
          letterSpacing: "0.05em", marginBottom: 40,
        }}>Last updated: {updated}</p>

        <div className="legal-prose">{children}</div>

        {/* Standing disclaimer on every legal page */}
        <div style={{
          marginTop: 48, padding: "18px 22px", borderRadius: 12,
          border: "1px solid var(--border)", background: "var(--panel)",
        }}>
          <p style={{ fontSize: "0.8rem", color: "var(--grey)", lineHeight: 1.7, fontFamily: "var(--font-body)" }}>
            <strong style={{ color: "var(--gold)" }}>Education only.</strong> Super Performance Stocks is an
            education &amp; research platform and is <strong style={{ color: "var(--warm-white)" }}>NOT a SEBI-registered
            Investment Adviser or Research Analyst</strong>. Nothing here is investment advice or a buy/sell/hold
            recommendation. No tips, targets, model portfolios, or guaranteed returns. Markets carry risk; consult a
            SEBI-registered adviser before investing.
          </p>
        </div>

        {/* Cross-links */}
        <div style={{ marginTop: 32, display: "flex", gap: 18, flexWrap: "wrap" }}>
          {legalNav.map((l) => (
            <Link key={l.href} href={l.href} style={{
              fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: "var(--grey)",
              textDecoration: "none", letterSpacing: "0.05em",
            }}>{l.label}</Link>
          ))}
        </div>
      </div>
    </main>
  );
}

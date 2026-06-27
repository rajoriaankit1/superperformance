"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

const links = [
  { label: "Method", href: "#method" },
  { label: "Screener", href: "#screener" },
  { label: "Risk Tool", href: "#risk-calc" },
  { label: "Membership", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { data: session } = useSession();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const navStyle: React.CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 5%",
    height: 68,
    background: scrolled ? "rgba(7,8,9,0.85)" : "rgba(7,8,9,0.5)",
    backdropFilter: "blur(24px) saturate(140%)",
    WebkitBackdropFilter: "blur(24px) saturate(140%)",
    borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
    transition: "all 0.4s cubic-bezier(0.25,1,0.5,1)",
  };

  return (
    <>
      <nav style={navStyle}>
        {/* Logo */}
        <Link href="/" style={{
          textDecoration: "none",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}>
          <span style={{
            width: 28,
            height: 28,
            borderRadius: 7,
            background: "var(--grad-cta)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "var(--font-serif)",
            fontStyle: "italic",
            fontWeight: 600,
            color: "#0a0a0a",
            fontSize: "1rem",
          }}>S</span>
          <span style={{
            fontFamily: "var(--font-serif)",
            fontSize: "1.2rem",
            color: "var(--warm-white)",
            fontWeight: 400,
            letterSpacing: "-0.01em",
          }}>
            Super Performance
            <span style={{ color: "var(--gold)", fontStyle: "italic" }}> Stocks</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hide-mobile" style={{
          display: "flex",
          gap: 32,
          listStyle: "none",
          alignItems: "center",
        }}>
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} style={{
                color: "var(--grey)",
                textDecoration: "none",
                fontFamily: "var(--font-body)",
                fontWeight: 500,
                fontSize: "0.85rem",
                letterSpacing: "0.02em",
                transition: "color 0.2s",
              }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--warm-white)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--grey)")}
              >{l.label}</a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {session ? (
            <>
              <Link href="/dashboard" style={{
                fontFamily: "var(--font-body)",
                fontWeight: 500,
                fontSize: "0.82rem",
                color: "var(--grey)",
                textDecoration: "none",
                padding: "8px 16px",
                border: "1px solid var(--border)",
                borderRadius: 999,
                transition: "all 0.2s",
              }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--gold)";
                  (e.currentTarget as HTMLAnchorElement).style.color = "var(--gold)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--border)";
                  (e.currentTarget as HTMLAnchorElement).style.color = "var(--grey)";
                }}
              >Dashboard</Link>
              <button onClick={() => signOut({ callbackUrl: "/" })} style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "var(--grey)",
                fontFamily: "var(--font-body)",
                fontWeight: 500,
                fontSize: "0.82rem",
              }}>Sign Out</button>
            </>
          ) : (
            <>
              <Link href="/login" className="hide-mobile" style={{
                fontFamily: "var(--font-body)",
                fontWeight: 500,
                fontSize: "0.85rem",
                color: "var(--grey)",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--warm-white)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--grey)")}
              >Login</Link>
              <a href="#pricing" className="cta-grad" style={{ padding: "10px 22px", fontSize: "0.82rem" }}>
                Join the Desk
              </a>
            </>
          )}

          {/* Hamburger */}
          <button onClick={() => setOpen(!open)} style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "none",
            flexDirection: "column",
            gap: 5,
            padding: 4,
          }} id="hamburger">
            <span style={{ display: "block", width: 22, height: 2, background: open ? "var(--gold)" : "var(--warm-white)", borderRadius: 2 }} />
            <span style={{ display: "block", width: 16, height: 2, background: open ? "var(--gold)" : "var(--warm-white)", borderRadius: 2 }} />
            <span style={{ display: "block", width: 22, height: 2, background: open ? "var(--gold)" : "var(--warm-white)", borderRadius: 2 }} />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <div style={{
          position: "fixed",
          top: 68,
          left: 0,
          right: 0,
          zIndex: 999,
          background: "rgba(7,8,9,0.98)",
          borderBottom: "1px solid var(--border)",
          padding: "8px 5% 24px",
          backdropFilter: "blur(24px)",
        }}>
          {links.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} style={{
              display: "block",
              color: "var(--grey)",
              textDecoration: "none",
              fontFamily: "var(--font-body)",
              fontWeight: 500,
              fontSize: "0.95rem",
              padding: "16px 0",
              borderBottom: "1px solid var(--border)",
            }}>{l.label}</a>
          ))}
          <a href="#pricing" className="cta-grad" style={{
            display: "flex",
            justifyContent: "center",
            marginTop: 16,
          }} onClick={() => setOpen(false)}>
            Join the Desk
          </a>
        </div>
      )}

      <style>{`
        #hamburger { display: none; }
        @media (max-width: 900px) { #hamburger { display: flex !important; } }
      `}</style>
    </>
  );
}

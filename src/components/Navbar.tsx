"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

const links = [
  { label: "Learn", href: "#learn" },
  { label: "Screener", href: "#screener" },
  { label: "Watchlist", href: "#watchlist" },
  { label: "Pricing", href: "#pricing" },
  { label: "Community", href: "#community" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { data: session } = useSession();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 5%", height: "70px",
          background: scrolled ? "rgba(8,13,26,0.98)" : "rgba(8,13,26,0.85)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid var(--border)",
          boxShadow: scrolled ? "0 4px 40px rgba(0,0,0,0.4)" : "none",
          transition: "all 0.3s ease",
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <div style={{
            width: 38, height: 38, background: "var(--gold)", borderRadius: 9,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "var(--font-space)", fontWeight: 800, fontSize: "1.1rem", color: "#000",
          }}>SP</div>
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
            <span style={{ fontFamily: "var(--font-space)", fontWeight: 700, fontSize: "0.95rem", color: "#fff" }}>
              SuperPerformance
            </span>
            <span style={{ fontSize: "0.62rem", color: "var(--gold)", letterSpacing: "2.5px", textTransform: "uppercase", fontWeight: 600 }}>
              India
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <ul style={{ display: "flex", alignItems: "center", gap: 32, listStyle: "none", margin: 0 }}
          className="hidden md:flex">
          {links.map(l => (
            <li key={l.label}>
              <a href={l.href} style={{
                color: "var(--grey-1)", textDecoration: "none", fontSize: "0.88rem",
                fontWeight: 500, transition: "color 0.2s",
              }}
                onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--grey-1)")}
              >{l.label}</a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{
            background: "rgba(240,165,0,0.12)", border: "1px solid var(--gold)",
            color: "var(--gold)", fontSize: "0.68rem", fontWeight: 700,
            padding: "3px 9px", borderRadius: 4, letterSpacing: "1px",
          }} className="hidden md:inline">INDIA</span>

          {session ? (
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Link href="/dashboard" style={{
                background: "var(--card)", border: "1px solid var(--border)",
                color: "var(--grey-1)", fontFamily: "var(--font-space)",
                fontWeight: 600, fontSize: "0.85rem", padding: "9px 18px",
                borderRadius: 8, textDecoration: "none",
              }}>Dashboard</Link>
              <button onClick={() => signOut({ callbackUrl: "/" })} style={{
                background: "transparent", border: "1.5px solid var(--border-2)",
                color: "var(--grey-1)", fontFamily: "var(--font-space)",
                fontWeight: 600, fontSize: "0.85rem", padding: "8px 18px",
                borderRadius: 8, cursor: "pointer",
              }}>Sign Out</button>
            </div>
          ) : (
            <div style={{ display: "flex", gap: 8 }}>
              <Link href="/login" style={{
                background: "transparent", border: "1.5px solid var(--border-2)",
                color: "#fff", fontFamily: "var(--font-space)",
                fontWeight: 600, fontSize: "0.88rem", padding: "9px 18px",
                borderRadius: 8, textDecoration: "none",
              }}>Login</Link>
              <a href="#pricing" style={{
                background: "var(--gold)", color: "#000", fontFamily: "var(--font-space)",
                fontWeight: 700, fontSize: "0.88rem", padding: "10px 20px",
                borderRadius: 8, textDecoration: "none", transition: "all 0.2s",
                display: "inline-block",
              }}
                onMouseEnter={e => { e.currentTarget.style.background = "var(--gold-2)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "var(--gold)"; }}
              >Start Free</a>
            </div>
          )}

          {/* Hamburger */}
          <button onClick={() => setOpen(!open)} className="md:hidden"
            style={{ background: "none", border: "none", cursor: "pointer", padding: 4, display: "flex", flexDirection: "column", gap: 5 }}>
            {[0, 1, 2].map(i => (
              <span key={i} style={{ display: "block", width: 22, height: 2, background: "#fff", borderRadius: 2 }} />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile Nav */}
      {open && (
        <div style={{
          position: "fixed", top: 70, left: 0, right: 0, zIndex: 999,
          background: "var(--navy-2)", borderBottom: "1px solid var(--border)",
          padding: "20px 5%", display: "flex", flexDirection: "column", gap: 0,
        }}>
          {links.map(l => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} style={{
              color: "var(--grey-1)", textDecoration: "none", fontSize: "1rem",
              padding: "14px 0", borderBottom: "1px solid var(--border)",
            }}>{l.label}</a>
          ))}
          <a href="#pricing" style={{
            marginTop: 16, background: "var(--gold)", color: "#000",
            fontWeight: 700, padding: "12px 0", borderRadius: 8,
            textDecoration: "none", textAlign: "center",
          }}>Start Free Trial</a>
        </div>
      )}
    </>
  );
}

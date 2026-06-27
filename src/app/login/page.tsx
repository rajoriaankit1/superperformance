"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Mode = "login" | "register";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode]         = useState<Mode>("login");
  const [name, setName]         = useState("");
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);

  const cardStyle: React.CSSProperties = {
    minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
    background: "var(--navy)", padding: "20px",
    backgroundImage: "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(240,165,0,0.05) 0%, transparent 70%)",
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setLoading(true);

    try {
      if (mode === "register") {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });
        const data = await res.json();
        if (!res.ok) { setError(data.error); setLoading(false); return; }
      }

      const result = await signIn("credentials", {
        email, password, redirect: false,
      });

      if (result?.error) {
        setError("Invalid email or password. Please try again.");
        setLoading(false);
      } else {
        router.push("/dashboard");
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setLoading(true);
    await signIn("google", { callbackUrl: "/dashboard" });
  }

  return (
    <div style={cardStyle}>
      <div style={{ width: "100%", maxWidth: 440 }}>

        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", justifyContent: "center", marginBottom: 36 }}>
          <div style={{ width: 40, height: 40, background: "var(--gold)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-space)", fontWeight: 800, fontSize: "1.1rem", color: "#000" }}>SP</div>
          <div>
            <div style={{ fontFamily: "var(--font-space)", fontWeight: 700, fontSize: "1rem", color: "#fff" }}>SuperPerformance</div>
            <div style={{ fontSize: "0.62rem", color: "var(--gold)", letterSpacing: "2px", textTransform: "uppercase" }}>India</div>
          </div>
        </Link>

        {/* Card */}
        <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 18, padding: "36px 32px", boxShadow: "0 40px 80px rgba(0,0,0,0.5)" }}>

          {/* Top gold line */}
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", top: -36, left: -32, right: -32, height: 1, background: "linear-gradient(90deg, transparent, var(--gold), transparent)", opacity: 0.5 }} />
          </div>

          <h1 style={{ fontFamily: "var(--font-space)", fontSize: "1.5rem", fontWeight: 800, marginBottom: 6, textAlign: "center" }}>
            {mode === "login" ? "Welcome Back" : "Create Account"}
          </h1>
          <p style={{ fontSize: "0.85rem", color: "var(--grey-1)", textAlign: "center", marginBottom: 28 }}>
            {mode === "login" ? "Sign in to access your case studies and learning tools" : "Start your free trial — no credit card needed"}
          </p>

          {/* Google Button */}
          <button onClick={handleGoogle} disabled={loading} style={{
            width: "100%", display: "flex", alignItems: "center", justifyContent: "center",
            gap: 12, background: "#fff", color: "#111", border: "none",
            borderRadius: 9, padding: "12px 0", fontWeight: 700, fontSize: "0.92rem",
            cursor: loading ? "not-allowed" : "pointer", marginBottom: 20, transition: "all 0.2s",
            opacity: loading ? 0.7 : 1,
          }}
            onMouseEnter={e => { if (!loading) e.currentTarget.style.background = "#f0f0f0"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#fff"; }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18">
              <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
              <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/>
              <path d="M3.964 10.706A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.038l3.007-2.332z" fill="#FBBC05"/>
              <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.962L3.964 7.294C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
            <span style={{ fontSize: "0.75rem", color: "var(--grey-2)" }}>or with email</span>
            <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {mode === "register" && (
              <div>
                <label style={{ fontSize: "0.8rem", color: "var(--grey-1)", display: "block", marginBottom: 6 }}>Full Name</label>
                <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Rahul Sharma" required
                  style={{ width: "100%", background: "var(--navy-3)", border: "1px solid var(--border)", borderRadius: 8, padding: "11px 14px", color: "#fff", fontSize: "0.9rem", outline: "none" }}
                  onFocus={e => { e.currentTarget.style.borderColor = "var(--gold)"; }}
                  onBlur={e => { e.currentTarget.style.borderColor = "var(--border)"; }}
                />
              </div>
            )}

            <div>
              <label style={{ fontSize: "0.8rem", color: "var(--grey-1)", display: "block", marginBottom: 6 }}>Email Address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required
                style={{ width: "100%", background: "var(--navy-3)", border: "1px solid var(--border)", borderRadius: 8, padding: "11px 14px", color: "#fff", fontSize: "0.9rem", outline: "none" }}
                onFocus={e => { e.currentTarget.style.borderColor = "var(--gold)"; }}
                onBlur={e => { e.currentTarget.style.borderColor = "var(--border)"; }}
              />
            </div>

            <div>
              <label style={{ fontSize: "0.8rem", color: "var(--grey-1)", display: "block", marginBottom: 6 }}>Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder={mode === "register" ? "Min. 8 characters" : "Your password"} required
                style={{ width: "100%", background: "var(--navy-3)", border: "1px solid var(--border)", borderRadius: 8, padding: "11px 14px", color: "#fff", fontSize: "0.9rem", outline: "none" }}
                onFocus={e => { e.currentTarget.style.borderColor = "var(--gold)"; }}
                onBlur={e => { e.currentTarget.style.borderColor = "var(--border)"; }}
              />
            </div>

            {error && (
              <div style={{ background: "rgba(255,77,106,0.1)", border: "1px solid rgba(255,77,106,0.3)", color: "#FF4D6A", fontSize: "0.82rem", padding: "10px 14px", borderRadius: 8 }}>
                {error}
              </div>
            )}

            <button type="submit" disabled={loading} style={{
              width: "100%", background: "var(--gold)", color: "#000",
              fontFamily: "var(--font-space)", fontWeight: 700, fontSize: "0.95rem",
              padding: "13px 0", borderRadius: 9, border: "none",
              cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.7 : 1,
              transition: "all 0.2s", marginTop: 4,
            }}
              onMouseEnter={e => { if (!loading) e.currentTarget.style.background = "var(--gold-2)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "var(--gold)"; }}
            >
              {loading ? "Please wait..." : mode === "login" ? "Sign In →" : "Create Account →"}
            </button>
          </form>

          {/* Toggle */}
          <p style={{ textAlign: "center", marginTop: 22, fontSize: "0.85rem", color: "var(--grey-2)" }}>
            {mode === "login" ? "Don't have an account? " : "Already have an account? "}
            <button onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}
              style={{ background: "none", border: "none", color: "var(--gold)", fontWeight: 700, cursor: "pointer", fontSize: "0.85rem" }}>
              {mode === "login" ? "Register Free" : "Sign In"}
            </button>
          </p>
        </div>

        <p style={{ textAlign: "center", marginTop: 20, fontSize: "0.75rem", color: "var(--grey-2)" }}>
          By continuing you agree to our{" "}
          <Link href="#" style={{ color: "var(--grey-1)" }}>Terms</Link> &amp;{" "}
          <Link href="#" style={{ color: "var(--grey-1)" }}>Privacy Policy</Link>
        </p>
      </div>
    </div>
  );
}

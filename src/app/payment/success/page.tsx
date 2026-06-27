"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

function SuccessContent() {
  const params = useSearchParams();
  const router = useRouter();
  const plan   = params.get("plan") || "momentum";
  const [count, setCount] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount(c => {
        if (c <= 1) { clearInterval(timer); router.push("/dashboard"); }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [router]);

  const planLabel = plan === "champion" ? "Mastery" : "Premium";
  const planPrice = plan === "champion" ? "₹9,999 (Lifetime)" : "₹1,499/month";

  return (
    <div style={{
      maxWidth: 520, width: "100%", textAlign: "center",
      background: "var(--card)", border: "1px solid var(--border)",
      borderRadius: 20, padding: "52px 40px",
      boxShadow: "0 40px 80px rgba(0,0,0,0.5)",
      position: "relative", overflow: "hidden",
    }}>
      {/* Top gold line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 2,
        background: "linear-gradient(90deg, transparent, var(--gold), transparent)",
      }} />

      {/* Success icon */}
      <div style={{
        width: 72, height: 72, borderRadius: "50%", margin: "0 auto 24px",
        background: "rgba(61,186,126,0.12)", border: "2px solid rgba(61,186,126,0.4)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "2rem",
      }}>✅</div>

      <h1 style={{
        fontFamily: "var(--font-bebas)", fontSize: "2.6rem", letterSpacing: 2,
        color: "#fff", marginBottom: 10, lineHeight: 1,
      }}>Payment Successful!</h1>

      <p style={{ fontSize: "1rem", color: "var(--grey)", marginBottom: 28, lineHeight: 1.7 }}>
        Welcome to the{" "}
        <strong style={{ color: "var(--gold)" }}>{planLabel} Plan</strong>.
        Your account is being upgraded — it may take up to 60 seconds to reflect.
      </p>

      {/* Plan summary */}
      <div style={{
        background: "var(--dark-2)", border: "1px solid var(--border)",
        borderRadius: 12, padding: "20px 24px", marginBottom: 28, textAlign: "left",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
          <span style={{ fontSize: "0.82rem", color: "var(--grey-2)" }}>Plan</span>
          <span style={{ fontSize: "0.88rem", fontWeight: 700, color: "#fff" }}>{planLabel}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
          <span style={{ fontSize: "0.82rem", color: "var(--grey-2)" }}>Amount</span>
          <span style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--gold)" }}>{planPrice}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: "0.82rem", color: "var(--grey-2)" }}>Status</span>
          <span style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--green)" }}>✓ Confirmed</span>
        </div>
      </div>

      <p style={{ fontSize: "0.8rem", color: "var(--grey-2)", marginBottom: 24 }}>
        Redirecting to dashboard in{" "}
        <strong style={{ color: "var(--gold)" }}>{count}s</strong>…
      </p>

      <Link href="/dashboard" style={{
        display: "block", background: "var(--gold)", color: "#000",
        fontFamily: "var(--font-bc)", fontWeight: 700, fontSize: "0.95rem",
        letterSpacing: "1px", textTransform: "uppercase",
        padding: "14px 0", borderRadius: 8, textDecoration: "none",
        transition: "background 0.2s",
      }}
        onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "var(--gold-2)"; }}
        onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "var(--gold)"; }}
      >
        Go to Dashboard →
      </Link>

      <p style={{ marginTop: 16, fontSize: "0.75rem", color: "var(--grey-2)" }}>
        A receipt has been sent to your registered email. Need help?{" "}
        <a href="mailto:support@superperformancestocks.com" style={{ color: "var(--gold)", textDecoration: "none" }}>
          Contact us
        </a>
      </p>
    </div>
  );
}

export default function PaymentSuccess() {
  return (
    <main style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "var(--dark)", padding: "40px 5%",
    }}>
      <Suspense fallback={
        <div style={{ color: "var(--grey)", fontFamily: "var(--font-bc)", fontSize: "1rem" }}>
          Loading…
        </div>
      }>
        <SuccessContent />
      </Suspense>
    </main>
  );
}

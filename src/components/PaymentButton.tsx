"use client";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

interface Props {
  plan: "momentum" | "champion";
  label: string;
  featured?: boolean;
}

export default function PaymentButton({ plan, label, featured }: Props) {
  const { data: session } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [consent, setConsent] = useState(false);
  const [msg, setMsg] = useState("");

  async function handlePayment() {
    if (!session) { router.push("/login"); return; }
    if (!consent) {
      setMsg("Please tick the acknowledgement below to continue.");
      return;
    }
    setLoading(true);
    setMsg("");

    try {
      const res = await fetch("/api/payment/instamojo-create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan, consent: true }),
      });
      const data = await res.json();

      // Account pending Instamojo approval
      if (data.pending) {
        setMsg("🕐 Payments activating — join our waitlist on WhatsApp: +91 72089 51266");
        setLoading(false);
        return;
      }

      if (!res.ok || !data.paymentUrl) {
        setMsg(data.error || "Could not create payment. Please try again.");
        setLoading(false);
        return;
      }

      // Redirect to Instamojo payment page
      window.location.href = data.paymentUrl;
    } catch {
      setMsg("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div>
      {/* SEBI education-only consent — required before any paid purchase */}
      <label style={{
        display: "flex", alignItems: "flex-start", gap: 9, marginBottom: 12,
        cursor: "pointer", userSelect: "none",
      }}>
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          style={{ marginTop: 3, accentColor: "var(--gold)", width: 15, height: 15, flexShrink: 0, cursor: "pointer" }}
        />
        <span style={{
          fontSize: "0.72rem", lineHeight: 1.5, color: "var(--grey)", fontFamily: "var(--font-body)",
        }}>
          I understand Super Performance Stocks is an <strong style={{ color: "var(--warm-white)", fontWeight: 600 }}>education
          platform</strong>, not a SEBI-registered adviser, and provides no investment advice, tips, or guaranteed returns.
        </span>
      </label>

      <button
        onClick={handlePayment}
        disabled={loading || !consent}
        aria-disabled={loading || !consent}
        style={{
          display: "block", width: "100%", textAlign: "center",
          background: featured ? "var(--gold)" : "transparent",
          color: featured ? "#000" : "#fff",
          border: featured ? "none" : "1.5px solid var(--border-2)",
          fontFamily: "var(--font-bc)", fontWeight: 700, fontSize: "0.92rem",
          letterSpacing: "1px", textTransform: "uppercase",
          padding: "13px 0", borderRadius: 8,
          cursor: loading || !consent ? "not-allowed" : "pointer",
          transition: "all 0.2s", opacity: loading || !consent ? 0.55 : 1,
        }}
        onMouseEnter={e => {
          if (loading || !consent) return;
          if (featured) {
            e.currentTarget.style.background = "var(--gold-2)";
            e.currentTarget.style.transform = "translateY(-1px)";
          } else {
            e.currentTarget.style.borderColor = "var(--gold)";
            e.currentTarget.style.color = "var(--gold)";
          }
        }}
        onMouseLeave={e => {
          if (featured) {
            e.currentTarget.style.background = "var(--gold)";
            e.currentTarget.style.transform = "translateY(0)";
          } else {
            e.currentTarget.style.borderColor = "var(--border-2)";
            e.currentTarget.style.color = "#fff";
          }
        }}
      >
        {loading ? "Redirecting..." : label}
      </button>
      {msg && (
        <p style={{
          fontSize: "0.78rem", textAlign: "center", marginTop: 8,
          color: msg.startsWith("🕐") ? "var(--gold)" : "var(--red)",
          lineHeight: 1.5,
        }}>{msg}</p>
      )}
    </div>
  );
}

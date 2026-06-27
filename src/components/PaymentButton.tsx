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
  const [msg, setMsg] = useState("");

  async function handlePayment() {
    if (!session) { router.push("/login"); return; }
    setLoading(true);
    setMsg("");

    try {
      const res = await fetch("/api/payment/instamojo-create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const data = await res.json();

      // Account pending Instamojo approval
      if (data.pending) {
        setMsg("🕐 Payments activating — join our waitlist on WhatsApp: +91 98765 43210");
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
      <button
        onClick={handlePayment}
        disabled={loading}
        style={{
          display: "block", width: "100%", textAlign: "center",
          background: featured ? "var(--gold)" : "transparent",
          color: featured ? "#000" : "#fff",
          border: featured ? "none" : "1.5px solid var(--border-2)",
          fontFamily: "var(--font-bc)", fontWeight: 700, fontSize: "0.92rem",
          letterSpacing: "1px", textTransform: "uppercase",
          padding: "13px 0", borderRadius: 8,
          cursor: loading ? "not-allowed" : "pointer",
          transition: "all 0.2s", opacity: loading ? 0.75 : 1,
        }}
        onMouseEnter={e => {
          if (loading) return;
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

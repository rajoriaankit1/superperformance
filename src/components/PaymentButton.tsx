"use client";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: { name: string; email: string };
  theme: { color: string };
  handler: (response: RazorpayResponse) => void;
  modal: { ondismiss: () => void };
}

interface RazorpayInstance {
  open: () => void;
}

interface RazorpayResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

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

  async function loadRazorpay(): Promise<boolean> {
    return new Promise(resolve => {
      if (typeof window !== "undefined" && window.Razorpay) { resolve(true); return; }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  async function handlePayment() {
    if (!session) { router.push("/login"); return; }
    setLoading(true); setMsg("");

    const loaded = await loadRazorpay();
    if (!loaded) { setMsg("Payment system unavailable. Please try again."); setLoading(false); return; }

    try {
      // Create order
      const res = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const order = await res.json();
      if (!res.ok) { setMsg(order.error); setLoading(false); return; }

      // Open Razorpay modal
      const rzp = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: "INR",
        name: "SuperPerformance India",
        description: order.plan,
        order_id: order.orderId,
        prefill: { name: order.name, email: order.email },
        theme: { color: "#F0A500" },
        handler: async (response: RazorpayResponse) => {
          // Verify payment
          const verifyRes = await fetch("/api/payment/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpay_order_id:   response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature:  response.razorpay_signature,
              plan,
            }),
          });
          const verifyData = await verifyRes.json();
          if (verifyData.success) {
            setMsg("Payment successful! Redirecting to dashboard...");
            setTimeout(() => router.push("/dashboard"), 1500);
          } else {
            setMsg("Payment verification failed. Contact support.");
          }
          setLoading(false);
        },
        modal: { ondismiss: () => setLoading(false) },
      });
      rzp.open();
    } catch {
      setMsg("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div>
      <button onClick={handlePayment} disabled={loading} style={{
        display: "block", width: "100%", textAlign: "center",
        background: featured ? "var(--gold)" : "transparent",
        color: featured ? "#000" : "#fff",
        border: featured ? "none" : "1.5px solid var(--border-2)",
        fontFamily: "var(--font-space)", fontWeight: 700, fontSize: "0.9rem",
        padding: "13px 0", borderRadius: 9, cursor: loading ? "not-allowed" : "pointer",
        transition: "all 0.2s", opacity: loading ? 0.75 : 1,
      }}
        onMouseEnter={e => { if (!loading) { if (featured) { e.currentTarget.style.background = "var(--gold-2)"; } else { e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.color = "var(--gold)"; } } }}
        onMouseLeave={e => { if (featured) { e.currentTarget.style.background = "var(--gold)"; } else { e.currentTarget.style.borderColor = "var(--border-2)"; e.currentTarget.style.color = "#fff"; } }}
      >
        {loading ? "Processing..." : label}
      </button>
      {msg && (
        <p style={{ fontSize: "0.78rem", textAlign: "center", marginTop: 8, color: msg.includes("successful") ? "var(--green)" : "var(--red)" }}>
          {msg}
        </p>
      )}
    </div>
  );
}

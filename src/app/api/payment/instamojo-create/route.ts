import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";

const PLANS = {
  momentum: {
    purpose: "SuperPerformance Premium Plan – Monthly",
    amount: "1499",
  },
  champion: {
    purpose: "SuperPerformance Mastery Plan – Lifetime",
    amount: "9999",
  },
};

const INSTAMOJO_BASE =
  process.env.INSTAMOJO_ENV === "production"
    ? "https://www.instamojo.com/api/1.1"
    : "https://test.instamojo.com/api/1.1";

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const { plan } = await req.json();
    const planData = PLANS[plan as keyof typeof PLANS];
    if (!planData) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }

    const apiKey   = process.env.INSTAMOJO_API_KEY;
    const authToken = process.env.INSTAMOJO_AUTH_TOKEN;
    if (!apiKey || !authToken) {
      return NextResponse.json({ error: "Payment not configured" }, { status: 500 });
    }

    const siteUrl = process.env.NEXTAUTH_URL || "https://superperformancestocks.com";

    const body = new URLSearchParams({
      purpose:                 planData.purpose,
      amount:                  planData.amount,
      buyer_name:              session.user.name || "",
      email:                   session.user.email,
      redirect_url:            `${siteUrl}/payment/success?plan=${plan}`,
      webhook:                 `${siteUrl}/api/payment/instamojo-webhook`,
      allow_repeated_payments: "false",
      send_email:              "true",
      send_sms:                "false",
    });

    const response = await fetch(`${INSTAMOJO_BASE}/payment-requests/`, {
      method: "POST",
      headers: {
        "X-Api-Key":    apiKey,
        "X-Auth-Token": authToken,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: body.toString(),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      console.error("Instamojo error:", data);
      // Account pending approval — return a friendly pending message
      const msg = (data.message || "").toLowerCase();
      if (msg.includes("permission") || msg.includes("not allowed") || response.status === 403) {
        return NextResponse.json({ pending: true }, { status: 200 });
      }
      return NextResponse.json(
        { error: data.message || "Payment creation failed" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      paymentUrl:       data.payment_request.longurl,
      paymentRequestId: data.payment_request.id,
    });
  } catch (err) {
    console.error("instamojo-create error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// Lazy init so build doesn't fail without real keys
function getRazorpay() {
  return new Razorpay({
    key_id:     process.env.RAZORPAY_KEY_ID || "rzp_test_placeholder",
    key_secret: process.env.RAZORPAY_KEY_SECRET || "placeholder",
  });
}

const PLANS: Record<string, { amount: number; label: string }> = {
  momentum: { amount: 49900,  label: "Momentum Plan — ₹499/month" },
  champion: { amount: 199900, label: "Champion Plan — ₹1,999/month" },
};

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Please login first" }, { status: 401 });
    }

    const { plan } = await req.json();
    const planConfig = PLANS[plan];
    if (!planConfig) {
      return NextResponse.json({ error: "Invalid plan selected" }, { status: 400 });
    }

    // Create Razorpay order
    const razorpay = getRazorpay();
    const order = await razorpay.orders.create({
      amount:   planConfig.amount,
      currency: "INR",
      receipt:  `sp_${session.user.id}_${Date.now()}`,
      notes: {
        userId: session.user.id,
        plan,
        userEmail: session.user.email ?? "",
      },
    });

    // Save pending payment in DB
    await prisma.payment.create({
      data: {
        userId:          session.user.id,
        razorpayOrderId: order.id,
        plan,
        amount:          planConfig.amount,
        status:          "created",
      },
    });

    return NextResponse.json({
      orderId:  order.id,
      amount:   planConfig.amount,
      currency: "INR",
      keyId:    process.env.RAZORPAY_KEY_ID,
      name:     session.user.name ?? "Trader",
      email:    session.user.email ?? "",
      plan:     planConfig.label,
    });
  } catch (err) {
    console.error("Create order error:", err);
    return NextResponse.json({ error: "Payment initiation failed" }, { status: 500 });
  }
}

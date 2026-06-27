import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  try {
    const text = await req.text();
    const params = new URLSearchParams(text);

    const mac        = params.get("mac") || "";
    const status     = params.get("status") || "";
    const email      = params.get("buyer") || "";
    const purpose    = params.get("purpose") || "";
    const amount     = params.get("amount") || "";
    const paymentId  = params.get("payment_id") || "";

    // Verify MAC signature from Instamojo
    const salt = process.env.INSTAMOJO_SALT;
    if (salt) {
      const message = `|${paymentId}|${params.get("payment_request_id")}|${status}`;
      const expected = crypto
        .createHmac("sha1", salt)
        .update(message)
        .digest("hex");
      if (expected !== mac) {
        console.error("Instamojo webhook: invalid MAC signature");
        return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
      }
    }

    // Only process successful payments
    if (status !== "Credit") {
      return NextResponse.json({ received: true });
    }

    if (!email) {
      return NextResponse.json({ error: "No email" }, { status: 400 });
    }

    // Determine plan from purpose
    let plan = "free";
    if (purpose.toLowerCase().includes("premium")) plan = "momentum";
    if (purpose.toLowerCase().includes("mastery")) plan = "champion";

    // Determine plan expiry
    let planExpiry: Date | null = null;
    if (plan === "momentum") {
      planExpiry = new Date();
      planExpiry.setMonth(planExpiry.getMonth() + 1);
    }
    // champion/mastery = lifetime (no expiry)

    // Update user plan in DB
    await prisma.user.update({
      where: { email },
      data: {
        plan,
        planExpiry,
        updatedAt: new Date(),
      },
    });

    console.log(`✅ Instamojo webhook: upgraded ${email} to ${plan} (₹${amount}, payment ${paymentId})`);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("instamojo-webhook error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

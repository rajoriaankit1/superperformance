import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import PaymentButton from "@/components/PaymentButton";

export default async function Dashboard() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user) redirect("/login");

  const isPaid   = user.plan === "momentum" || user.plan === "champion";
  const isChamp  = user.plan === "champion";
  const expiry   = user.planExpiry ? new Date(user.planExpiry).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : null;

  const planColor = isChamp ? "var(--gold)" : isPaid ? "var(--green)" : "var(--grey-1)";
  const planLabel = isChamp ? "Champion" : isPaid ? "Momentum" : "Free";

  return (
    <div style={{ minHeight: "100vh", background: "var(--navy)", padding: "0" }}>
      {/* Top bar */}
      <div style={{ background: "var(--navy-2)", borderBottom: "1px solid var(--border)", padding: "16px 5%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <div style={{ width: 34, height: 34, background: "var(--gold)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-space)", fontWeight: 800, color: "#000" }}>SP</div>
          <span style={{ fontFamily: "var(--font-space)", fontWeight: 700 }}>SuperPerformance India</span>
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ fontSize: "0.82rem", color: "var(--grey-1)" }}>{user.email}</span>
          <Link href="/api/auth/signout" style={{ fontSize: "0.82rem", color: "var(--grey-2)", textDecoration: "none", background: "var(--card)", border: "1px solid var(--border)", padding: "6px 14px", borderRadius: 7 }}>Sign Out</Link>
        </div>
      </div>

      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "48px 5%" }}>

        {/* Welcome */}
        <div style={{ marginBottom: 36 }}>
          <h1 style={{ fontSize: "1.8rem", marginBottom: 8 }}>Welcome back, {user.name?.split(" ")[0] ?? "Trader"} 👋</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: "0.82rem", color: "var(--grey-1)" }}>Current Plan:</span>
            <span style={{ background: "rgba(240,165,0,0.1)", border: `1px solid ${planColor}`, color: planColor, fontSize: "0.72rem", fontWeight: 700, padding: "3px 10px", borderRadius: 6, letterSpacing: "1px", textTransform: "uppercase" }}>{planLabel}</span>
            {expiry && <span style={{ fontSize: "0.78rem", color: "var(--grey-2)" }}>· Expires {expiry}</span>}
          </div>
        </div>

        {/* Feature Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18, marginBottom: 36 }}>
          {[
            { icon: "📋", title: "Weekly Case Study", desc: isPaid ? "This week's historical breakdown is ready" : "Upgrade to access weekly case studies", locked: !isPaid, href: "#" },
            { icon: "🔍", title: "Trend Qualifier screen (run your own)", desc: isPaid ? "Run your own Trend Qualifier screen now" : "Upgrade to access the full screening tools", locked: !isPaid, href: "#" },
            { icon: "📚", title: "Learning Center", desc: "Free lessons available — keep learning", locked: false, href: "#" },
          ].map((item, i) => (
            <div key={i} style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 14, padding: 24, position: "relative", overflow: "hidden" }}>
              {item.locked && (
                <div style={{ position: "absolute", top: 12, right: 12, fontSize: "0.7rem", background: "rgba(240,165,0,0.1)", border: "1px solid rgba(240,165,0,0.3)", color: "var(--gold)", padding: "2px 8px", borderRadius: 4, fontWeight: 700 }}>LOCKED</div>
              )}
              <div style={{ fontSize: "1.6rem", marginBottom: 12 }}>{item.icon}</div>
              <h3 style={{ fontSize: "1rem", marginBottom: 6 }}>{item.title}</h3>
              <p style={{ fontSize: "0.83rem", color: "var(--grey-1)", lineHeight: 1.6, marginBottom: 16 }}>{item.desc}</p>
              {item.locked ? (
                <span style={{ fontSize: "0.8rem", color: "var(--gold)", fontWeight: 600 }}>↑ Upgrade to unlock</span>
              ) : (
                <Link href={item.href} style={{ fontSize: "0.8rem", color: "var(--green)", fontWeight: 600, textDecoration: "none" }}>Access →</Link>
              )}
            </div>
          ))}
        </div>

        {/* Upgrade section — only if not Champion */}
        {!isChamp && (
          <div style={{ background: "linear-gradient(135deg, rgba(240,165,0,0.06) 0%, var(--card) 60%)", border: "1px solid var(--border)", borderRadius: 16, padding: 32 }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 24 }}>
              <div style={{ flex: 1, minWidth: 260 }}>
                <div style={{ fontSize: "0.7rem", color: "var(--gold)", fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 10 }}>
                  {isPaid ? "Upgrade to Champion" : "Unlock Everything"}
                </div>
                <h2 style={{ fontSize: "1.5rem", marginBottom: 10 }}>
                  {isPaid ? "Get Daily Scans + 1-on-1 Coaching" : "Access Historical Case Studies + Trend Qualifier Tools"}
                </h2>
                <p style={{ fontSize: "0.88rem", color: "var(--grey-1)", lineHeight: 1.7 }}>
                  {isPaid
                    ? "Champion members get daily pre-market scan reports, monthly 1-on-1 sessions, full course library, and annual workshop access."
                    : "Momentum members get weekly historical case studies (price data at least 3 months old, framed as past educational examples), the full Trend Qualifier screening tools to run your own scans, and private Telegram access. Education-first. Never tips."}
                </p>
              </div>
              <div style={{ minWidth: 200 }}>
                <div style={{ fontSize: "0.75rem", color: "var(--grey-2)", marginBottom: 6 }}>
                  {isPaid ? "Champion Plan" : "Momentum Plan"}
                </div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 16 }}>
                  <span style={{ color: "var(--gold)", fontWeight: 700, fontSize: "1rem" }}>₹</span>
                  <span style={{ fontFamily: "var(--font-space)", fontSize: "2.2rem", fontWeight: 800 }}>{isPaid ? "1,999" : "499"}</span>
                  <span style={{ color: "var(--grey-2)", fontSize: "0.85rem" }}>/month</span>
                </div>
                <PaymentButton plan={isPaid ? "champion" : "momentum"} label={isPaid ? "Upgrade to Champion →" : "Start Momentum Plan →"} featured />
              </div>
            </div>
          </div>
        )}

        {isChamp && (
          <div style={{ background: "linear-gradient(135deg, rgba(240,165,0,0.08) 0%, var(--card) 60%)", border: "1px solid var(--gold)", borderRadius: 16, padding: 28, textAlign: "center" }}>
            <div style={{ fontSize: "2rem", marginBottom: 10 }}>🏆</div>
            <h2 style={{ fontSize: "1.3rem", marginBottom: 8 }}>You are a Champion Member</h2>
            <p style={{ color: "var(--grey-1)", fontSize: "0.88rem" }}>You have full access to all features including daily scans, 1-on-1 sessions, and the annual workshop. Thank you for being part of SuperPerformance India.</p>
          </div>
        )}
      </div>
    </div>
  );
}

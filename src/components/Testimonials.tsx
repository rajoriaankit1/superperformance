"use client";
const testimonials = [
  {
    stars: 5,
    text: "I have been trading for 4 years but always lost money. After learning Stage Analysis and VCP from SuperPerformance, I finally understand WHY a stock moves. My first VCP trade on IREDA gave me 28% in 6 weeks.",
    name: "Rahul S.",
    city: "Mumbai, Maharashtra",
    initials: "RS",
  },
  {
    stars: 5,
    text: "The weekly watchlist alone is worth 10× the subscription price. Every pick comes with full reasoning — not just a stock name. I finally stopped randomly buying tips from Telegram groups.",
    name: "Priya M.",
    city: "Bengaluru, Karnataka",
    initials: "PM",
  },
  {
    stars: 5,
    text: "Main pehle F&O mein bahut nuksan kiya tha. Yahan se Stage 2 concept seekha aur ab sirf quality setups lete hain. Mere portfolio ne 3 mahine mein 34% diya hai. Shukriya!",
    name: "Vikram T.",
    city: "Jaipur, Rajasthan",
    initials: "VT",
  },
  {
    stars: 5,
    text: "The screener is incredibly powerful. It narrows down 5,000 NSE stocks to only 15–20 that actually meet all criteria. It saves me hours every weekend. Game changer for swing trading.",
    name: "Anand K.",
    city: "Pune, Maharashtra",
    initials: "AK",
  },
  {
    stars: 5,
    text: "I was skeptical at first. But the SEPA system backed by real data convinced me. The Dixon Technologies pick they gave us ran 40% in 2 months. The analysis was spot on.",
    name: "Deepa R.",
    city: "Chennai, Tamil Nadu",
    initials: "DR",
  },
  {
    stars: 5,
    text: "Best investment I made was the Champion plan. The 1-on-1 session helped me fix my entry timing. I used to buy breakouts too late — now I identify the VCP base early and wait patiently.",
    name: "Suresh P.",
    city: "Hyderabad, Telangana",
    initials: "SP",
  },
];

export default function Testimonials() {
  return (
    <section id="community" style={{
      padding: "100px 5%", background: "var(--navy)",
      borderTop: "1px solid var(--border)",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{
            display: "inline-block", background: "rgba(240,165,0,0.1)",
            border: "1px solid rgba(240,165,0,0.25)", color: "var(--gold)",
            fontSize: "0.72rem", fontWeight: 700, padding: "5px 14px",
            borderRadius: 20, letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 16,
          }}>Member Results</div>
          <h2 style={{ fontSize: "clamp(1.8rem,3.5vw,2.6rem)", marginBottom: 14, letterSpacing: "-0.5px" }}>
            Traders Across India Are Winning
          </h2>
          <p style={{ fontSize: "1rem", color: "var(--grey-1)", maxWidth: 480, margin: "0 auto", lineHeight: 1.7 }}>
            From Mumbai to Jaipur — Indian traders are replacing tips and gambling with a proven system.
          </p>
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 22 }}
          className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <div key={i} style={{
              background: "var(--card)", border: "1px solid var(--border)",
              borderRadius: 14, padding: 28, transition: "all 0.3s ease",
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border-2)"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"; }}
            >
              {/* Stars */}
              <div style={{ color: "var(--gold)", fontSize: "0.9rem", letterSpacing: 2, marginBottom: 14 }}>
                {"★".repeat(t.stars)}
              </div>

              {/* Text */}
              <p style={{ fontSize: "0.88rem", color: "var(--grey-1)", lineHeight: 1.72, marginBottom: 20, fontStyle: "italic" }}>
                &quot;{t.text}&quot;
              </p>

              {/* Author */}
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: "50%",
                  background: "linear-gradient(135deg, var(--gold) 0%, var(--gold-2) 100%)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "var(--font-space)", fontWeight: 700, fontSize: "0.85rem", color: "#000",
                  flexShrink: 0,
                }}>{t.initials}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: "0.88rem" }}>{t.name}</div>
                  <div style={{ fontSize: "0.73rem", color: "var(--grey-2)" }}>{t.city}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

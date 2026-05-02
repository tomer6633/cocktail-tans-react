import { useEffect, useRef, useState } from "react";
import Hero from "../components/Hero";
import StatsBar from "../components/StatsBar";
import ServiceCard from "../components/ServiceCard";
import ReviewSection from "../components/ReviewSection";
import { business } from "../data/BusinessData";

export default function Home() {
  const aboutRef = useRef<HTMLDivElement>(null);
  const [aboutVisible, setAboutVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAboutVisible(true); },
      { threshold: 0.2 }
    );
    if (aboutRef.current) observer.observe(aboutRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ background: "#1a1410", minHeight: "100vh" }}>
      <Hero />
      <StatsBar />

      {/* Services Section */}
      <section id="services" style={{ padding: "96px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ fontSize: "0.75rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#c9a96e", marginBottom: 14, fontFamily: "'Inter', sans-serif" }}>
              What We Offer
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "#fff", margin: "0 0 16px" }}>
              Our Services
            </h2>
            <div style={{ height: 1, background: "linear-gradient(90deg, transparent, #c9a96e, transparent)", maxWidth: 120, margin: "0 auto 20px" }} />
            <p style={{ color: "rgba(255,255,255,0.55)", fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", maxWidth: 500, margin: "0 auto" }}>
              Every tan is custom-blended for your skin tone. We come to you — no travel required.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: 24 }}>
            {business.services.map((service, i) => (
              <ServiceCard key={service.slug} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      <ReviewSection />

      {/* About Section */}
      <section id="about" ref={aboutRef} style={{ padding: "96px 24px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div
            style={{
              background: "rgba(201,169,110,0.06)",
              border: "1px solid rgba(201,169,110,0.2)",
              borderRadius: 24,
              padding: "clamp(32px, 6vw, 64px)",
              opacity: aboutVisible ? 1 : 0,
              transform: aboutVisible ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.8s ease",
            }}
          >
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <div style={{ fontSize: "0.75rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#c9a96e", marginBottom: 14, fontFamily: "'Inter', sans-serif" }}>
                Our Story
              </div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 700, color: "#fff", margin: "0 0 16px" }}>
                London's Master Spray Tan Artist
              </h2>
              <div style={{ height: 1, background: "linear-gradient(90deg, transparent, #c9a96e, transparent)", maxWidth: 120, margin: "0 auto" }} />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 40, alignItems: "center" }}>
              <div>
                <p style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.75)", lineHeight: 1.8, fontSize: "0.95rem", marginBottom: 20 }}>
                  As the founder of Cocktail Tans and a Master Spray Tan Artist, I bring years of experience and a deep passion for perfecting the art of spray tanning to every client.
                </p>
                <p style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.75)", lineHeight: 1.8, fontSize: "0.95rem", marginBottom: 32 }}>
                  Every session is tailored to your unique skin tone — I use premium, skin-safe formulas that develop into a natural-looking bronze, not an orange. No UV. No damage. Just a gorgeous, confident glow delivered right to your door.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {["Mobile service — we come to you", "Custom colour matching every time", "Premium, skin-safe solution", "5.0 ★ Google rated in London"].map((point) => (
                    <div key={point} style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", color: "rgba(255,255,255,0.7)" }}>
                      <span style={{ color: "#c9a96e", fontSize: "1rem", flexShrink: 0 }}>✓</span>
                      {point}
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ background: "rgba(201,169,110,0.08)", border: "1px solid rgba(201,169,110,0.2)", borderRadius: 16, padding: "24px" }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.05rem", color: "#c9a96e", marginBottom: 8 }}>
                    Location
                  </div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.88rem", color: "rgba(255,255,255,0.65)" }}>
                    {business.neighborhood}
                  </div>
                </div>
                <div style={{ background: "rgba(201,169,110,0.08)", border: "1px solid rgba(201,169,110,0.2)", borderRadius: 16, padding: "24px" }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.05rem", color: "#c9a96e", marginBottom: 8 }}>
                    Book Your Appointment
                  </div>
                  <a href={business.phoneLink} style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", color: "rgba(255,255,255,0.85)", textDecoration: "none", display: "block", marginBottom: 6 }}>
                    📞 {business.phone}
                  </a>
                  <a href={`mailto:${business.email}`} style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: "rgba(201,169,110,0.7)", textDecoration: "none" }}>
                    {business.email}
                  </a>
                </div>
                <a
                  href={business.phoneLink}
                  style={{
                    background: "linear-gradient(135deg, #c9a96e, #a07845)",
                    color: "#1a1410",
                    padding: "16px",
                    borderRadius: 50,
                    textDecoration: "none",
                    fontSize: "0.95rem",
                    fontWeight: 700,
                    textAlign: "center",
                    fontFamily: "'Inter', sans-serif",
                    boxShadow: "0 8px 25px rgba(201,169,110,0.3)",
                  }}
                >
                  📞 Book Your Tan Today
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid rgba(201,169,110,0.1)", padding: "40px 24px", textAlign: "center" }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", color: "#c9a96e", marginBottom: 8 }}>
          {business.name}
        </div>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.05em" }}>
          {business.neighborhood} · {business.googleRating} ★ on Google
        </div>
        <div style={{ marginTop: 16, fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", color: "rgba(255,255,255,0.2)" }}>
          Demo site — not affiliated with {business.name}
        </div>
      </footer>

      {/* Bottom padding for Tap to Call bar */}
      <div style={{ height: 64 }} className="mobile-spacer" />
      <style>{`.mobile-spacer { display: none; } @media (max-width: 767px) { .mobile-spacer { display: block; } }`}</style>
    </div>
  );
}

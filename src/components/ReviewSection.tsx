import { useEffect, useRef, useState } from "react";
import { business } from "../data/BusinessData";

export default function ReviewSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="reviews" ref={ref} style={{ padding: "96px 24px", background: "rgba(0,0,0,0.2)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ fontSize: "0.75rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#c9a96e", marginBottom: 14, fontFamily: "'Inter', sans-serif" }}>
            Client Love
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "#fff", margin: "0 0 16px" }}>
            What London Says
          </h2>
          <div style={{ height: 1, background: "linear-gradient(90deg, transparent, #c9a96e, transparent)", maxWidth: 120, margin: "0 auto 20px" }} />
          <p style={{ color: "rgba(255,255,255,0.55)", fontFamily: "'Inter', sans-serif", fontSize: "0.9rem" }}>
            {business.googleRating} ★ on Google · {business.reviewCount} reviews
          </p>
        </div>

        {/* Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
          {business.reviews.map((review, i) => (
            <div
              key={i}
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(201,169,110,0.15)",
                borderRadius: 20,
                padding: "28px",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(30px)",
                transition: `all 0.6s ease ${i * 0.12}s`,
              }}
            >
              <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
                {Array(5).fill(null).map((_, si) => (
                  <span key={si} style={{ color: "#c9a96e", fontSize: "1rem" }}>★</span>
                ))}
              </div>
              <p style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.8)", lineHeight: 1.65, fontSize: "0.92rem", margin: "0 0 20px", fontStyle: "italic" }}>
                "{review.text}"
              </p>
              <div style={{ fontSize: "0.78rem", color: "rgba(201,169,110,0.7)", letterSpacing: "0.08em", fontFamily: "'Inter', sans-serif" }}>
                — {review.name} · Google Review
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

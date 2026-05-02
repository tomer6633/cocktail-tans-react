import { useParams, Link } from "react-router-dom";
import { business } from "../data/BusinessData";

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = business.services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div style={{ minHeight: "100vh", background: "#1a1410", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 24 }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", color: "#c9a96e" }}>Service Not Found</div>
        <Link to="/" style={{ color: "rgba(255,255,255,0.6)", fontFamily: "'Inter', sans-serif" }}>← Back to Home</Link>
      </div>
    );
  }

  return (
    <div style={{ background: "#1a1410", minHeight: "100vh" }}>
      {/* Hero */}
      <div style={{ position: "relative", height: "60vh", overflow: "hidden", display: "flex", alignItems: "flex-end" }}>
        <img
          src={service.image}
          alt={service.name}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(26,20,16,1) 0%, rgba(26,20,16,0.3) 100%)" }} />
        <div style={{ position: "relative", zIndex: 1, padding: "0 32px 48px", maxWidth: 900, margin: "0 auto", width: "100%" }}>
          <Link to="/" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: "rgba(201,169,110,0.7)", textDecoration: "none", letterSpacing: "0.05em", display: "block", marginBottom: 16 }}>
            ← Back to Home
          </Link>
          <div style={{ fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#c9a96e", marginBottom: 10, fontFamily: "'Inter', sans-serif" }}>
            {service.price} · {service.duration}
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, color: "#fff", margin: 0 }}>
            {service.name}
          </h1>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "64px 24px 100px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 40 }}>
          <div>
            <p style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.75)", lineHeight: 1.85, fontSize: "1.05rem", margin: "0 0 32px" }}>
              {service.description}
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <div style={{ background: "rgba(201,169,110,0.1)", border: "1px solid rgba(201,169,110,0.25)", borderRadius: 12, padding: "16px 24px", fontFamily: "'Inter', sans-serif" }}>
                <div style={{ fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(201,169,110,0.6)", marginBottom: 4 }}>Price</div>
                <div style={{ fontSize: "1.1rem", fontWeight: 700, color: "#c9a96e" }}>{service.price}</div>
              </div>
              <div style={{ background: "rgba(201,169,110,0.1)", border: "1px solid rgba(201,169,110,0.25)", borderRadius: 12, padding: "16px 24px", fontFamily: "'Inter', sans-serif" }}>
                <div style={{ fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(201,169,110,0.6)", marginBottom: 4 }}>Duration</div>
                <div style={{ fontSize: "1.1rem", fontWeight: 700, color: "#c9a96e" }}>{service.duration}</div>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,169,110,0.15)", borderRadius: 20, padding: "28px" }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.15rem", color: "#fff", marginBottom: 16 }}>Ready to Book?</div>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.88rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.6, margin: "0 0 20px" }}>
                We come to you — home, hotel, office. Call or text to schedule your appointment.
              </p>
              <a
                href={business.phoneLink}
                style={{
                  display: "block",
                  background: "linear-gradient(135deg, #c9a96e, #a07845)",
                  color: "#1a1410",
                  padding: "14px",
                  borderRadius: 50,
                  textDecoration: "none",
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  textAlign: "center",
                  fontFamily: "'Inter', sans-serif",
                  marginBottom: 12,
                }}
              >
                📞 {business.phone}
              </a>
              <a
                href={`mailto:${business.email}`}
                style={{
                  display: "block",
                  border: "1px solid rgba(201,169,110,0.3)",
                  color: "#c9a96e",
                  padding: "12px",
                  borderRadius: 50,
                  textDecoration: "none",
                  fontSize: "0.85rem",
                  textAlign: "center",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {business.email}
              </a>
            </div>

            <div style={{ background: "rgba(201,169,110,0.05)", border: "1px solid rgba(201,169,110,0.15)", borderRadius: 16, padding: "20px 24px" }}>
              <div style={{ display: "flex", gap: 4, marginBottom: 8 }}>
                {Array(5).fill(null).map((_, i) => <span key={i} style={{ color: "#c9a96e" }}>★</span>)}
              </div>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.6, margin: "0 0 8px", fontStyle: "italic" }}>
                "My first spray tan turned out amazing! I keep getting compliments on how great I look."
              </p>
              <div style={{ fontSize: "0.72rem", color: "rgba(201,169,110,0.6)", fontFamily: "'Inter', sans-serif" }}>— A. · Google Review</div>
            </div>
          </div>
        </div>

        {/* Other Services */}
        <div style={{ marginTop: 64, paddingTop: 48, borderTop: "1px solid rgba(201,169,110,0.1)" }}>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", color: "#fff", marginBottom: 28 }}>
            Other Services
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {business.services.filter((s) => s.slug !== slug).map((s) => (
              <Link
                key={s.slug}
                to={`/service/${s.slug}`}
                style={{
                  background: "rgba(201,169,110,0.08)",
                  border: "1px solid rgba(201,169,110,0.2)",
                  borderRadius: 50,
                  padding: "10px 22px",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.85rem",
                  color: "rgba(255,255,255,0.75)",
                  textDecoration: "none",
                  transition: "all 0.2s",
                }}
              >
                {s.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom spacer */}
      <div style={{ height: 64 }} className="mobile-spacer" />
      <style>{`.mobile-spacer { display: none; } @media (max-width: 767px) { .mobile-spacer { display: block; } }`}</style>
    </div>
  );
}

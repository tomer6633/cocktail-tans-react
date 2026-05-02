import { useEffect, useRef, useState } from "react";
import { business } from "../data/BusinessData";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);

    const handleScroll = () => {
      if (window.innerWidth >= 768) {
        setOffset(window.scrollY * 0.4);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={heroRef}
      style={{
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Parallax background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${business.heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transform: `translateY(${offset}px)`,
          willChange: "transform",
        }}
      />
      {/* Dark overlay with warm tone */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(26,20,16,0.55) 0%, rgba(26,20,16,0.7) 60%, rgba(26,20,16,0.95) 100%)",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          padding: "0 24px",
          maxWidth: 800,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(40px)",
          transition: "all 0.9s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        {/* Badge */}
        <div
          style={{
            display: "inline-block",
            background: "rgba(201,169,110,0.15)",
            border: "1px solid rgba(201,169,110,0.4)",
            borderRadius: 50,
            padding: "6px 18px",
            fontSize: "0.75rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "#c9a96e",
            marginBottom: 24,
            fontFamily: "'Inter', sans-serif",
          }}
        >
          ★ {business.googleRating} Stars on Google · {business.reviewCount} Reviews
        </div>

        {/* Main headline */}
        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
            fontWeight: 700,
            lineHeight: 1.1,
            margin: "0 0 20px",
            color: "#fff",
          }}
        >
          {business.headline}
        </h1>

        {/* Gold rule */}
        <div
          style={{
            height: 1,
            background: "linear-gradient(90deg, transparent, #c9a96e, transparent)",
            maxWidth: 120,
            margin: "0 auto 24px",
          }}
        />

        {/* Subheadline */}
        <p
          style={{
            fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
            color: "rgba(255,255,255,0.8)",
            lineHeight: 1.65,
            fontFamily: "'Inter', sans-serif",
            fontWeight: 300,
            margin: "0 0 40px",
          }}
        >
          {business.subheadline}
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display: "flex",
            gap: 16,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <a
            href={business.phoneLink}
            style={{
              background: "linear-gradient(135deg, #c9a96e, #a07845)",
              color: "#1a1410",
              padding: "16px 36px",
              borderRadius: 50,
              textDecoration: "none",
              fontSize: "1rem",
              fontWeight: 700,
              letterSpacing: "0.05em",
              boxShadow: "0 8px 30px rgba(201,169,110,0.4)",
              transition: "transform 0.2s, box-shadow 0.2s",
              fontFamily: "'Inter', sans-serif",
            }}
            onMouseOver={(e) => {
              (e.target as HTMLElement).style.transform = "translateY(-3px)";
              (e.target as HTMLElement).style.boxShadow =
                "0 12px 40px rgba(201,169,110,0.6)";
            }}
            onMouseOut={(e) => {
              (e.target as HTMLElement).style.transform = "translateY(0)";
              (e.target as HTMLElement).style.boxShadow =
                "0 8px 30px rgba(201,169,110,0.4)";
            }}
          >
            📞 Book Your Tan
          </a>
          <a
            href="#services"
            style={{
              background: "transparent",
              color: "#fff",
              padding: "16px 36px",
              borderRadius: 50,
              textDecoration: "none",
              fontSize: "1rem",
              fontWeight: 500,
              letterSpacing: "0.05em",
              border: "1px solid rgba(255,255,255,0.3)",
              transition: "all 0.2s",
              fontFamily: "'Inter', sans-serif",
            }}
            onMouseOver={(e) => {
              (e.target as HTMLElement).style.borderColor = "#c9a96e";
              (e.target as HTMLElement).style.color = "#c9a96e";
            }}
            onMouseOut={(e) => {
              (e.target as HTMLElement).style.borderColor =
                "rgba(255,255,255,0.3)";
              (e.target as HTMLElement).style.color = "#fff";
            }}
          >
            See Services ↓
          </a>
        </div>

        {/* Trust badges */}
        <div
          style={{
            display: "flex",
            gap: 24,
            justifyContent: "center",
            marginTop: 40,
            flexWrap: "wrap",
          }}
        >
          {["Mobile Service", "Custom Formula", "London's Top Rated"].map((badge) => (
            <div
              key={badge}
              style={{
                fontSize: "0.78rem",
                color: "rgba(255,255,255,0.6)",
                letterSpacing: "0.05em",
                fontFamily: "'Inter', sans-serif",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <span style={{ color: "#c9a96e" }}>✓</span> {badge}
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: 32,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          opacity: visible ? 0.6 : 0,
          transition: "opacity 1s 1.5s",
        }}
      >
        <div
          style={{
            width: 1,
            height: 40,
            background: "linear-gradient(to bottom, transparent, #c9a96e)",
            animation: "pulse 2s ease infinite",
          }}
        />
        <style>{`
          @keyframes pulse {
            0%, 100% { opacity: 0.4; }
            50% { opacity: 1; }
          }
        `}</style>
      </div>
    </section>
  );
}

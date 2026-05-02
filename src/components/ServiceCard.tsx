import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

interface Service {
  slug: string;
  name: string;
  shortDesc: string;
  price: string;
  duration: string;
  image: string;
}

export default function ServiceCard({ service, index }: { service: Service; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: `all 0.7s cubic-bezier(0.16,1,0.3,1) ${index * 0.1}s`,
      }}
    >
      <Link to={`/service/${service.slug}`} style={{ textDecoration: "none" }}>
        <div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            borderRadius: 20,
            overflow: "hidden",
            background: "rgba(255,255,255,0.04)",
            border: hovered ? "1px solid rgba(201,169,110,0.5)" : "1px solid rgba(201,169,110,0.12)",
            transition: "all 0.35s ease",
            transform: hovered ? "translateY(-6px)" : "translateY(0)",
            boxShadow: hovered
              ? "0 20px 50px rgba(0,0,0,0.5), 0 0 0 1px rgba(201,169,110,0.2)"
              : "0 4px 20px rgba(0,0,0,0.3)",
            cursor: "pointer",
          }}
        >
          <div style={{ position: "relative", overflow: "hidden", height: 220 }}>
            <img
              src={service.image}
              alt={service.name}
              loading="lazy"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transition: "transform 0.5s ease",
                transform: hovered ? "scale(1.06)" : "scale(1)",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: 0, left: 0, right: 0,
                height: "60%",
                background: "linear-gradient(to top, rgba(26,20,16,0.9), transparent)",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 16, right: 16,
                background: "linear-gradient(135deg, #c9a96e, #a07845)",
                color: "#1a1410",
                padding: "4px 12px",
                borderRadius: 50,
                fontSize: "0.75rem",
                fontWeight: 700,
                fontFamily: "'Inter', sans-serif",
              }}
            >
              {service.price}
            </div>
          </div>
          <div style={{ padding: "20px 24px 24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", fontWeight: 600, color: "#fff", margin: 0 }}>
                {service.name}
              </h3>
              <span style={{ fontSize: "0.72rem", color: "rgba(201,169,110,0.7)", letterSpacing: "0.05em", fontFamily: "'Inter', sans-serif", whiteSpace: "nowrap", marginLeft: 8, marginTop: 3 }}>
                {service.duration}
              </span>
            </div>
            <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.55, margin: 0, fontFamily: "'Inter', sans-serif" }}>
              {service.shortDesc}
            </p>
            <div style={{ marginTop: 16, color: "#c9a96e", fontSize: "0.82rem", fontWeight: 600, fontFamily: "'Inter', sans-serif" }}>
              View Details →
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

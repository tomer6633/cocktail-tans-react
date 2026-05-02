import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { business } from "../data/BusinessData";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: "all 0.4s ease",
        background: scrolled
          ? "rgba(26,20,16,0.95)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(201,169,110,0.2)"
          : "none",
        padding: "16px 24px",
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Link to="/" style={{ textDecoration: "none" }}>
          <div>
            <div
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.3rem",
                fontWeight: 700,
                color: "#c9a96e",
                letterSpacing: "0.05em",
                lineHeight: 1,
              }}
            >
              {business.name}
            </div>
            <div
              style={{
                fontSize: "0.65rem",
                letterSpacing: "0.15em",
                color: "rgba(201,169,110,0.7)",
                textTransform: "uppercase",
                marginTop: 2,
              }}
            >
              London, Ontario
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div
          style={{
            display: "flex",
            gap: 32,
            alignItems: "center",
          }}
          className="desktop-nav"
        >
          {["Services", "Reviews", "About"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              style={{
                color: "rgba(255,255,255,0.8)",
                textDecoration: "none",
                fontSize: "0.85rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                transition: "color 0.2s",
                fontFamily: "'Inter', sans-serif",
              }}
              onMouseOver={(e) =>
                ((e.target as HTMLElement).style.color = "#c9a96e")
              }
              onMouseOut={(e) =>
                ((e.target as HTMLElement).style.color =
                  "rgba(255,255,255,0.8)")
              }
            >
              {item}
            </a>
          ))}
          <a
            href={business.phoneLink}
            style={{
              background: "linear-gradient(135deg, #c9a96e, #a07845)",
              color: "#1a1410",
              padding: "10px 22px",
              borderRadius: 50,
              textDecoration: "none",
              fontSize: "0.85rem",
              fontWeight: 700,
              letterSpacing: "0.05em",
              transition: "transform 0.2s, box-shadow 0.2s",
              boxShadow: "0 4px 15px rgba(201,169,110,0.3)",
            }}
            onMouseOver={(e) => {
              (e.target as HTMLElement).style.transform = "translateY(-2px)";
              (e.target as HTMLElement).style.boxShadow =
                "0 8px 25px rgba(201,169,110,0.5)";
            }}
            onMouseOut={(e) => {
              (e.target as HTMLElement).style.transform = "translateY(0)";
              (e.target as HTMLElement).style.boxShadow =
                "0 4px 15px rgba(201,169,110,0.3)";
            }}
          >
            📞 {business.phone}
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: "none",
            background: "none",
            border: "1px solid rgba(201,169,110,0.4)",
            borderRadius: 8,
            padding: "8px 10px",
            cursor: "pointer",
            color: "#c9a96e",
            fontSize: "1.2rem",
          }}
          className="mobile-menu-btn"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            background: "rgba(26,20,16,0.97)",
            padding: "20px 24px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {["Services", "Reviews", "About"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{
                color: "rgba(255,255,255,0.85)",
                textDecoration: "none",
                fontSize: "1rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                borderBottom: "1px solid rgba(201,169,110,0.1)",
                paddingBottom: 16,
              }}
            >
              {item}
            </a>
          ))}
          <a
            href={business.phoneLink}
            style={{
              background: "linear-gradient(135deg, #c9a96e, #a07845)",
              color: "#1a1410",
              padding: "14px",
              borderRadius: 50,
              textDecoration: "none",
              fontSize: "1rem",
              fontWeight: 700,
              textAlign: "center",
            }}
          >
            📞 Book: {business.phone}
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}

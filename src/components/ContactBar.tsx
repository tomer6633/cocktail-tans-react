import { business } from "../data/BusinessData";

export default function ContactBar() {
  return (
    <a
      href={business.phoneLink}
      className="tap-to-call"
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
        background: "linear-gradient(135deg, #c9a96e, #a07845)",
        color: "#1a1410",
        fontWeight: 700,
        textAlign: "center",
        padding: "16px 20px",
        fontSize: "1rem",
        letterSpacing: "0.02em",
        boxShadow: "0 -4px 24px rgba(201,169,110,0.4)",
        touchAction: "manipulation",
        cursor: "pointer",
        textDecoration: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <span>📞</span>
      <span>Tap to Book Your Tan · {business.phone}</span>
    </a>
  );
}

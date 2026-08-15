import { Link } from "react-router-dom";
import { GiSprout } from "react-icons/gi";
import { FiTwitter, FiInstagram, FiLinkedin, FiMail } from "react-icons/fi";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Disease Detection", to: "/disease-detection" },
      { label: "Irrigation Advisor", to: "/irrigation-advisor" },
      { label: "AI Farm Assistant", to: "/farm-assistant" },
      { label: "Yield Prediction", to: "/yield-prediction" },
    ],
  },
  {
    title: "Tools",
    links: [
      { label: "Seed Calculator", to: "/seed-calculator" },
      { label: "Water Calculator", to: "/water-calculator" },
      { label: "Cost Estimator", to: "/cost-estimator" },
      { label: "Marketplace", to: "/marketplace" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/#faq" },
      { label: "Weather Dashboard", to: "/weather" },
      { label: "Analytics", to: "/analytics" },
      { label: "Contact", to: "/#footer" },
    ],
  },
];

export default function Footer() {
  return (
    <footer id="footer" style={{ background: "var(--clr-primary-dark)", color: "rgba(255,255,255,0.85)", paddingTop: "3.5rem" }}>
      <div className="container">
        <div className="row gy-4 pb-4">
          <div className="col-12 col-lg-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <span className="d-flex align-items-center justify-content-center" style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(255,255,255,0.15)" }}>
                <GiSprout color="#fff" size={18} />
              </span>
              <span className="font-display" style={{ color: "#fff", fontSize: "1.1rem" }}>AgriSense AI</span>
            </div>
            <p style={{ maxWidth: 320, fontSize: "0.9rem", opacity: 0.85 }}>
              Helping farmers grow smarter with AI-driven insights on crops, water, weather, and markets — from seed to sale.
            </p>
            <div className="d-flex gap-2 mt-3">
              {[FiTwitter, FiInstagram, FiLinkedin, FiMail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="d-flex align-items-center justify-content-center"
                  style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(255,255,255,0.1)" }}
                >
                  <Icon size={16} color="#fff" />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div className="col-6 col-lg-2" key={col.title}>
              <h6 style={{ color: "#fff", fontSize: "0.85rem", fontWeight: 700, letterSpacing: "0.03em", marginBottom: "1rem" }}>{col.title}</h6>
              <ul className="list-unstyled d-flex flex-column gap-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} style={{ fontSize: "0.85rem", opacity: 0.8 }}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center py-3" style={{ borderTop: "1px solid rgba(255,255,255,0.15)", fontSize: "0.78rem", opacity: 0.7 }}>
          <span>© {new Date().getFullYear()} AgriSense AI. All rights reserved.</span>
          <span>Built for the fields, powered by AI.</span>
        </div>
      </div>
    </footer>
  );
}

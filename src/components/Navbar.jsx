import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FiMenu, FiX, FiMoon, FiSun } from "react-icons/fi";
import { GiSprout } from "react-icons/gi";
import { motion, AnimatePresence } from "framer-motion";
import Button from "./Button";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/#features", label: "Features" },
  { to: "/marketplace", label: "Marketplace" },
  { to: "/dashboard/farmer", label: "Dashboard" },
  { to: "/#faq", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        transition: "all 0.3s ease",
        background: scrolled ? "rgba(255,255,255,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        boxShadow: scrolled ? "0 2px 20px rgba(22,36,26,0.06)" : "none",
        borderBottom: scrolled ? "1px solid var(--clr-border)" : "1px solid transparent",
      }}
    >
      <nav className="container d-flex align-items-center justify-content-between" style={{ height: 72 }}>
        <Link to="/" className="d-flex align-items-center gap-2" style={{ fontWeight: 700 }}>
          <span
            className="d-flex align-items-center justify-content-center"
            style={{ width: 38, height: 38, borderRadius: 12, background: "var(--clr-primary)" }}
          >
            <GiSprout color="#fff" size={20} />
          </span>
          <span className="font-display" style={{ fontSize: "1.15rem" }}>AgriSense <span style={{ color: "var(--clr-primary)" }}>AI</span></span>
        </Link>

        <div className="d-none d-lg-flex align-items-center gap-4">
          {LINKS.map((l) => (
            <NavLink key={l.label} to={l.to} className="text-soft" style={{ fontSize: "0.92rem", fontWeight: 500 }}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="d-none d-lg-flex align-items-center gap-2">
          <button
            aria-label="Toggle dark mode"
            onClick={() => setDark((d) => !d)}
            style={{ background: "none", border: "none", padding: 8, borderRadius: 10, cursor: "pointer" }}
          >
            {dark ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
          <Button variant="ghost" onClick={() => navigate("/login")}>Log In</Button>
          <Button variant="primary" onClick={() => navigate("/register")}>Get Started</Button>
        </div>

        <button
          className="d-lg-none"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          style={{ background: "none", border: "none", padding: 6 }}
        >
          <FiMenu size={26} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: "fixed", inset: 0, background: "rgba(22,36,26,0.4)", zIndex: 1100 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "78%", maxWidth: 320, background: "#fff", padding: "1.5rem" }}
            >
              <div className="d-flex justify-content-end">
                <button onClick={() => setOpen(false)} style={{ background: "none", border: "none" }}>
                  <FiX size={24} />
                </button>
              </div>
              <div className="d-flex flex-column gap-3 mt-3">
                {LINKS.map((l) => (
                  <NavLink key={l.label} to={l.to} onClick={() => setOpen(false)} style={{ fontSize: "1.05rem", fontWeight: 600 }}>
                    {l.label}
                  </NavLink>
                ))}
                <hr />
                <Button variant="ghost" onClick={() => { setOpen(false); navigate("/login"); }}>Log In</Button>
                <Button variant="primary" onClick={() => { setOpen(false); navigate("/register"); }}>Get Started</Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

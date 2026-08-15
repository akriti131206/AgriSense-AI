import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiUser, FiMail, FiLock, FiArrowRight } from "react-icons/fi";
import { GiSprout, GiFarmTractor, GiShoppingBag } from "react-icons/gi";
import Button from "../components/Button";
import { Input } from "../components/Input";
import { useToast } from "../context/ToastContext";

const ROLES = [
  { key: "farmer", label: "Farmer", icon: GiFarmTractor, desc: "Grow, track, and sell your produce" },
  { key: "buyer", label: "Buyer", icon: GiShoppingBag, desc: "Source fresh produce directly" },
];

export default function Register() {
  const [role, setRole] = useState("farmer");
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      showToast("Account created! Welcome to AgriSense AI.", "success");
      navigate(role === "buyer" ? "/dashboard/buyer" : "/dashboard/farmer");
    }, 900);
  };

  return (
    <div className="bg-agri-gradient d-flex align-items-center" style={{ minHeight: "calc(100vh - 72px)" }}>
      <div className="container py-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="surface-card mx-auto"
          style={{ maxWidth: 460, padding: "2.5rem" }}
        >
          <div className="text-center mb-4">
            <span className="d-inline-flex align-items-center justify-content-center mb-3" style={{ width: 52, height: 52, borderRadius: 16, background: "var(--clr-primary)" }}>
              <GiSprout color="#fff" size={26} />
            </span>
            <h3 className="font-display" style={{ fontWeight: 700 }}>Create your account</h3>
            <p className="text-soft" style={{ fontSize: "0.9rem" }}>Join AgriSense AI in under a minute.</p>
          </div>

          <div className="d-flex gap-2 mb-4">
            {ROLES.map((r) => (
              <button
                key={r.key}
                type="button"
                onClick={() => setRole(r.key)}
                className="flex-fill text-center"
                style={{
                  padding: "0.9rem 0.5rem",
                  borderRadius: 14,
                  border: role === r.key ? "2px solid var(--clr-primary)" : "1.5px solid var(--clr-border)",
                  background: role === r.key ? "rgba(46,125,50,0.06)" : "#fff",
                }}
              >
                <r.icon size={22} color="var(--clr-primary)" />
                <div style={{ fontWeight: 700, fontSize: "0.88rem", marginTop: 4 }}>{r.label}</div>
                <div className="text-soft" style={{ fontSize: "0.7rem" }}>{r.desc}</div>
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
            <Input label="Full name" icon={FiUser} placeholder="Your name" required />
            <Input label="Email" icon={FiMail} type="email" placeholder="you@example.com" required />
            <Input label="Password" icon={FiLock} type="password" placeholder="Create a password" required />
            <Button variant="primary" type="submit" className="w-100 justify-content-center" icon={FiArrowRight} iconPosition="right">
              {loading ? "Creating account…" : "Create Account"}
            </Button>
          </form>

          <p className="text-center text-soft mt-4 mb-0" style={{ fontSize: "0.86rem" }}>
            Already have an account? <Link to="/login" style={{ color: "var(--clr-primary)", fontWeight: 600 }}>Log in</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiMail, FiLock, FiArrowRight } from "react-icons/fi";
import { GiSprout } from "react-icons/gi";
import Button from "../components/Button";
import { Input } from "../components/Input";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

export default function Login() {
  const [email, setEmail] = useState("ravi@agrisense.ai");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const user = login(email);
      setLoading(false);
      showToast(`Welcome back, ${user.name.split(" ")[0]}!`, "success");
      navigate(user.role === "buyer" ? "/dashboard/buyer" : user.role === "admin" ? "/dashboard/admin" : "/dashboard/farmer");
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
          style={{ maxWidth: 420, padding: "2.5rem" }}
        >
          <div className="text-center mb-4">
            <span className="d-inline-flex align-items-center justify-content-center mb-3" style={{ width: 52, height: 52, borderRadius: 16, background: "var(--clr-primary)" }}>
              <GiSprout color="#fff" size={26} />
            </span>
            <h3 className="font-display" style={{ fontWeight: 700 }}>Welcome back</h3>
            <p className="text-soft" style={{ fontSize: "0.9rem" }}>Log in to keep an eye on your fields.</p>
          </div>

          <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
            <Input label="Email" icon={FiMail} type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <Input label="Password" icon={FiLock} type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <div className="d-flex justify-content-between align-items-center" style={{ fontSize: "0.82rem" }}>
              <label className="d-flex align-items-center gap-1 text-soft">
                <input type="checkbox" /> Remember me
              </label>
              <a href="#" className="text-soft">Forgot password?</a>
            </div>
            <Button variant="primary" type="submit" className="w-100 justify-content-center" icon={FiArrowRight} iconPosition="right">
              {loading ? "Logging in…" : "Log In"}
            </Button>
          </form>

          <p className="text-center text-soft mt-4 mb-0" style={{ fontSize: "0.86rem" }}>
            New to AgriSense AI? <Link to="/register" style={{ color: "var(--clr-primary)", fontWeight: 600 }}>Create an account</Link>
          </p>
          <p className="text-center text-soft mt-2 mb-0" style={{ fontSize: "0.76rem" }}>
            Demo tip: try ananya@agrisense.ai (buyer) or admin@agrisense.ai (admin)
          </p>
        </motion.div>
      </div>
    </div>
  );
}

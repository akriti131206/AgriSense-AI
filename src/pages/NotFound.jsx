import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowLeft } from "react-icons/fi";
import { GiSprout } from "react-icons/gi";
import Button from "../components/Button";

export default function NotFound() {
  return (
    <div className="bg-agri-gradient d-flex align-items-center justify-content-center text-center" style={{ minHeight: "calc(100vh - 72px)", padding: "2rem" }}>
      <div>
        <motion.div
          animate={{ rotate: [0, -8, 8, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          className="d-inline-flex align-items-center justify-content-center mb-4"
          style={{ width: 90, height: 90, borderRadius: 28, background: "rgba(46,125,50,0.1)" }}
        >
          <GiSprout size={44} color="var(--clr-primary)" />
        </motion.div>
        <h1 className="font-display" style={{ fontSize: "4rem", fontWeight: 700, margin: 0 }}>404</h1>
        <h4 style={{ fontWeight: 700 }}>This field hasn't been planted yet</h4>
        <p className="text-soft" style={{ maxWidth: 380, margin: "0.5rem auto 1.5rem" }}>
          The page you're looking for doesn't exist or may have moved.
        </p>
        <Button variant="primary" as={Link} to="/" icon={FiArrowLeft}>Back to Home</Button>
      </div>
    </div>
  );
}

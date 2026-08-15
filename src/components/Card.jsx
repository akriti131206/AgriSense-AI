import { motion } from "framer-motion";

export function Card({ children, className = "", glass = false, hover = true, ...props }) {
  return (
    <div
      className={`${glass ? "surface-glass" : "surface-card"} ${className}`}
      style={{ padding: "1.5rem", ...(hover ? {} : { transform: "none" }) }}
      {...props}
    >
      {children}
    </div>
  );
}

export function FadeIn({ children, delay = 0, y = 18, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default Card;

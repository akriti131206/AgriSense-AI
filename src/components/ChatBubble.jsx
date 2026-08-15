import { motion } from "framer-motion";
import { GiSprout } from "react-icons/gi";
import { FiUser } from "react-icons/fi";

export default function ChatBubble({ role, text, time }) {
  const isUser = role === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`d-flex ${isUser ? "justify-content-end" : "justify-content-start"} mb-3`}
    >
      {!isUser && (
        <div
          className="d-flex align-items-center justify-content-center flex-shrink-0 me-2"
          style={{ width: 32, height: 32, borderRadius: 10, background: "var(--clr-primary)" }}
        >
          <GiSprout size={16} color="#fff" />
        </div>
      )}
      <div style={{ maxWidth: "75%" }}>
        <div
          style={{
            background: isUser ? "var(--clr-primary)" : "#fff",
            color: isUser ? "#fff" : "var(--clr-ink)",
            border: isUser ? "none" : "1px solid var(--clr-border)",
            borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
            padding: "0.7rem 1rem",
            fontSize: "0.9rem",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          {text}
        </div>
        <div className="text-soft mt-1" style={{ fontSize: "0.68rem", textAlign: isUser ? "right" : "left" }}>{time}</div>
      </div>
      {isUser && (
        <div
          className="d-flex align-items-center justify-content-center flex-shrink-0 ms-2"
          style={{ width: 32, height: 32, borderRadius: 10, background: "var(--clr-bg-alt)" }}
        >
          <FiUser size={15} color="var(--clr-ink-soft)" />
        </div>
      )}
    </motion.div>
  );
}

export function TypingBubble() {
  return (
    <div className="d-flex mb-3">
      <div className="d-flex align-items-center justify-content-center flex-shrink-0 me-2" style={{ width: 32, height: 32, borderRadius: 10, background: "var(--clr-primary)" }}>
        <GiSprout size={16} color="#fff" />
      </div>
      <div style={{ background: "#fff", border: "1px solid var(--clr-border)", borderRadius: "18px 18px 18px 4px", padding: "0.8rem 1.1rem" }} className="d-flex gap-1">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 0.9, delay: i * 0.15 }}
            style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--clr-ink-soft)", display: "inline-block" }}
          />
        ))}
      </div>
    </div>
  );
}

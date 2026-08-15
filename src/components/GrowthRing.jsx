import { motion } from "framer-motion";

/**
 * GrowthRing — the app's signature progress motif: a concentric arc that
 * reads like a tree/crop growth ring. Used for calculators, dashboards,
 * and confidence scores in place of a generic circular progress bar.
 */
export default function GrowthRing({
  value = 0,
  size = 120,
  stroke = 10,
  color = "var(--clr-primary)",
  trackColor = "rgba(46,125,50,0.12)",
  label,
  sublabel,
  unit = "%",
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, value));
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div style={{ position: "relative", width: size, height: size, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={radius} stroke={trackColor} strokeWidth={stroke} fill="none" />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      <div style={{ position: "absolute", textAlign: "center" }}>
        <div className="font-mono" style={{ fontSize: size * 0.19, fontWeight: 600, color: "var(--clr-ink)", lineHeight: 1 }}>
          {label ?? `${Math.round(clamped)}${unit}`}
        </div>
        {sublabel && <div className="text-soft" style={{ fontSize: size * 0.09, marginTop: 4 }}>{sublabel}</div>}
      </div>
    </div>
  );
}

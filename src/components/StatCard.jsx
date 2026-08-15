import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Card from "./Card";

function useCountUp(target, inView, duration = 1.2) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = null;
    let raf;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration]);
  return value;
}

export default function StatCard({ icon: Icon, label, value, suffix = "", prefix = "", decimals = 0, trend, accent = "primary" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const animated = useCountUp(typeof value === "number" ? value : 0, inView);
  const accentColor = accent === "accent" ? "var(--clr-accent)" : "var(--clr-primary)";

  return (
    <Card className="h-100">
      <div ref={ref} className="d-flex align-items-start justify-content-between">
        <div>
          <div className="text-soft" style={{ fontSize: "0.82rem", fontWeight: 500 }}>{label}</div>
          <div className="font-display" style={{ fontSize: "1.9rem", fontWeight: 700, marginTop: 4 }}>
            {prefix}
            {typeof value === "number" ? animated.toFixed(decimals) : value}
            {suffix}
          </div>
          {trend && (
            <div style={{ fontSize: "0.78rem", marginTop: 6, color: trend.startsWith("-") ? "var(--clr-danger)" : "var(--clr-primary)" }}>
              {trend}
            </div>
          )}
        </div>
        {Icon && (
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 14,
              background: accent === "accent" ? "rgba(249,168,37,0.14)" : "rgba(46,125,50,0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Icon size={20} color={accentColor} />
          </div>
        )}
      </div>
    </Card>
  );
}

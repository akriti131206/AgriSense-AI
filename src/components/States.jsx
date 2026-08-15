import { motion } from "framer-motion";
import { FiInbox, FiAlertOctagon } from "react-icons/fi";
import { GiSprout } from "react-icons/gi";

export function Loader({ label = "Loading" }) {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5" role="status" aria-live="polite">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.1, ease: "linear" }}
        style={{
          width: 44,
          height: 44,
          borderRadius: "50%",
          border: "3.5px solid rgba(46,125,50,0.15)",
          borderTopColor: "var(--clr-primary)",
        }}
      />
      <div className="text-soft mt-3" style={{ fontSize: "0.85rem" }}>{label}…</div>
    </div>
  );
}

export function Skeleton({ height = 16, width = "100%", radius = 10, className = "" }) {
  return <div className={`skeleton ${className}`} style={{ height, width, borderRadius: radius }} />;
}

export function SkeletonCard() {
  return (
    <div className="surface-card p-3">
      <Skeleton height={120} radius={14} className="mb-3" />
      <Skeleton height={14} width="70%" className="mb-2" />
      <Skeleton height={14} width="40%" />
    </div>
  );
}

export function EmptyState({ icon: Icon = FiInbox, title = "Nothing here yet", message = "Once there's activity, it'll show up here.", action }) {
  return (
    <div className="text-center py-5">
      <div
        className="mx-auto mb-3 d-flex align-items-center justify-content-center"
        style={{ width: 64, height: 64, borderRadius: 20, background: "rgba(46,125,50,0.1)" }}
      >
        <Icon size={28} color="var(--clr-primary)" />
      </div>
      <h4 style={{ fontSize: "1.05rem" }}>{title}</h4>
      <p className="text-soft" style={{ maxWidth: 340, margin: "0 auto" }}>{message}</p>
      {action}
    </div>
  );
}

export function ErrorState({ title = "Something didn't load", message = "Try again in a moment.", action }) {
  return (
    <div className="text-center py-5">
      <div
        className="mx-auto mb-3 d-flex align-items-center justify-content-center"
        style={{ width: 64, height: 64, borderRadius: 20, background: "rgba(198,40,40,0.1)" }}
      >
        <FiAlertOctagon size={28} color="var(--clr-danger)" />
      </div>
      <h4 style={{ fontSize: "1.05rem" }}>{title}</h4>
      <p className="text-soft" style={{ maxWidth: 340, margin: "0 auto" }}>{message}</p>
      {action}
    </div>
  );
}

export function GrowingBadge({ text = "AI-Powered" }) {
  return (
    <span
      className="d-inline-flex align-items-center gap-1 font-mono"
      style={{
        fontSize: "0.72rem",
        fontWeight: 600,
        color: "var(--clr-primary-dark)",
        background: "rgba(46,125,50,0.1)",
        padding: "0.3rem 0.7rem",
        borderRadius: 999,
      }}
    >
      <GiSprout size={13} /> {text}
    </span>
  );
}

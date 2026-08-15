import { AnimatePresence, motion } from "framer-motion";
import { FiX, FiPlus } from "react-icons/fi";

export function Modal({ open, onClose, title, children, footer }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{ position: "fixed", inset: 0, background: "rgba(22,36,26,0.45)", zIndex: 1400, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="surface-card"
            style={{ width: "100%", maxWidth: 520, padding: "1.5rem", maxHeight: "88vh", overflowY: "auto" }}
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="mb-0" style={{ fontSize: "1.15rem" }}>{title}</h4>
              <button onClick={onClose} style={{ background: "none", border: "none" }} aria-label="Close">
                <FiX size={20} />
              </button>
            </div>
            {children}
            {footer && <div className="mt-3 pt-3 d-flex justify-content-end gap-2" style={{ borderTop: "1px solid var(--clr-border)" }}>{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Table({ columns, rows, keyField = "id" }) {
  return (
    <div className="table-responsive">
      <table className="table align-middle mb-0">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} className="text-soft" style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.04em", fontWeight: 600, borderBottom: "1px solid var(--clr-border)" }}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[keyField]} style={{ borderBottom: "1px solid var(--clr-border)" }}>
              {columns.map((col) => (
                <td key={col.key} style={{ fontSize: "0.87rem", padding: "0.85rem 0.75rem" }}>
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  return (
    <div className="d-flex justify-content-center gap-2 mt-4">
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          onClick={() => onChange(n)}
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            border: "1px solid var(--clr-border)",
            background: n === page ? "var(--clr-primary)" : "#fff",
            color: n === page ? "#fff" : "var(--clr-ink)",
            fontWeight: 600,
            fontSize: "0.85rem",
          }}
        >
          {n}
        </button>
      ))}
    </div>
  );
}

export function FAB({ onClick, icon: Icon = FiPlus, label = "Add" }) {
  return (
    <motion.button
      onClick={onClick}
      aria-label={label}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      style={{
        position: "fixed",
        bottom: 28,
        right: 28,
        width: 56,
        height: 56,
        borderRadius: "50%",
        background: "var(--clr-accent)",
        border: "none",
        boxShadow: "0 10px 26px rgba(249,168,37,0.4)",
        zIndex: 900,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Icon size={22} color="#2a1a00" />
    </motion.button>
  );
}

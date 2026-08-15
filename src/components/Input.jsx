export function Input({ label, icon: Icon, className = "", ...props }) {
  return (
    <div className={className}>
      {label && <label className="text-soft d-block mb-1" style={{ fontSize: "0.82rem", fontWeight: 500 }}>{label}</label>}
      <div className="d-flex align-items-center" style={{ position: "relative" }}>
        {Icon && <Icon size={16} style={{ position: "absolute", left: 14, color: "var(--clr-ink-soft)" }} />}
        <input
          className="form-control"
          style={{
            paddingLeft: Icon ? 40 : 16,
            paddingTop: 10,
            paddingBottom: 10,
            borderRadius: 12,
            border: "1.5px solid var(--clr-border)",
            fontSize: "0.9rem",
          }}
          {...props}
        />
      </div>
    </div>
  );
}

export function Select({ label, options = [], className = "", ...props }) {
  return (
    <div className={className}>
      {label && <label className="text-soft d-block mb-1" style={{ fontSize: "0.82rem", fontWeight: 500 }}>{label}</label>}
      <select
        className="form-select"
        style={{ borderRadius: 12, border: "1.5px solid var(--clr-border)", padding: "10px 14px", fontSize: "0.9rem" }}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}

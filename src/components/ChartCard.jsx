import Card from "./Card";

export default function ChartCard({ title, subtitle, action, children, height = 280 }) {
  return (
    <Card className="h-100">
      <div className="d-flex align-items-start justify-content-between mb-3">
        <div>
          <h3 style={{ fontSize: "1.05rem", fontWeight: 600, margin: 0 }}>{title}</h3>
          {subtitle && <div className="text-soft" style={{ fontSize: "0.8rem" }}>{subtitle}</div>}
        </div>
        {action}
      </div>
      <div style={{ width: "100%", height }}>{children}</div>
    </Card>
  );
}

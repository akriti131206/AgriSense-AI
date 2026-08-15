import { FiSun, FiCloud, FiCloudRain, FiCloudDrizzle } from "react-icons/fi";

export function weatherIcon(condition, size = 22, color) {
  const map = {
    Sunny: FiSun,
    "Partly Cloudy": FiCloud,
    Cloudy: FiCloud,
    Rain: FiCloudRain,
    Drizzle: FiCloudDrizzle,
  };
  const Icon = map[condition] || FiCloud;
  return <Icon size={size} color={color} />;
}

export default function WeatherCard({ day, high, low, condition, rainChance, active }) {
  return (
    <div
      className="text-center flex-shrink-0"
      style={{
        width: 108,
        padding: "1.1rem 0.6rem",
        borderRadius: 20,
        background: active ? "var(--clr-primary)" : "#fff",
        color: active ? "#fff" : "var(--clr-ink)",
        border: active ? "none" : "1px solid var(--clr-border)",
        boxShadow: active ? "0 10px 24px rgba(46,125,50,0.28)" : "var(--shadow-sm)",
      }}
    >
      <div style={{ fontSize: "0.78rem", fontWeight: 600, opacity: active ? 0.9 : 0.6 }}>{day}</div>
      <div className="my-2 d-flex justify-content-center">{weatherIcon(condition, 26, active ? "#fff" : "var(--clr-accent-dark)")}</div>
      <div className="font-mono" style={{ fontSize: "0.9rem", fontWeight: 600 }}>
        {high}° <span style={{ opacity: 0.6, fontWeight: 400 }}>{low}°</span>
      </div>
      <div style={{ fontSize: "0.68rem", opacity: active ? 0.85 : 0.55, marginTop: 4 }}>💧 {rainChance}%</div>
    </div>
  );
}

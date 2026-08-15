import { FiWind, FiDroplet, FiSunrise, FiSunset, FiMapPin, FiSun } from "react-icons/fi";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import Card from "../components/Card";
import ChartCard from "../components/ChartCard";
import WeatherCard, { weatherIcon } from "../components/WeatherCard";
import weather from "../data/weather.json";

export default function WeatherDashboard() {
  const { current, forecast, location } = weather;

  return (
    <div>
      <div className="mb-4 d-flex align-items-center gap-2">
        <FiMapPin color="var(--clr-primary)" />
        <h2 className="font-display mb-0" style={{ fontSize: "1.6rem", fontWeight: 700 }}>Weather — {location}</h2>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-lg-5">
          <Card className="h-100 text-center" style={{ background: "linear-gradient(135deg, var(--clr-primary), var(--clr-primary-dark))", color: "#fff" }}>
            <div className="d-flex justify-content-center mb-2">{weatherIcon(current.condition, 56, "#fff")}</div>
            <div className="font-display" style={{ fontSize: "3rem", fontWeight: 700 }}>{current.tempC}°C</div>
            <div style={{ opacity: 0.9 }}>{current.condition}</div>
            <div className="d-flex justify-content-center gap-4 mt-3" style={{ fontSize: "0.82rem", opacity: 0.9 }}>
              <span className="d-flex align-items-center gap-1"><FiSunrise /> {current.sunrise}</span>
              <span className="d-flex align-items-center gap-1"><FiSunset /> {current.sunset}</span>
            </div>
          </Card>
        </div>
        <div className="col-lg-7">
          <div className="row g-3 h-100">
            <div className="col-6"><Card className="h-100 text-center"><FiDroplet size={20} color="var(--clr-info)" /><div className="text-soft mt-1" style={{ fontSize: "0.78rem" }}>Humidity</div><div className="font-display" style={{ fontSize: "1.5rem", fontWeight: 700 }}>{current.humidity}%</div></Card></div>
            <div className="col-6"><Card className="h-100 text-center"><FiWind size={20} color="var(--clr-ink-soft)" /><div className="text-soft mt-1" style={{ fontSize: "0.78rem" }}>Wind Speed</div><div className="font-display" style={{ fontSize: "1.5rem", fontWeight: 700 }}>{current.windKph} kph</div></Card></div>
            <div className="col-6"><Card className="h-100 text-center"><FiDroplet size={20} color="var(--clr-primary)" /><div className="text-soft mt-1" style={{ fontSize: "0.78rem" }}>Rain Chance</div><div className="font-display" style={{ fontSize: "1.5rem", fontWeight: 700 }}>{current.rainChance}%</div></Card></div>
            <div className="col-6"><Card className="h-100 text-center"><FiSun size={20} color="var(--clr-accent-dark)" /><div className="text-soft mt-1" style={{ fontSize: "0.78rem" }}>UV Index</div><div className="font-display" style={{ fontSize: "1.5rem", fontWeight: 700 }}>{current.uvIndex}</div></Card></div>
          </div>
        </div>
      </div>

      <h6 style={{ fontWeight: 700 }} className="mb-3">7-Day Forecast</h6>
      <div className="d-flex gap-3 overflow-auto scrollbar-thin pb-2 mb-4">
        {forecast.map((f, i) => <WeatherCard key={f.day} {...f} active={i === 0} />)}
      </div>

      <div className="row g-3">
        <div className="col-lg-7">
          <ChartCard title="Rainfall History" subtitle="Weekly totals (mm)">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weather.rainfallHistoryMm}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                <XAxis dataKey="week" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="mm" fill="#1565C0" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
        <div className="col-lg-5">
          <Card className="h-100 d-flex flex-column align-items-center justify-content-center text-center">
            <FiMapPin size={30} color="var(--clr-ink-soft)" />
            <h6 className="mt-3">Interactive map coming soon</h6>
            <p className="text-soft" style={{ fontSize: "0.85rem" }}>Field-level radar and satellite overlays are on the roadmap.</p>
          </Card>
        </div>
      </div>
    </div>
  );
}

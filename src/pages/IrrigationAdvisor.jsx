import { useState } from "react";
import { FiDroplet } from "react-icons/fi";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import Card from "../components/Card";
import ChartCard from "../components/ChartCard";
import Button from "../components/Button";
import { Input, Select } from "../components/Input";
import GrowthRing from "../components/GrowthRing";
import seedWater from "../data/seedWater.json";
import weather from "../data/weather.json";

const CROPS = Object.keys(seedWater.waterRates);
const SOILS = Object.keys(seedWater.soilFactor);

const WEEK_SCHEDULE = [
  { day: "Mon", liters: 3200 }, { day: "Tue", liters: 0 }, { day: "Wed", liters: 3200 },
  { day: "Thu", liters: 0 }, { day: "Fri", liters: 2800 }, { day: "Sat", liters: 0 }, { day: "Sun", liters: 3400 },
];

export default function IrrigationAdvisor() {
  const [crop, setCrop] = useState("Wheat");
  const [location, setLocation] = useState("Patna, Bihar");
  const [area, setArea] = useState(4);
  const [soil, setSoil] = useState("Loamy");

  const base = seedWater.waterRates[crop].litersPerAcrePerDay;
  const soilFactor = seedWater.soilFactor[soil];
  const dailyLiters = Math.round(base * area * soilFactor);
  const weeklyLiters = dailyLiters * 7;
  const efficiency = Math.min(96, Math.round(60 + soilFactor * 20));

  return (
    <div>
      <div className="mb-4">
        <h2 className="font-display mb-1" style={{ fontSize: "1.6rem", fontWeight: 700 }}>Smart Irrigation Advisor</h2>
        <p className="text-soft mb-0" style={{ fontSize: "0.9rem" }}>Get a tailored watering plan based on your crop, soil, and local weather.</p>
      </div>

      <div className="row g-4">
        <div className="col-lg-4">
          <Card>
            <h6 style={{ fontWeight: 700 }} className="mb-3">Field Details</h6>
            <div className="d-flex flex-column gap-3">
              <Select label="Crop" options={CROPS} value={crop} onChange={(e) => setCrop(e.target.value)} />
              <Input label="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
              <Input label="Area (acres)" type="number" min="0.5" step="0.5" value={area} onChange={(e) => setArea(Number(e.target.value))} />
              <Select label="Soil Type" options={SOILS} value={soil} onChange={(e) => setSoil(e.target.value)} />
              <Button variant="primary" icon={FiDroplet} className="justify-content-center mt-2">Recalculate</Button>
            </div>
          </Card>
        </div>

        <div className="col-lg-8">
          <div className="row g-3 mb-3">
            <div className="col-md-4">
              <Card className="text-center">
                <div className="text-soft" style={{ fontSize: "0.8rem" }}>Daily Requirement</div>
                <div className="font-display" style={{ fontSize: "1.6rem", fontWeight: 700 }}>{dailyLiters.toLocaleString()} L</div>
              </Card>
            </div>
            <div className="col-md-4">
              <Card className="text-center">
                <div className="text-soft" style={{ fontSize: "0.8rem" }}>Weekly Requirement</div>
                <div className="font-display" style={{ fontSize: "1.6rem", fontWeight: 700 }}>{weeklyLiters.toLocaleString()} L</div>
              </Card>
            </div>
            <div className="col-md-4">
              <Card className="text-center d-flex flex-column align-items-center">
                <div className="text-soft mb-1" style={{ fontSize: "0.8rem" }}>Irrigation Efficiency</div>
                <GrowthRing value={efficiency} size={72} stroke={7} />
              </Card>
            </div>
          </div>

          <ChartCard title="Weekly Watering Schedule" subtitle="Recommended liters per day">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={WEEK_SCHEDULE}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="liters" fill="#1565C0" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <div className="row g-3 mt-1">
            <div className="col-md-6">
              <ChartCard title="Rainfall (last 6 weeks)" subtitle="mm">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weather.rainfallHistoryMm}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                    <XAxis dataKey="week" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip />
                    <Bar dataKey="mm" fill="#2E7D32" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>
            <div className="col-md-6">
              <Card className="h-100">
                <h6 style={{ fontWeight: 700 }} className="mb-3">Recommendations</h6>
                <ul style={{ fontSize: "0.87rem", paddingLeft: 18 }} className="d-flex flex-column gap-2 mb-0">
                  <li>Skip irrigation on Tue and Thu — rain probability is above 40% this week.</li>
                  <li>{soil} soil retains moisture {soilFactor > 1 ? "well" : "poorly"}; adjust frequency accordingly.</li>
                  <li>Water early morning (5–7 AM) to reduce evaporation loss.</li>
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

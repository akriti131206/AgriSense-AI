import { useState } from "react";
import { motion } from "framer-motion";
import { FiTrendingUp } from "react-icons/fi";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";
import Card from "../components/Card";
import ChartCard from "../components/ChartCard";
import Button from "../components/Button";
import { Input, Select } from "../components/Input";
import GrowthRing from "../components/GrowthRing";
import yieldData from "../data/yield.json";

const CROPS = ["Wheat", "Rice", "Maize", "Cotton", "Sugarcane"];

export default function YieldPrediction() {
  const [crop, setCrop] = useState("Wheat");
  const [area, setArea] = useState(4.5);
  const [submitted, setSubmitted] = useState(true);

  const expectedYield = Math.round(area * 12.4);
  const revenue = expectedYield * 2150;
  const cost = Math.round(revenue * 0.42);
  const profit = revenue - cost;
  const riskScore = 62;

  return (
    <div>
      <div className="mb-4">
        <h2 className="font-display mb-1" style={{ fontSize: "1.6rem", fontWeight: 700 }}>Crop Yield Prediction</h2>
        <p className="text-soft mb-0" style={{ fontSize: "0.9rem" }}>Forecast harvest, revenue, and risk before the season ends.</p>
      </div>

      <div className="row g-4">
        <div className="col-lg-4">
          <Card>
            <h6 style={{ fontWeight: 700 }} className="mb-3">Season Inputs</h6>
            <div className="d-flex flex-column gap-3">
              <Select label="Crop" options={CROPS} value={crop} onChange={(e) => setCrop(e.target.value)} />
              <Input label="Area (acres)" type="number" value={area} onChange={(e) => setArea(Number(e.target.value))} />
              <Input label="Sowing Date" type="date" defaultValue="2026-01-12" />
              <Button variant="primary" icon={FiTrendingUp} className="justify-content-center mt-2" onClick={() => setSubmitted(true)}>Predict Yield</Button>
            </div>
          </Card>
        </div>

        <div className="col-lg-8">
          {submitted && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              <div className="row g-3 mb-3">
                <div className="col-6 col-md-3">
                  <Card className="text-center">
                    <div className="text-soft" style={{ fontSize: "0.76rem" }}>Expected Yield</div>
                    <div className="font-display" style={{ fontSize: "1.4rem", fontWeight: 700 }}>{expectedYield} q</div>
                  </Card>
                </div>
                <div className="col-6 col-md-3">
                  <Card className="text-center">
                    <div className="text-soft" style={{ fontSize: "0.76rem" }}>Est. Revenue</div>
                    <div className="font-display" style={{ fontSize: "1.4rem", fontWeight: 700 }}>₹{(revenue / 1000).toFixed(0)}K</div>
                  </Card>
                </div>
                <div className="col-6 col-md-3">
                  <Card className="text-center">
                    <div className="text-soft" style={{ fontSize: "0.76rem" }}>Est. Profit</div>
                    <div className="font-display" style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--clr-primary)" }}>₹{(profit / 1000).toFixed(0)}K</div>
                  </Card>
                </div>
                <div className="col-6 col-md-3">
                  <Card className="text-center d-flex flex-column align-items-center">
                    <div className="text-soft mb-1" style={{ fontSize: "0.76rem" }}>Risk Meter</div>
                    <GrowthRing value={riskScore} size={62} stroke={6} color="var(--clr-accent-dark)" sublabel="moderate" />
                  </Card>
                </div>
              </div>

              <ChartCard title="Predicted vs Actual Yield" subtitle="Quintals per acre, by season">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={yieldData.history}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                    <XAxis dataKey="season" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: "0.78rem" }} />
                    <Line type="monotone" dataKey="predicted" name="Predicted" stroke="#F9A825" strokeWidth={2.5} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="actual" name="Actual" stroke="#2E7D32" strokeWidth={2.5} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </ChartCard>

              <Card className="mt-3">
                <h6 style={{ fontWeight: 700 }} className="mb-3">Risk Factors</h6>
                <div className="d-flex flex-column gap-2">
                  {yieldData.riskFactors.map((r) => (
                    <div key={r.factor} className="d-flex justify-content-between align-items-center pb-2" style={{ borderBottom: "1px solid var(--clr-border)" }}>
                      <span style={{ fontSize: "0.87rem" }}>{r.factor}</span>
                      <span
                        className="font-mono"
                        style={{
                          fontSize: "0.72rem", fontWeight: 700, padding: "0.2rem 0.6rem", borderRadius: 999,
                          color: r.level === "High" ? "var(--clr-danger)" : r.level === "Medium" ? "var(--clr-accent-dark)" : "var(--clr-primary)",
                          background: r.level === "High" ? "rgba(198,40,40,0.1)" : r.level === "Medium" ? "rgba(249,168,37,0.14)" : "rgba(46,125,50,0.1)",
                        }}
                      >
                        {r.level}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

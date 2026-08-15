import { useState } from "react";
import { FiDroplet } from "react-icons/fi";
import Card from "../components/Card";
import Button from "../components/Button";
import { Input, Select } from "../components/Input";
import GrowthRing from "../components/GrowthRing";
import seedWater from "../data/seedWater.json";

const CROPS = Object.keys(seedWater.waterRates);
const SOILS = Object.keys(seedWater.soilFactor);
const WEATHERS = Object.keys(seedWater.weatherFactor);

export default function WaterCalculator() {
  const [crop, setCrop] = useState("Rice");
  const [area, setArea] = useState(3);
  const [soil, setSoil] = useState("Clay");
  const [climate, setClimate] = useState("Normal");

  const rate = seedWater.waterRates[crop];
  const soilF = seedWater.soilFactor[soil];
  const weatherF = seedWater.weatherFactor[climate];
  const daily = Math.round(rate.litersPerAcrePerDay * area * soilF * weatherF);
  const weekly = daily * 7;
  const total = daily * 120; // full season estimate
  const cost = Math.round((total / 1000) * rate.costPerKilo);
  const efficiencyScore = Math.round(100 - (weatherF - 1) * 40 - (soilF - 1) * 20);

  return (
    <div>
      <div className="mb-4">
        <h2 className="font-display mb-1" style={{ fontSize: "1.6rem", fontWeight: 700 }}>Water Requirement Calculator</h2>
        <p className="text-soft mb-0" style={{ fontSize: "0.9rem" }}>Plan water use precisely across the full growing season.</p>
      </div>

      <div className="row g-4">
        <div className="col-lg-5">
          <Card>
            <h6 style={{ fontWeight: 700 }} className="mb-3">Field Conditions</h6>
            <div className="d-flex flex-column gap-3">
              <Select label="Crop" options={CROPS} value={crop} onChange={(e) => setCrop(e.target.value)} />
              <Input label="Area (acres)" type="number" min="0.1" step="0.1" value={area} onChange={(e) => setArea(Number(e.target.value))} />
              <Select label="Soil Type" options={SOILS} value={soil} onChange={(e) => setSoil(e.target.value)} />
              <Select label="Weather Pattern" options={WEATHERS} value={climate} onChange={(e) => setClimate(e.target.value)} />
              <Button variant="primary" icon={FiDroplet} className="justify-content-center mt-2">Calculate</Button>
            </div>
          </Card>
        </div>

        <div className="col-lg-7">
          <div className="row g-3">
            <div className="col-md-4">
              <Card className="text-center">
                <div className="text-soft" style={{ fontSize: "0.78rem" }}>Daily Water</div>
                <div className="font-display" style={{ fontSize: "1.5rem", fontWeight: 700 }}>{daily.toLocaleString()} L</div>
              </Card>
            </div>
            <div className="col-md-4">
              <Card className="text-center">
                <div className="text-soft" style={{ fontSize: "0.78rem" }}>Weekly Water</div>
                <div className="font-display" style={{ fontSize: "1.5rem", fontWeight: 700 }}>{weekly.toLocaleString()} L</div>
              </Card>
            </div>
            <div className="col-md-4">
              <Card className="text-center">
                <div className="text-soft" style={{ fontSize: "0.78rem" }}>Total (Season)</div>
                <div className="font-display" style={{ fontSize: "1.5rem", fontWeight: 700 }}>{(total / 1000).toFixed(0)}K L</div>
              </Card>
            </div>
            <div className="col-md-6">
              <Card className="text-center h-100 d-flex flex-column align-items-center justify-content-center">
                <div className="text-soft mb-2" style={{ fontSize: "0.8rem" }}>Water Use Efficiency</div>
                <GrowthRing value={efficiencyScore} size={100} stroke={9} />
              </Card>
            </div>
            <div className="col-md-6">
              <Card className="text-center h-100 d-flex flex-column justify-content-center" style={{ background: "var(--clr-info)" }}>
                <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.85)" }}>Estimated Water Cost</div>
                <div className="font-display" style={{ fontSize: "1.9rem", fontWeight: 700, color: "#fff" }}>₹{cost.toLocaleString()}</div>
                <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.75)" }}>for the full season</div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

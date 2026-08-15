import { useState } from "react";
import { FiPackage } from "react-icons/fi";
import { GiWheat } from "react-icons/gi";
import Card from "../components/Card";
import Button from "../components/Button";
import { Input, Select } from "../components/Input";
import seedWater from "../data/seedWater.json";

const CROPS = Object.keys(seedWater.seedRates);
const UNITS = ["Acres", "Hectares", "Bigha"];
const TO_ACRES = { Acres: 1, Hectares: 2.471, Bigha: 0.4 };

export default function SeedCalculator() {
  const [crop, setCrop] = useState("Wheat");
  const [area, setArea] = useState(2);
  const [unit, setUnit] = useState("Acres");

  const rate = seedWater.seedRates[crop];
  const acres = area * TO_ACRES[unit];
  const requiredSeeds = +(rate.seedsPerAcre * acres).toFixed(1);
  const estimatedCost = Math.round(requiredSeeds * rate.costPerKg);
  const estimatedPlants = Math.round((acres * 43560) / (rate.spacingCm * 0.0328 * 2));

  return (
    <div>
      <div className="mb-4">
        <h2 className="font-display mb-1" style={{ fontSize: "1.6rem", fontWeight: 700 }}>Seed Requirement Calculator</h2>
        <p className="text-soft mb-0" style={{ fontSize: "0.9rem" }}>Estimate exactly how much seed you'll need before sowing.</p>
      </div>

      <div className="row g-4">
        <div className="col-lg-5">
          <Card>
            <h6 style={{ fontWeight: 700 }} className="mb-3">Inputs</h6>
            <div className="d-flex flex-column gap-3">
              <Select label="Crop" options={CROPS} value={crop} onChange={(e) => setCrop(e.target.value)} />
              <Input label="Area" type="number" min="0.1" step="0.1" value={area} onChange={(e) => setArea(Number(e.target.value))} />
              <Select label="Unit" options={UNITS} value={unit} onChange={(e) => setUnit(e.target.value)} />
              <Button variant="primary" icon={FiPackage} className="justify-content-center mt-2">Calculate</Button>
            </div>
          </Card>
        </div>

        <div className="col-lg-7">
          <div className="row g-3">
            <div className="col-md-6">
              <Card className="text-center h-100 d-flex flex-column justify-content-center">
                <GiWheat size={30} color="var(--clr-primary)" className="mx-auto mb-2" />
                <div className="text-soft" style={{ fontSize: "0.8rem" }}>Required Seeds</div>
                <div className="font-display" style={{ fontSize: "1.8rem", fontWeight: 700 }}>{requiredSeeds} {rate.unit}</div>
              </Card>
            </div>
            <div className="col-md-6">
              <Card className="text-center h-100 d-flex flex-column justify-content-center">
                <div className="text-soft" style={{ fontSize: "0.8rem" }}>Estimated Plants</div>
                <div className="font-display" style={{ fontSize: "1.8rem", fontWeight: 700 }}>{estimatedPlants.toLocaleString()}</div>
              </Card>
            </div>
            <div className="col-md-6">
              <Card className="text-center h-100 d-flex flex-column justify-content-center">
                <div className="text-soft" style={{ fontSize: "0.8rem" }}>Recommended Spacing</div>
                <div className="font-display" style={{ fontSize: "1.8rem", fontWeight: 700 }}>{rate.spacingCm} cm</div>
              </Card>
            </div>
            <div className="col-md-6">
              <Card className="text-center h-100 d-flex flex-column justify-content-center" style={{ background: "var(--clr-primary)" }}>
                <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.8)" }}>Estimated Cost</div>
                <div className="font-display" style={{ fontSize: "1.8rem", fontWeight: 700, color: "#fff" }}>₹{estimatedCost.toLocaleString()}</div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

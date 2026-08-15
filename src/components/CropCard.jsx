import { GiWheat, GiRiceCooker, GiSugarCane, GiCottonFlower, GiCorn } from "react-icons/gi";
import GrowthRing from "./GrowthRing";
import Card from "./Card";

const ICONS = { wheat: GiWheat, rice: GiRiceCooker, sugarcane: GiSugarCane, cotton: GiCottonFlower, maize: GiCorn };

export default function CropCard({ crop }) {
  const Icon = ICONS[crop.icon] || GiWheat;
  const healthColor = crop.healthScore >= 80 ? "var(--clr-primary)" : crop.healthScore >= 60 ? "var(--clr-accent)" : "var(--clr-danger)";

  return (
    <Card className="h-100">
      <div className="d-flex justify-content-between align-items-start">
        <div className="d-flex gap-3">
          <div
            className="d-flex align-items-center justify-content-center flex-shrink-0"
            style={{ width: 48, height: 48, borderRadius: 14, background: "rgba(46,125,50,0.1)" }}
          >
            <Icon size={24} color="var(--clr-primary)" />
          </div>
          <div>
            <div style={{ fontWeight: 700 }}>{crop.name}</div>
            <div className="text-soft" style={{ fontSize: "0.8rem" }}>{crop.variety}</div>
            <span
              className="d-inline-block mt-1 font-mono"
              style={{ fontSize: "0.68rem", background: "var(--clr-bg-alt)", padding: "0.15rem 0.55rem", borderRadius: 999 }}
            >
              {crop.stage}
            </span>
          </div>
        </div>
        <GrowthRing value={crop.healthScore} size={64} stroke={6} color={healthColor} label={`${crop.healthScore}`} unit="" />
      </div>
      <div className="d-flex justify-content-between mt-3 pt-3" style={{ borderTop: "1px solid var(--clr-border)", fontSize: "0.78rem" }}>
        <span className="text-soft">Area: <strong className="font-mono" style={{ color: "var(--clr-ink)" }}>{crop.areaAcres} ac</strong></span>
        <span className="text-soft">Harvest: <strong className="font-mono" style={{ color: "var(--clr-ink)" }}>{crop.expectedHarvest}</strong></span>
      </div>
    </Card>
  );
}

import { FiStar, FiHeart } from "react-icons/fi";
import { useState } from "react";
import Card from "./Card";
import Button from "./Button";

const EMOJI = {
  rice: "🌾", wheat: "🌾", mango: "🥭", cotton: "☁️", jaggery: "🍯",
  "maize-seed": "🌽", compost: "🪱", drip: "💧", turmeric: "🟡",
};

export default function MarketplaceCard({ product, onAdd }) {
  const [wished, setWished] = useState(false);

  return (
    <Card className="h-100 d-flex flex-column" hover>
      <div className="d-flex justify-content-between align-items-start">
        <div
          className="d-flex align-items-center justify-content-center"
          style={{ width: 64, height: 64, borderRadius: 16, background: "var(--clr-bg-alt)", fontSize: "1.8rem" }}
        >
          {EMOJI[product.img] || "🌱"}
        </div>
        <button
          onClick={() => setWished((w) => !w)}
          aria-label="Add to wishlist"
          style={{ background: "none", border: "none" }}
        >
          <FiHeart size={19} color={wished ? "var(--clr-danger)" : "var(--clr-ink-soft)"} fill={wished ? "var(--clr-danger)" : "none"} />
        </button>
      </div>

      <div className="mt-3 flex-grow-1">
        <div className="section-eyebrow" style={{ fontSize: "0.65rem" }}>{product.category}</div>
        <h6 className="mt-1 mb-1" style={{ fontWeight: 700 }}>{product.name}</h6>
        <div className="text-soft" style={{ fontSize: "0.78rem" }}>{product.seller}</div>
        <div className="d-flex align-items-center gap-1 mt-1" style={{ fontSize: "0.8rem" }}>
          <FiStar size={13} color="var(--clr-accent-dark)" fill="var(--clr-accent)" />
          {product.rating} <span className="text-soft">· {product.stock} in stock</span>
        </div>
      </div>

      <div className="d-flex align-items-center justify-content-between mt-3 pt-3" style={{ borderTop: "1px solid var(--clr-border)" }}>
        <div className="font-mono" style={{ fontWeight: 700 }}>
          ₹{product.price}<span className="text-soft" style={{ fontWeight: 400, fontSize: "0.75rem" }}>/{product.unit}</span>
        </div>
        <Button variant="primary" style={{ padding: "0.45rem 1rem", fontSize: "0.82rem" }} onClick={() => onAdd?.(product)}>
          Add
        </Button>
      </div>
    </Card>
  );
}

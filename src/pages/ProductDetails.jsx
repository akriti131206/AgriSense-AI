import { useParams, useNavigate } from "react-router-dom";
import { FiStar, FiHeart, FiShoppingCart, FiArrowLeft, FiTruck, FiShield } from "react-icons/fi";
import { useState } from "react";
import Card from "../components/Card";
import Button from "../components/Button";
import { EmptyState } from "../components/States";
import { useToast } from "../context/ToastContext";
import products from "../data/marketplace.json";

const EMOJI = {
  rice: "🌾", wheat: "🌾", mango: "🥭", cotton: "☁️", jaggery: "🍯",
  "maize-seed": "🌽", compost: "🪱", drip: "💧", turmeric: "🟡",
};

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [qty, setQty] = useState(1);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return <EmptyState title="Product not found" message="This listing may have been removed." action={<Button variant="primary" className="mt-3" onClick={() => navigate("/marketplace")}>Back to Marketplace</Button>} />;
  }

  return (
    <div>
      <button onClick={() => navigate(-1)} className="d-flex align-items-center gap-1 mb-3" style={{ background: "none", border: "none", color: "var(--clr-primary)", fontWeight: 600, fontSize: "0.88rem" }}>
        <FiArrowLeft /> Back
      </button>

      <div className="row g-4">
        <div className="col-lg-5">
          <Card className="d-flex align-items-center justify-content-center" style={{ height: 340, fontSize: "6rem" }}>
            {EMOJI[product.img] || "🌱"}
          </Card>
        </div>
        <div className="col-lg-7">
          <div className="section-eyebrow">{product.category}</div>
          <h2 className="font-display mt-1" style={{ fontWeight: 700 }}>{product.name}</h2>
          <div className="d-flex align-items-center gap-2 mt-1">
            <FiStar color="var(--clr-accent-dark)" fill="var(--clr-accent)" size={16} />
            <span style={{ fontWeight: 600, fontSize: "0.9rem" }}>{product.rating}</span>
            <span className="text-soft" style={{ fontSize: "0.85rem" }}>· {product.stock} in stock · Sold by {product.seller}</span>
          </div>

          <div className="font-display mt-3" style={{ fontSize: "2rem", fontWeight: 700 }}>
            ₹{product.price} <span className="text-soft" style={{ fontSize: "1rem", fontWeight: 400 }}>/ {product.unit}</span>
          </div>

          <p className="text-soft mt-2" style={{ fontSize: "0.92rem", maxWidth: 480 }}>
            Freshly harvested and quality-checked. Sourced directly from {product.seller}, with full traceability back to the farm.
          </p>

          <div className="d-flex flex-wrap gap-2 my-3">
            {product.tags.map((t) => (
              <span key={t} className="font-mono" style={{ fontSize: "0.72rem", background: "var(--clr-bg-alt)", padding: "0.3rem 0.7rem", borderRadius: 999 }}>#{t}</span>
            ))}
          </div>

          <div className="d-flex align-items-center gap-3 mb-4">
            <div className="d-flex align-items-center" style={{ border: "1.5px solid var(--clr-border)", borderRadius: 12 }}>
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} style={{ width: 38, height: 38, border: "none", background: "none", fontSize: "1.1rem" }}>−</button>
              <span style={{ width: 36, textAlign: "center", fontWeight: 600 }}>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} style={{ width: 38, height: 38, border: "none", background: "none", fontSize: "1.1rem" }}>+</button>
            </div>
            <Button variant="primary" icon={FiShoppingCart} onClick={() => showToast(`Added ${qty} × ${product.name} to cart`)}>Add to Cart</Button>
            <button aria-label="Wishlist" style={{ background: "none", border: "1.5px solid var(--clr-border)", borderRadius: 12, width: 44, height: 44 }}>
              <FiHeart size={18} />
            </button>
          </div>

          <div className="d-flex gap-4">
            <div className="d-flex align-items-center gap-2" style={{ fontSize: "0.83rem" }}>
              <FiTruck color="var(--clr-primary)" /> Delivered in 2-4 days
            </div>
            <div className="d-flex align-items-center gap-2" style={{ fontSize: "0.83rem" }}>
              <FiShield color="var(--clr-primary)" /> Quality guaranteed
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

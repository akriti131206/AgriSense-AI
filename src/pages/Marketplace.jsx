import { useMemo, useState } from "react";
import { FiSearch, FiPlus } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import Card from "../components/Card";
import Button from "../components/Button";
import { Select } from "../components/Input";
import MarketplaceCard from "../components/MarketplaceCard";
import { Modal, Pagination } from "../components/UIKit";
import { EmptyState } from "../components/States";
import { useToast } from "../context/ToastContext";
import products from "../data/marketplace.json";

const CATEGORIES = ["All", ...new Set(products.map((p) => p.category))];
const SORTS = ["Recommended", "Price: Low to High", "Price: High to Low", "Rating"];
const PAGE_SIZE = 6;

export default function Marketplace() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("Recommended");
  const [page, setPage] = useState(1);
  const [showAdd, setShowAdd] = useState(false);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));
    if (category !== "All") list = list.filter((p) => p.category === category);
    if (sort === "Price: Low to High") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "Price: High to Low") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "Rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [query, category, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <div>
          <h2 className="font-display mb-1" style={{ fontSize: "1.6rem", fontWeight: 700 }}>Marketplace</h2>
          <p className="text-soft mb-0" style={{ fontSize: "0.9rem" }}>Buy and sell farm produce directly, no middlemen.</p>
        </div>
        <Button variant="primary" icon={FiPlus} onClick={() => setShowAdd(true)}>Add Product</Button>
      </div>

      <Card className="mb-4">
        <div className="row g-3 align-items-end">
          <div className="col-md-5">
            <label className="text-soft d-block mb-1" style={{ fontSize: "0.82rem", fontWeight: 500 }}>Search</label>
            <div style={{ position: "relative" }}>
              <FiSearch size={16} style={{ position: "absolute", left: 14, top: 12, color: "var(--clr-ink-soft)" }} />
              <input
                value={query}
                onChange={(e) => { setQuery(e.target.value); setPage(1); }}
                placeholder="Search products…"
                style={{ width: "100%", paddingLeft: 38, paddingTop: 10, paddingBottom: 10, borderRadius: 12, border: "1.5px solid var(--clr-border)", fontSize: "0.9rem" }}
              />
            </div>
          </div>
          <div className="col-6 col-md-3">
            <Select label="Category" options={CATEGORIES} value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }} />
          </div>
          <div className="col-6 col-md-4">
            <Select label="Sort by" options={SORTS} value={sort} onChange={(e) => setSort(e.target.value)} />
          </div>
        </div>
      </Card>

      {pageItems.length === 0 ? (
        <EmptyState title="No products found" message="Try a different search term or category." />
      ) : (
        <>
          <div className="row g-3">
            {pageItems.map((p) => (
              <div className="col-6 col-md-4 col-lg-4" key={p.id}>
                <div onClick={() => navigate(`/marketplace/${p.id}`)} style={{ cursor: "pointer" }}>
                  <MarketplaceCard product={p} onAdd={(prod) => { showToast(`${prod.name} added to cart`); }} />
                </div>
              </div>
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </>
      )}

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="List a New Product" footer={
        <>
          <Button variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
          <Button variant="primary" onClick={() => { setShowAdd(false); showToast("Product listed successfully!"); }}>List Product</Button>
        </>
      }>
        <div className="d-flex flex-column gap-3">
          <input placeholder="Product name" style={{ padding: "0.6rem 0.9rem", borderRadius: 12, border: "1.5px solid var(--clr-border)" }} />
          <div className="row g-2">
            <div className="col-6"><input placeholder="Price (₹)" style={{ width: "100%", padding: "0.6rem 0.9rem", borderRadius: 12, border: "1.5px solid var(--clr-border)" }} /></div>
            <div className="col-6"><input placeholder="Unit (kg, dozen…)" style={{ width: "100%", padding: "0.6rem 0.9rem", borderRadius: 12, border: "1.5px solid var(--clr-border)" }} /></div>
          </div>
          <textarea placeholder="Description" rows={3} style={{ padding: "0.6rem 0.9rem", borderRadius: 12, border: "1.5px solid var(--clr-border)" }} />
        </div>
      </Modal>
    </div>
  );
}

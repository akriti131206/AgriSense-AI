import { FiShoppingBag, FiHeart, FiPackage, FiClock } from "react-icons/fi";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import StatCard from "../components/StatCard";
import ChartCard from "../components/ChartCard";
import Card from "../components/Card";
import { Table } from "../components/UIKit";
import marketplace from "../data/marketplace.json";

const orders = [
  { id: "ORD-1042", item: "Organic Basmati Rice · 40kg", status: "Delivered", amount: "₹2,720", date: "Jul 6, 2026" },
  { id: "ORD-1041", item: "Alphonso Mangoes · 2 dozen", status: "In Transit", amount: "₹1,100", date: "Jul 8, 2026" },
  { id: "ORD-1039", item: "Vermicompost · 25kg", status: "Delivered", amount: "₹450", date: "Jun 29, 2026" },
  { id: "ORD-1035", item: "Fresh Turmeric · 10kg", status: "Processing", amount: "₹950", date: "Jul 9, 2026" },
];

const purchaseAnalytics = [
  { month: "Feb", spend: 4200 }, { month: "Mar", spend: 6100 }, { month: "Apr", spend: 3800 },
  { month: "May", spend: 8900 }, { month: "Jun", spend: 5200 }, { month: "Jul", spend: 7400 },
];

const statusColor = { Delivered: "var(--clr-primary)", "In Transit": "var(--clr-info)", Processing: "var(--clr-accent-dark)" };

export default function BuyerDashboard() {
  return (
    <div>
      <div className="mb-4">
        <h2 className="font-display mb-1" style={{ fontSize: "1.6rem", fontWeight: 700 }}>Welcome back, Ananya 🛒</h2>
        <p className="text-soft mb-0" style={{ fontSize: "0.9rem" }}>Track your orders and discover fresh produce.</p>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-6 col-lg-3"><StatCard icon={FiShoppingBag} label="Total Orders" value={24} /></div>
        <div className="col-6 col-lg-3"><StatCard icon={FiHeart} label="Wishlist Items" value={7} accent="accent" /></div>
        <div className="col-6 col-lg-3"><StatCard icon={FiPackage} label="In Transit" value={2} /></div>
        <div className="col-6 col-lg-3"><StatCard icon={FiClock} label="Avg Delivery (days)" value={3.2} decimals={1} accent="accent" /></div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-lg-7">
          <Card>
            <h5 style={{ fontWeight: 700 }} className="mb-3">Recent Purchases</h5>
            <Table
              columns={[
                { key: "id", label: "Order" },
                { key: "item", label: "Item" },
                { key: "status", label: "Status", render: (r) => <span style={{ color: statusColor[r.status], fontWeight: 600, fontSize: "0.8rem" }}>{r.status}</span> },
                { key: "amount", label: "Amount" },
              ]}
              rows={orders}
            />
          </Card>
        </div>
        <div className="col-lg-5">
          <ChartCard title="Purchase Analytics" subtitle="Monthly spend (₹)">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={purchaseAnalytics}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="spend" stroke="#2E7D32" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>

      <h5 style={{ fontWeight: 700 }} className="mb-3">Recommended for You</h5>
      <div className="row g-3">
        {marketplace.slice(0, 4).map((p) => (
          <div className="col-6 col-md-3" key={p.id}>
            <Card className="text-center">
              <div style={{ fontSize: "2.2rem" }}>🌱</div>
              <div style={{ fontWeight: 700, fontSize: "0.85rem" }} className="mt-2">{p.name}</div>
              <div className="text-soft" style={{ fontSize: "0.78rem" }}>₹{p.price}/{p.unit}</div>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}

import { FiDroplet, FiCamera, FiDollarSign, FiShoppingBag, FiPlus, FiArrowRight } from "react-icons/fi";
import { GiWheat } from "react-icons/gi";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, CartesianGrid } from "recharts";
import { Link } from "react-router-dom";
import StatCard from "../components/StatCard";
import ChartCard from "../components/ChartCard";
import CropCard from "../components/CropCard";
import Card from "../components/Card";
import Button from "../components/Button";
import { Table } from "../components/UIKit";
import crops from "../data/crops.json";
import diseaseData from "../data/diseases.json";
import yieldData from "../data/yield.json";
import expensesData from "../data/expenses.json";

const activities = [
  { id: 1, text: "Disease scan completed for Wheat field", time: "2 hours ago" },
  { id: 2, text: "Irrigation schedule updated for Rice", time: "5 hours ago" },
  { id: 3, text: "New order received on Marketplace (₹4,200)", time: "Yesterday" },
  { id: 4, text: "Yield prediction refreshed for Cotton", time: "2 days ago" },
];

export default function FarmerDashboard() {
  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <div>
          <h2 className="font-display mb-1" style={{ fontSize: "1.6rem", fontWeight: 700 }}>Good morning, Ravi 🌾</h2>
          <p className="text-soft mb-0" style={{ fontSize: "0.9rem" }}>Here's how your fields are doing today.</p>
        </div>
        <Button variant="primary" icon={FiPlus}>Add Crop</Button>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-6 col-lg-3"><StatCard icon={GiWheat} label="Active Crops" value={crops.length} /></div>
        <div className="col-6 col-lg-3"><StatCard icon={FiCamera} label="Disease Reports" value={diseaseData.history.length} accent="accent" /></div>
        <div className="col-6 col-lg-3"><StatCard icon={FiDroplet} label="Water Used (L)" value={128000} suffix="" /></div>
        <div className="col-6 col-lg-3"><StatCard icon={FiDollarSign} label="Est. Profit (₹)" value={38900} accent="accent" /></div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-lg-7">
          <ChartCard title="Crop Health Trend" subtitle="Average health score across all crops">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={[{ w: "Wk1", h: 70 }, { w: "Wk2", h: 74 }, { w: "Wk3", h: 78 }, { w: "Wk4", h: 76 }, { w: "Wk5", h: 82 }, { w: "Wk6", h: 88 }]}>
                <defs>
                  <linearGradient id="healthGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2E7D32" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#2E7D32" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                <XAxis dataKey="w" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} domain={[50, 100]} />
                <Tooltip />
                <Area type="monotone" dataKey="h" stroke="#2E7D32" strokeWidth={2.5} fill="url(#healthGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
        <div className="col-lg-5">
          <ChartCard title="Weekly Expenses" subtitle="Last 6 months (₹)">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={expensesData.monthly}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="expense" fill="#F9A825" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0" style={{ fontWeight: 700 }}>Your Crops</h5>
        <Link to="/yield-prediction" className="d-flex align-items-center gap-1" style={{ fontSize: "0.85rem", color: "var(--clr-primary)", fontWeight: 600 }}>
          View predictions <FiArrowRight size={14} />
        </Link>
      </div>
      <div className="row g-3 mb-4">
        {crops.map((c) => (
          <div className="col-12 col-md-6 col-lg-4" key={c.id}><CropCard crop={c} /></div>
        ))}
      </div>

      <div className="row g-3">
        <div className="col-lg-7">
          <Card>
            <h5 style={{ fontWeight: 700 }} className="mb-3">Recent Activity</h5>
            <div className="d-flex flex-column gap-3">
              {activities.map((a) => (
                <div key={a.id} className="d-flex justify-content-between align-items-center pb-2" style={{ borderBottom: "1px solid var(--clr-border)" }}>
                  <span style={{ fontSize: "0.87rem" }}>{a.text}</span>
                  <span className="text-soft flex-shrink-0 ms-2" style={{ fontSize: "0.76rem" }}>{a.time}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
        <div className="col-lg-5">
          <Card>
            <h5 style={{ fontWeight: 700 }} className="mb-3">Quick Actions</h5>
            <div className="d-flex flex-column gap-2">
              <Button variant="ghost" as={Link} to="/disease-detection" className="justify-content-center">Scan for Disease</Button>
              <Button variant="ghost" as={Link} to="/irrigation-advisor" className="justify-content-center">Plan Irrigation</Button>
              <Button variant="ghost" as={Link} to="/marketplace" className="justify-content-center">List Produce</Button>
              <Button variant="ghost" as={Link} to="/cost-estimator" className="justify-content-center">Estimate Costs</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

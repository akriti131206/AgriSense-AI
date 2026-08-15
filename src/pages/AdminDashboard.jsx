import { FiUsers, FiShoppingBag, FiCamera, FiDollarSign } from "react-icons/fi";
import { GiFarmTractor } from "react-icons/gi";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell, Legend } from "recharts";
import StatCard from "../components/StatCard";
import ChartCard from "../components/ChartCard";
import analytics from "../data/analytics.json";

const COLORS = ["#2E7D32", "#F9A825", "#1565C0", "#8D6E63", "#00897B"];

export default function AdminDashboard() {
  const s = analytics.adminSummary;
  return (
    <div>
      <div className="mb-4">
        <h2 className="font-display mb-1" style={{ fontSize: "1.6rem", fontWeight: 700 }}>Platform Overview</h2>
        <p className="text-soft mb-0" style={{ fontSize: "0.9rem" }}>System-wide metrics across all users and markets.</p>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-6 col-lg-3"><StatCard icon={FiUsers} label="Total Users" value={s.totalUsers} /></div>
        <div className="col-6 col-lg-3"><StatCard icon={GiFarmTractor} label="Farmers" value={s.farmers} /></div>
        <div className="col-6 col-lg-3"><StatCard icon={FiShoppingBag} label="Listings" value={s.listings} accent="accent" /></div>
        <div className="col-6 col-lg-3"><StatCard icon={FiDollarSign} label="Revenue (₹)" value={s.revenueInr / 100000} decimals={1} suffix="L" accent="accent" /></div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-lg-7">
          <ChartCard title="User Growth" subtitle="Farmers vs. buyers over time">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics.userGrowth}>
                <defs>
                  <linearGradient id="farmerGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2E7D32" stopOpacity={0.4} /><stop offset="100%" stopColor="#2E7D32" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="buyerGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F9A825" stopOpacity={0.4} /><stop offset="100%" stopColor="#F9A825" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="farmers" stroke="#2E7D32" fill="url(#farmerGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="buyers" stroke="#F9A825" fill="url(#buyerGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
        <div className="col-lg-5">
          <ChartCard title="Marketplace by Category" subtitle="Active listings">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={analytics.marketplaceStats} dataKey="listings" nameKey="category" innerRadius={55} outerRadius={90} paddingAngle={3}>
                  {analytics.marketplaceStats.map((entry, i) => <Cell key={entry.category} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: "0.75rem" }} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-12">
          <ChartCard title="Diseases Detected" subtitle="Platform-wide, per month" height={240}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics.diseaseTrends}>
                <defs>
                  <linearGradient id="diseaseGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C62828" stopOpacity={0.3} /><stop offset="100%" stopColor="#C62828" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="cases" stroke="#C62828" fill="url(#diseaseGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>
    </div>
  );
}

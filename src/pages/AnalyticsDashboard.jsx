import { AreaChart, Area, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import ChartCard from "../components/ChartCard";
import analytics from "../data/analytics.json";
import expensesData from "../data/expenses.json";
import yieldData from "../data/yield.json";

export default function AnalyticsDashboard() {
  return (
    <div>
      <div className="mb-4">
        <h2 className="font-display mb-1" style={{ fontSize: "1.6rem", fontWeight: 700 }}>Analytics Dashboard</h2>
        <p className="text-soft mb-0" style={{ fontSize: "0.9rem" }}>A full picture of your farm's performance.</p>
      </div>

      <div className="row g-3">
        <div className="col-lg-6">
          <ChartCard title="Crop Growth" subtitle="Height (cm) over time">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics.cropGrowth}>
                <defs>
                  <linearGradient id="growthGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2E7D32" stopOpacity={0.35} /><stop offset="100%" stopColor="#2E7D32" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                <XAxis dataKey="week" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="height" stroke="#2E7D32" fill="url(#growthGrad)" strokeWidth={2.5} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
        <div className="col-lg-6">
          <ChartCard title="Yield: Predicted vs Actual" subtitle="Quintals per acre">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={yieldData.history}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                <XAxis dataKey="season" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="predicted" stroke="#F9A825" strokeWidth={2.5} />
                <Line type="monotone" dataKey="actual" stroke="#2E7D32" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
        <div className="col-lg-6">
          <ChartCard title="Expenses" subtitle="Monthly (₹)">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={expensesData.monthly}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="expense" fill="#C62828" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
        <div className="col-lg-6">
          <ChartCard title="Revenue" subtitle="Monthly (₹)">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={expensesData.monthly}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="revenue" fill="#2E7D32" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
        <div className="col-lg-6">
          <ChartCard title="Disease Trends" subtitle="Cases per month">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics.diseaseTrends}>
                <defs>
                  <linearGradient id="diseaseGrad2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C62828" stopOpacity={0.3} /><stop offset="100%" stopColor="#C62828" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="cases" stroke="#C62828" fill="url(#diseaseGrad2)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
        <div className="col-lg-6">
          <ChartCard title="Water Usage" subtitle="Liters per month">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.waterUsage}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="liters" fill="#1565C0" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>
    </div>
  );
}

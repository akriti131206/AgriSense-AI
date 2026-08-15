import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from "recharts";
import { FiPercent } from "react-icons/fi";
import Card from "../components/Card";
import ChartCard from "../components/ChartCard";
import StatCard from "../components/StatCard";
import expensesData from "../data/expenses.json";

const totalCost = expensesData.breakdown.reduce((s, x) => s + x.value, 0);
const totalRevenue = expensesData.monthly.reduce((s, x) => s + x.revenue, 0);
const profit = totalRevenue - totalCost;
const roi = ((profit / totalCost) * 100).toFixed(1);

export default function CostEstimator() {
  return (
    <div>
      <div className="mb-4">
        <h2 className="font-display mb-1" style={{ fontSize: "1.6rem", fontWeight: 700 }}>Farming Cost Estimator</h2>
        <p className="text-soft mb-0" style={{ fontSize: "0.9rem" }}>See exactly where your money goes, and what's left over.</p>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-6 col-lg-3"><StatCard icon={FiPercent} label="Total Cost (₹)" value={totalCost} /></div>
        <div className="col-6 col-lg-3"><StatCard icon={FiPercent} label="Total Revenue (₹)" value={totalRevenue} accent="accent" /></div>
        <div className="col-6 col-lg-3"><StatCard icon={FiPercent} label="Net Profit (₹)" value={profit} /></div>
        <div className="col-6 col-lg-3"><StatCard icon={FiPercent} label="ROI" value={Number(roi)} decimals={1} suffix="%" accent="accent" /></div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-lg-5">
          <ChartCard title="Cost Breakdown" subtitle="By category (₹)">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={expensesData.breakdown} dataKey="value" nameKey="name" innerRadius={55} outerRadius={95} paddingAngle={2}>
                  {expensesData.breakdown.map((e) => <Cell key={e.name} fill={e.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
        <div className="col-lg-7">
          <ChartCard title="Expenses vs Revenue" subtitle="Monthly (₹)">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={expensesData.monthly}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: "0.78rem" }} />
                <Bar dataKey="expense" name="Expense" fill="#C62828" radius={[6, 6, 0, 0]} />
                <Bar dataKey="revenue" name="Revenue" fill="#2E7D32" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>

      <Card>
        <h6 style={{ fontWeight: 700 }} className="mb-3">Cost Summary</h6>
        <div className="d-flex flex-column gap-2">
          {expensesData.breakdown.map((e) => (
            <div key={e.name} className="d-flex align-items-center justify-content-between pb-2" style={{ borderBottom: "1px solid var(--clr-border)" }}>
              <div className="d-flex align-items-center gap-2">
                <span style={{ width: 10, height: 10, borderRadius: "50%", background: e.color, display: "inline-block" }} />
                <span style={{ fontSize: "0.87rem" }}>{e.name}</span>
              </div>
              <span className="font-mono" style={{ fontSize: "0.87rem", fontWeight: 600 }}>₹{e.value.toLocaleString()}</span>
            </div>
          ))}
          <div className="d-flex justify-content-between pt-2">
            <strong style={{ fontSize: "0.92rem" }}>Total</strong>
            <strong className="font-mono" style={{ fontSize: "0.92rem" }}>₹{totalCost.toLocaleString()}</strong>
          </div>
        </div>
      </Card>
    </div>
  );
}

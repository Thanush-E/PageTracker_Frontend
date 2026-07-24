import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, LineChart, Line,
} from "recharts";
import { TrendingUp } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import TopBar from "../components/TopBar";
import DomainAnalytics from "../components/DomainAnalytics";
import LearningDNA from "../components/LearningDNA";
import KnowledgeGraph from "../components/KnowledgeGraph";
import api from "../services/api";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "#0d1130", border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: 10, padding: "10px 14px", fontSize: 13,
    }}>
      <div style={{ color: "#94a3b8", marginBottom: 4 }}>{label}</div>
      <div style={{ color: "#a78bfa", fontWeight: 700 }}>{payload[0].value} pages</div>
    </div>
  );
};

function WeeklyChart() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/dashboard/activity")
      .then((r) => setData(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <motion.div className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
      <div className="card-header">
        <div className="card-title">
          <div className="card-title-icon" style={{ background: "rgba(59,130,246,0.15)" }}>
            <TrendingUp size={14} color="#3b82f6" />
          </div>
          Weekly Activity
        </div>
      </div>
      {loading ? (
        <div className="skeleton" style={{ height: 240 }} />
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={data} barSize={32}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="day" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} width={30} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
            <defs>
              <linearGradient id="barGrad2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>
            <Bar dataKey="count" fill="url(#barGrad2)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </motion.div>
  );
}

function TrendChart() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/dashboard/activity")
      .then((r) => setData(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <motion.div className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
      <div className="card-header">
        <div className="card-title">
          <div className="card-title-icon" style={{ background: "rgba(34,197,94,0.15)" }}>
            <TrendingUp size={14} color="#22c55e" />
          </div>
          Learning Trend
        </div>
      </div>
      {loading ? (
        <div className="skeleton" style={{ height: 240 }} />
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="day" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} width={30} />
            <Tooltip content={<CustomTooltip />} />
            <defs>
              <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#22c55e" />
              </linearGradient>
            </defs>
            <Line
              type="monotone"
              dataKey="count"
              stroke="url(#lineGrad)"
              strokeWidth={3}
              dot={{ fill: "#8b5cf6", r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </motion.div>
  );
}

export default function Analytics() {
  return (
    <MainLayout>
      <TopBar subtitle="Deep dive into your learning patterns" />
      <div className="page-body">
        <motion.div className="page-header" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1>Analytics</h1>
          <p>Insights into your learning behavior</p>
        </motion.div>

        <div className="analytics-grid" style={{ marginBottom: 20 }}>
          <WeeklyChart />
          <TrendChart />
          <DomainAnalytics />
          <LearningDNA />
        </div>

        <KnowledgeGraph />
      </div>
    </MainLayout>
  );
}

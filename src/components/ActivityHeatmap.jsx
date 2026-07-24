import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, Cell,
} from "recharts";
import { Activity } from "lucide-react";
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

export default function ActivityHeatmap() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  useEffect(() => {
    api.get("/dashboard/activity")
      .then((r) => setData(r.data))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const max = Math.max(...data.map((d) => d.count), 1);

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
    >
      <div className="card-header">
        <div className="card-title">
          <div className="card-title-icon" style={{ background: "rgba(59,130,246,0.15)" }}>
            <Activity size={14} color="#3b82f6" />
          </div>
          Weekly Activity
        </div>
        <span className="badge badge-purple">{data.reduce((s, d) => s + d.count, 0)} total</span>
      </div>

      {loading ? (
        <div className="skeleton" style={{ height: 220 }} />
      ) : error ? (
        <div className="empty-state">
          <div className="empty-state-icon">⚠️</div>
          <p style={{ color: "#ef4444" }}>{error}</p>
        </div>
      ) : data.length === 0 ? (
        <div className="empty-state"><div className="empty-state-icon">📊</div><p>No activity data yet</p></div>
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data} barSize={28}>
            <defs>
              <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="day" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} width={30} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
            <Bar dataKey="count" radius={[6, 6, 0, 0]}>
              {data.map((entry, i) => (
                <Cell
                  key={i}
                  fill={entry.count === max ? "url(#barGrad)" : "rgba(139,92,246,0.35)"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </motion.div>
  );
}

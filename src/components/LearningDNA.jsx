import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
} from "recharts";
import { Brain } from "lucide-react";
import api from "../services/api";

const COLORS = ["#8b5cf6", "#3b82f6", "#22c55e", "#f97316", "#ec4899"];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "#0d1130", border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: 10, padding: "10px 14px", fontSize: 13,
    }}>
      <div style={{ color: payload[0].payload.fill, fontWeight: 700 }}>
        {payload[0].name}: {payload[0].value}%
      </div>
    </div>
  );
};

export default function LearningDNA() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  useEffect(() => {
    api.get("/analytics/dna")
      .then((r) => setData(r.data))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.25 }}
    >
      <div className="card-header">
        <div className="card-title">
          <div className="card-title-icon" style={{ background: "rgba(139,92,246,0.15)" }}>
            <Brain size={14} color="#8b5cf6" />
          </div>
          Learning DNA
        </div>
      </div>

      {loading ? (
        <div className="skeleton" style={{ height: 240 }} />
      ) : error ? (
        <div className="empty-state">
          <div className="empty-state-icon">⚠️</div>
          <p style={{ color: "#ef4444" }}>{error}</p>
        </div>
      ) : data.length === 0 ? (
        <div className="empty-state"><div className="empty-state-icon">🧬</div><p>No DNA data yet</p></div>
      ) : (
        <>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
              >
                {data.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 16px", marginTop: 8 }}>
            {data.map((d, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: COLORS[i % COLORS.length] }} />
                <span style={{ color: "var(--text-muted)" }}>{d.name}</span>
                <span style={{ color: "var(--text)", fontWeight: 600 }}>{d.value}%</span>
              </div>
            ))}
          </div>
        </>
      )}
    </motion.div>
  );
}

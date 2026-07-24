import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Flame, Clock, Trophy } from "lucide-react";
import api from "../services/api";

const CARDS = [
  { key: "totalPages", label: "Pages Tracked", icon: BookOpen, color: "#8b5cf6", bg: "rgba(139,92,246,0.15)" },
  { key: "streak", label: "Day Streak", icon: Flame, color: "#f97316", bg: "rgba(249,115,22,0.15)" },
  { key: "learningHours", label: "Learning Hours", icon: Clock, color: "#3b82f6", bg: "rgba(59,130,246,0.15)" },
  { key: "topTopic", label: "Top Topic", icon: Trophy, color: "#22c55e", bg: "rgba(34,197,94,0.15)" },
];

function SkeletonCard() {
  return (
    <div className="stat-card">
      <div className="skeleton" style={{ height: 12, width: "60%", marginBottom: 12 }} />
      <div className="skeleton" style={{ height: 32, width: "40%", marginBottom: 8 }} />
      <div className="skeleton" style={{ height: 10, width: "50%" }} />
    </div>
  );
}

export default function StatsCards() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    api.get("/dashboard/stats")
      .then((r) => setStats(r.data))
      .catch((e) => {
        console.error("StatsCards error:", e);
        setError(e.message || "Unknown error");
      });
  }, []);

  if (error) return (
    <div className="stats-grid">
      {CARDS.map((c) => (
        <div key={c.key} className="stat-card">
          <div className="stat-label">{c.label}</div>
          <div className="stat-value" style={{ color: "#ef4444", fontSize: 18 }}>—</div>
          <div className="stat-sub" style={{ color: "#ef4444" }}>{error}</div>
        </div>
      ))}
    </div>
  );

  if (!stats) return (
    <div className="stats-grid">
      {CARDS.map((c) => <SkeletonCard key={c.key} />)}
    </div>
  );

  return (
    <div className="stats-grid">
      {CARDS.map(({ key, label, icon: Icon, color, bg }, i) => (
        <motion.div
          key={key}
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08, duration: 0.4 }}
          whileHover={{ y: -3 }}
        >
          <div className="stat-label">{label}</div>
          <div className="stat-value" style={{ color }}>{stats[key]}</div>
          <div className="stat-sub">
            {key === "streak" ? "days in a row" :
             key === "totalPages" ? "pages saved" :
             key === "learningHours" ? "hours this week" : "most visited"}
          </div>
          <div className="stat-icon" style={{ background: bg }}>
            <Icon size={18} color={color} />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

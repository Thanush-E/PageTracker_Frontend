import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import api from "../services/api";

function formatTime(iso) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleString("en-US", {
      month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
    });
  } catch { return iso; }
}

function getFavicon(hostname) {
  const map = {
    "spring.io": "🍃", "react.dev": "⚛️", "docs.oracle.com": "☕",
    "developer.mozilla.org": "🦊", "github.com": "🐙",
    "stackoverflow.com": "📚", "medium.com": "✍️",
  };
  return map[hostname] || "🌐";
}

export default function RecentLearning() {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  useEffect(() => {
    api.get("/dashboard/recent")
      .then((r) => setPages(r.data))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15 }}
    >
      <div className="card-header">
        <div className="card-title">
          <div className="card-title-icon" style={{ background: "rgba(34,197,94,0.15)" }}>
            <Clock size={14} color="#22c55e" />
          </div>
          Recent Learning
        </div>
        <span className="badge badge-purple">{pages.length} pages</span>
      </div>

      {loading ? (
        [1, 2, 3, 4].map((i) => (
          <div key={i} style={{ display: "flex", gap: 12, padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div className="skeleton" style={{ width: 36, height: 36, borderRadius: 8, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div className="skeleton" style={{ height: 12, width: "70%", marginBottom: 6 }} />
              <div className="skeleton" style={{ height: 10, width: "40%" }} />
            </div>
          </div>
        ))
      ) : error ? (
        <div className="empty-state">
          <div className="empty-state-icon">⚠️</div>
          <p style={{ color: "#ef4444" }}>{error}</p>
        </div>
      ) : pages.length === 0 ? (
        <div className="empty-state"><div className="empty-state-icon">📖</div><p>No recent activity</p></div>
      ) : (
        pages.map((page, i) => (
          <motion.div
            key={page.id}
            className="recent-item"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <div className="recent-favicon">{getFavicon(page.hostname)}</div>
            <div className="recent-info">
              <div className="recent-title">{page.title}</div>
              <div className="recent-host">{page.hostname}</div>
            </div>
            <div className="recent-time">{formatTime(page.visitTime)}</div>
          </motion.div>
        ))
      )}
    </motion.div>
  );
}

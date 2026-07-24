import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import api from "../services/api";

const COLORS = ["#8b5cf6", "#3b82f6", "#22c55e", "#f97316", "#ec4899", "#14b8a6"];

export default function DomainAnalytics() {
  const [domains, setDomains] = useState([]);
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  useEffect(() => {
    api.get("/analytics/domains")
      .then((r) => setDomains(r.data))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const max = Math.max(...domains.map((d) => d.count), 1);

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <div className="card-header">
        <div className="card-title">
          <div className="card-title-icon" style={{ background: "rgba(249,115,22,0.15)" }}>
            <Globe size={14} color="#f97316" />
          </div>
          Top Domains
        </div>
      </div>

      {loading ? (
        [1, 2, 3, 4].map((i) => (
          <div key={i} style={{ marginBottom: 16 }}>
            <div className="skeleton" style={{ height: 10, width: "60%", marginBottom: 8 }} />
            <div className="skeleton" style={{ height: 6 }} />
          </div>
        ))
      ) : error ? (
        <div className="empty-state">
          <div className="empty-state-icon">⚠️</div>
          <p style={{ color: "#ef4444" }}>{error}</p>
        </div>
      ) : domains.length === 0 ? (
        <div className="empty-state"><div className="empty-state-icon">🌐</div><p>No domain data yet</p></div>
      ) : (
        domains.map((d, i) => (
          <div key={i} className="domain-row">
            <div className="domain-row-header">
              <span style={{ color: "var(--text)", fontWeight: 500 }}>{d.hostname}</span>
              <span style={{ color: "var(--text-muted)" }}>{d.count} visits</span>
            </div>
            <div className="domain-bar-track">
              <motion.div
                className="domain-bar-fill"
                style={{ background: COLORS[i % COLORS.length] }}
                initial={{ width: 0 }}
                animate={{ width: `${(d.count / max) * 100}%` }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
              />
            </div>
          </div>
        ))
      )}
    </motion.div>
  );
}

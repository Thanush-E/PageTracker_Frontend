import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search as SearchIcon, Clock, X, ExternalLink } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import TopBar from "../components/TopBar";
import api from "../services/api";

function getFavicon(hostname) {
  const map = {
    "spring.io": "🍃", "react.dev": "⚛️", "docs.oracle.com": "☕",
    "developer.mozilla.org": "🦊", "github.com": "🐙",
    "stackoverflow.com": "📚", "medium.com": "✍️",
  };
  return map[hostname] || "🌐";
}

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem("searchHistory") || "[]"); }
    catch { return []; }
  });
  const [searched, setSearched] = useState(false);
  const debounceRef = useRef(null);

  const doSearch = async (q) => {
    if (!q.trim()) { setResults([]); setSearched(false); return; }
    setLoading(true);
    setError(false);
    try {
      const { data } = await api.get(`/search?q=${encodeURIComponent(q)}`);
      setResults(data);
      setSearched(true);
      const updated = [q, ...history.filter((h) => h !== q)].slice(0, 8);
      setHistory(updated);
      localStorage.setItem("searchHistory", JSON.stringify(updated));
    } catch {
      setError(true);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => doSearch(query), 400);
    return () => clearTimeout(debounceRef.current);
  }, [query]);

  const removeHistory = (item) => {
    const updated = history.filter((h) => h !== item);
    setHistory(updated);
    localStorage.setItem("searchHistory", JSON.stringify(updated));
  };

  return (
    <MainLayout>
      <TopBar subtitle="Find anything you've learned" />
      <div className="page-body">
        <motion.div className="page-header" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1>Search</h1>
          <p>Search through your tracked pages</p>
        </motion.div>

        <motion.div
          className="search-wrapper"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <SearchIcon size={18} className="search-icon" />
          <input
            className="search-input"
            type="text"
            placeholder="Search pages, topics, domains..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
        </motion.div>

        {/* Search History */}
        {!query && history.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ marginBottom: 24 }}
          >
            <div style={{ fontSize: 12, color: "var(--text-dim)", marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}>
              <Clock size={12} /> Recent searches
            </div>
            <div>
              {history.map((h) => (
                <span
                  key={h}
                  className="search-history-tag"
                  onClick={() => setQuery(h)}
                >
                  {h}
                  <X
                    size={11}
                    onClick={(e) => { e.stopPropagation(); removeHistory(h); }}
                    style={{ opacity: 0.6 }}
                  />
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* Loading */}
        {loading && (
          <div>
            {[1, 2, 3].map((i) => (
              <div key={i} className="skeleton" style={{ height: 72, borderRadius: 10, marginBottom: 12 }} />
            ))}
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="card"
            style={{ textAlign: "center", padding: "40px 24px" }}
          >
            <div style={{ fontSize: 36, marginBottom: 12 }}>⚠️</div>
            <div style={{ color: "var(--text-muted)", fontSize: 14 }}>Search failed. Check your connection.</div>
          </motion.div>
        )}

        {/* Results */}
        {!loading && !error && (
          <AnimatePresence>
            {results.length > 0 ? (
              <div>
                <div style={{ fontSize: 12, color: "var(--text-dim)", marginBottom: 12 }}>
                  {results.length} result{results.length !== 1 ? "s" : ""} for "{query}"
                </div>
                {results.map((item, i) => (
                  <motion.div
                    key={item.id}
                    className="search-result-card"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{
                        width: 36, height: 36, borderRadius: 8, flexShrink: 0,
                        background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.2)",
                        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
                      }}>
                        {getFavicon(item.hostname)}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div className="search-result-title">{item.title}</div>
                        <div className="search-result-host">{item.hostname}</div>
                      </div>
                      <ExternalLink size={14} style={{ color: "var(--text-dim)", flexShrink: 0 }} />
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : searched && query ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="empty-state"
              >
                <div className="empty-state-icon">🔍</div>
                <p>No results found for "{query}"</p>
              </motion.div>
            ) : !query ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="empty-state"
              >
                <div className="empty-state-icon">🔍</div>
                <p>Start typing to search your learning vault</p>
              </motion.div>
            ) : null}
          </AnimatePresence>
        )}
      </div>
    </MainLayout>
  );
}

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
} from "reactflow";
import "reactflow/dist/style.css";
import { Network } from "lucide-react";
import api from "../services/api";

const nodeStyle = {
  background: "rgba(139,92,246,0.15)",
  border: "1px solid rgba(139,92,246,0.4)",
  borderRadius: 10,
  color: "#f1f5f9",
  fontSize: 12,
  padding: "8px 14px",
};

const FALLBACK_NODES = [
  { id: "1", data: { label: "React" }, position: { x: 200, y: 80 }, style: nodeStyle },
  { id: "2", data: { label: "Hooks" }, position: { x: 80, y: 220 }, style: nodeStyle },
  { id: "3", data: { label: "Redux" }, position: { x: 320, y: 220 }, style: nodeStyle },
  { id: "4", data: { label: "Spring Boot" }, position: { x: 500, y: 80 }, style: nodeStyle },
  { id: "5", data: { label: "REST API" }, position: { x: 500, y: 220 }, style: nodeStyle },
];

const FALLBACK_EDGES = [
  { id: "e1-2", source: "1", target: "2", style: { stroke: "#8b5cf6" } },
  { id: "e1-3", source: "1", target: "3", style: { stroke: "#3b82f6" } },
  { id: "e4-5", source: "4", target: "5", style: { stroke: "#8b5cf6" } },
];

export default function KnowledgeGraph() {
  const [nodes, setNodes, onNodesChange] = useNodesState(FALLBACK_NODES);
  const [edges, setEdges, onEdgesChange] = useEdgesState(FALLBACK_EDGES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/analytics/graph")
      .then((r) => {
        const { nodes: n, edges: e } = r.data;
        if (n?.length) {
          setNodes(n.map((node) => ({ ...node, style: nodeStyle })));
          setEdges((e || []).map((edge) => ({ ...edge, style: { stroke: "#8b5cf6" } })));
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
    >
      <div className="card-header">
        <div className="card-title">
          <div className="card-title-icon" style={{ background: "rgba(59,130,246,0.15)" }}>
            <Network size={14} color="#3b82f6" />
          </div>
          Knowledge Graph
        </div>
        <span className="badge badge-purple">{nodes.length} nodes</span>
      </div>

      {loading ? (
        <div className="skeleton" style={{ height: 400 }} />
      ) : (
        <div style={{ height: 400, borderRadius: 12, overflow: "hidden", border: "1px solid rgba(255,255,255,0.06)" }}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            fitView
          >
            <Background color="rgba(255,255,255,0.03)" gap={20} />
            <Controls style={{ background: "rgba(13,17,48,0.9)", border: "1px solid rgba(255,255,255,0.08)" }} />
            <MiniMap
              style={{ background: "rgba(13,17,48,0.9)", border: "1px solid rgba(255,255,255,0.08)" }}
              nodeColor="#8b5cf6"
            />
          </ReactFlow>
        </div>
      )}
    </motion.div>
  );
}

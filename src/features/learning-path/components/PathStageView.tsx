import { motion } from "framer-motion";
import type { PathStage, NodeStatus, PathNode as PathNodeType } from "../types";
import { PathNode } from "./PathNode";

interface PathStageViewProps {
  stage: PathStage;
  nodeStatuses: Map<string, NodeStatus>;
  onNodeClick: (node: PathNodeType) => void;
}

export function PathStageView({ stage, nodeStatuses, onNodeClick }: PathStageViewProps) {
  // Función para dibujar líneas de conexión entre nodos
  const renderConnections = () => {
    return stage.nodes.map((node) => {
      if (!node.requiredNodes || node.requiredNodes.length === 0) return null;

      return node.requiredNodes.map((reqNodeId) => {
        const fromNode = stage.nodes.find((n) => n.id === reqNodeId);
        if (!fromNode) return null;

        return (
          <line
            key={`${reqNodeId}-${node.id}`}
            x1={`${fromNode.position.x}%`}
            y1={`${fromNode.position.y}%`}
            x2={`${node.position.x}%`}
            y2={`${node.position.y}%`}
            stroke={stage.color}
            strokeWidth="4"
            strokeDasharray="8,4"
            opacity="0.4"
          />
        );
      });
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-12"
    >
      {/* Encabezado de la etapa */}
      <div className="mb-6 text-center">
        <div
          className="inline-block px-6 py-2 rounded-full font-bold text-white shadow-lg mb-2"
          style={{ backgroundColor: stage.color }}
        >
          Etapa {stage.order}
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-1">{stage.title}</h2>
        {stage.description && (
          <p className="text-gray-600">{stage.description}</p>
        )}
      </div>

      {/* Canvas de nodos */}
      <div
        className="relative bg-white/50 backdrop-blur rounded-3xl border-4 shadow-xl p-8"
        style={{
          borderColor: stage.color,
          minHeight: "600px",
        }}
      >
        {/* SVG para las conexiones */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ zIndex: 0 }}
        >
          {renderConnections()}
        </svg>

        {/* Nodos */}
        <div className="relative" style={{ minHeight: "600px" }}>
          {stage.nodes.map((node) => (
            <PathNode
              key={node.id}
              node={node}
              status={nodeStatuses.get(node.id) || "locked"}
              onClick={() => onNodeClick(node)}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

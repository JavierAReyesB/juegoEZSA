import { motion } from "framer-motion";
import { Lock, Star, CheckCircle, Trophy, Target } from "lucide-react";
import type { PathNode, NodeStatus } from "../types";

interface PathNodeProps {
  node: PathNode;
  status: NodeStatus;
  onClick: () => void;
}

export function PathNode({ node, status, onClick }: PathNodeProps) {
  const isDisabled = status === "locked";

  const getIcon = () => {
    if (status === "locked") return <Lock className="w-6 h-6" />;
    if (status === "mastered") return <Star className="w-6 h-6" fill="currentColor" />;
    if (status === "completed") return <CheckCircle className="w-6 h-6" />;

    switch (node.type) {
      case "boss":
        return <Trophy className="w-6 h-6" />;
      case "checkpoint":
        return <Target className="w-6 h-6" />;
      default:
        return <Star className="w-6 h-6" />;
    }
  };

  const getColors = () => {
    if (status === "locked") {
      return "bg-gray-300 border-gray-400 text-gray-500";
    }
    if (status === "mastered") {
      return "bg-yellow-400 border-yellow-500 text-yellow-900 shadow-lg shadow-yellow-200";
    }
    if (status === "completed") {
      return "bg-green-400 border-green-500 text-green-900 shadow-lg shadow-green-200";
    }

    switch (node.type) {
      case "boss":
        return "bg-purple-500 border-purple-600 text-white shadow-lg shadow-purple-200";
      case "checkpoint":
        return "bg-blue-400 border-blue-500 text-blue-900 shadow-lg shadow-blue-200";
      case "challenge":
        return "bg-orange-400 border-orange-500 text-orange-900 shadow-lg shadow-orange-200";
      default:
        return "bg-white border-blue-400 text-blue-600 shadow-lg shadow-blue-100";
    }
  };

  const getSize = () => {
    switch (node.type) {
      case "boss":
        return "w-20 h-20";
      case "checkpoint":
        return "w-16 h-16";
      default:
        return "w-14 h-14";
    }
  };

  return (
    <div
      className="absolute"
      style={{
        left: `${node.position.x}%`,
        top: `${node.position.y}%`,
        transform: "translate(-50%, -50%)",
      }}
    >
      <motion.button
        whileHover={!isDisabled ? { scale: 1.1 } : {}}
        whileTap={!isDisabled ? { scale: 0.95 } : {}}
        onClick={onClick}
        disabled={isDisabled}
        className={`
          ${getSize()}
          ${getColors()}
          rounded-full
          border-4
          flex items-center justify-center
          transition-all duration-200
          ${!isDisabled ? "cursor-pointer" : "cursor-not-allowed"}
          relative
        `}
      >
        {getIcon()}

        {/* Badge de XP */}
        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2
          bg-white border-2 border-current rounded-full px-2 py-0.5 text-xs font-bold shadow-sm">
          +{node.xpReward}
        </div>
      </motion.button>

      {/* Título del nodo */}
      <div className="mt-8 text-center max-w-[120px] mx-auto">
        <div className="text-sm font-semibold text-gray-800 line-clamp-2">
          {node.title}
        </div>
      </div>
    </div>
  );
}

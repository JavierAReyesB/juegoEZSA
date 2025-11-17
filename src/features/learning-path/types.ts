import type { Lesson, SkillTag } from "@/domain/types";

export type NodeStatus = "locked" | "available" | "completed" | "mastered";

export type PathNode = {
  id: string;
  type: "lesson" | "challenge" | "checkpoint" | "boss";
  title: string;
  description?: string;
  lesson?: Lesson;
  xpReward: number;
  requiredNodes?: string[]; // IDs de nodos que deben completarse antes
  tags?: SkillTag[];
  position: { x: number; y: number }; // Posición relativa en la etapa (0-100%)
};

export type PathStage = {
  id: string;
  title: string;
  description?: string;
  color: string; // Color temático de la etapa
  nodes: PathNode[];
  requiredXP?: number; // XP requerido para desbloquear
  order: number; // Orden en el path
};

export type PathProgress = {
  userId: string;
  completedNodes: Set<string>;
  masteredNodes: Set<string>;
  currentStageId: string;
  unlockedStages: Set<string>;
};

export type LearningPath = {
  id: string;
  name: string;
  description: string;
  stages: PathStage[];
  totalXP: number;
};

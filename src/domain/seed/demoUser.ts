import type { User, ActivityEvent } from "@/domain/types";

export const DEMO_USER: User = {
  id: "demo-user",
  name: "Ana García López",
  email: "ana.garcia@gruposasti.com",
  role: "Técnico de Limpieza Senior",
  department: "Operaciones",
  location: "Madrid, España",
  photoUrl: undefined,
  createdAt: "2024-01-15T09:00:00Z"
};

export const DEMO_ACTIVITIES: ActivityEvent[] = [
  {
    id: "act1",
    type: "lesson_completed",
    title: "Completó 'Seguridad e Higiene'",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "act2", 
    type: "streak_milestone",
    title: "Alcanzó racha de 7 días",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "act3",
    type: "lesson_completed", 
    title: "Completó 'Atención al Cliente'",
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "act4",
    type: "badge_earned",
    title: "Obtuvo badge 'Cumplimiento 100%'",
    timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  }
];
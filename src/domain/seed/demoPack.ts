import type { ContentPack } from "@/domain/types";

export const DEMO_PACK: ContentPack = {
  id: "demo-001",
  name: "Onboarding Básico",
  version: "1.2.0",
  tags: ["general"],
  lessons: [
    {
      id: "l1",
      title: "Seguridad e Higiene",
      estMinutes: 12,
      tags: ["compliance", "safety"],
      description: "Quiz aleatorio de seguridad laboral • 5/20 preguntas • Opciones aleatorizadas",
      questions: [], // Se generarán dinámicamente
      dynamicQuestions: "safety-quiz" // Identificador para generación dinámica
    },
    {
      id: "l2",
      title: "Atención al Cliente",
      estMinutes: 15,
      tags: ["customer-care", "support"],
      description: "Quiz aleatorio de atención al cliente • 5/30 preguntas • Opciones aleatorizadas",
      questions: [], // Se generarán dinámicamente
      dynamicQuestions: "customer-care-quiz" // Identificador para generación dinámica
    },
    {
      id: "l3",
      title: "Producto: Términos clave (Cartas)",
      estMinutes: 6,
      tags: ["producto"],
      description: "Empareja términos y definiciones del producto.",
      questions: [
        { id: "q10", type: "cards", prompt: "Empareja las cartas (término ↔ definición)", pairs: [
          { a: "SLA", b: "Acuerdo de nivel de servicio" },
          { a: "NPS", b: "Índice de recomendación del cliente" },
          { a: "Backlog", b: "Lista priorizada de tareas pendientes" },
          { a: "Churn", b: "Pérdida de clientes en un periodo" }
        ] },
      ],
    },
    {
      id: "l4",
      title: "Formación Progresiva (Completa la frase)",
      estMinutes: 12,
      tags: ["compliance", "progressive"],
      description: "Dificultad progresiva (⭐2 → ⭐5) • 4/4 preguntas • Higiene, plagas y seguridad",
      questions: [], // Se generarán dinámicamente
      dynamicQuestions: "progressive-fill" // Identificador para generación dinámica
    },
    {
      id: "l5",
      title: "Caso práctico: Control de Ratas",
      estMinutes: 8,
      tags: ["case-study", "pest-control", "practical"],
      description: "Gestiona una llamada real de un cliente con presencia de roedores y decide los pasos correctos.",
      questions: [], // Caso práctico con flujo especial
      caseStudy: "rat-control" // Identificador para caso práctico
    },
  ],
};
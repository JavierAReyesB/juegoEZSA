import type { FillQuestion } from "@/domain/types";

/**
 * Banco de preguntas tipo "fill" para el juego "Completa la frase"
 * Cada pregunta contiene situaciones reales de higiene y control de plagas
 */
export const FILL_QUESTION_BANK: Omit<FillQuestion, 'id'>[] = [
  {
    type: "fill",
    prompt: "Antes de aplicar un ____ contra cucarachas, se debe realizar una correcta ____ de la zona para retirar restos de comida.",
    slots: 2,
    options: ["insecticida", "limpieza"],
    answer: ["limpieza", "insecticida"],
    explanation: "La limpieza previa es fundamental para eliminar fuentes de alimento antes de aplicar el insecticida.",
    tags: ["compliance"],
    difficulty: 2
  },
  {
    type: "fill",
    prompt: "Para prevenir la proliferación de roedores, es fundamental ____ los puntos de acceso y mantener una correcta ____ de los residuos.",
    slots: 2,
    options: ["sellar", "gestión"],
    answer: ["sellar", "gestión"],
    explanation: "Sellar puntos de acceso previene la entrada, y la gestión adecuada de residuos elimina fuentes de alimento.",
    tags: ["compliance"],
    difficulty: 2
  },
  {
    type: "fill",
    prompt: "Durante una desinfección, el técnico debe usar ____ adecuados como guantes y ____ para protegerse.",
    slots: 2,
    options: ["EPP", "mascarilla"],
    answer: ["EPP", "mascarilla"],
    explanation: "El equipo de protección personal (EPP) incluye guantes y mascarilla para proteger al técnico.",
    tags: ["compliance"],
    difficulty: 1
  },
  {
    type: "fill",
    prompt: "Una infestación se controla mejor aplicando un ____ específico y luego realizando un ____ periódico de las áreas críticas.",
    slots: 2,
    options: ["insecticida", "monitoreo"],
    answer: ["insecticida", "monitoreo"],
    explanation: "El tratamiento con insecticida debe ir seguido de monitoreo para evaluar la efectividad.",
    tags: ["compliance"],
    difficulty: 2
  },
  {
    type: "fill",
    prompt: "El protocolo de higiene indica que tras la limpieza debe hacerse una ____ con productos químicos y registrar la actividad en el ____ correspondiente.",
    slots: 2,
    options: ["desinfección", "informe"],
    answer: ["desinfección", "informe"],
    explanation: "Después de limpiar se desinfecta, y siempre se debe documentar la actividad en el informe.",
    tags: ["compliance"],
    difficulty: 2
  },
  {
    type: "fill",
    prompt: "Para evitar plagas de moscas, es importante mantener los contenedores de basura siempre ____ y realizar su ____ frecuente.",
    slots: 2,
    options: ["tapados", "vaciado"],
    answer: ["tapados", "vaciado"],
    explanation: "Los contenedores tapados evitan acceso de moscas, y el vaciado frecuente elimina focos de atracción.",
    tags: ["compliance"],
    difficulty: 2
  },
  {
    type: "fill",
    prompt: "En oficinas, la desinfección de teclados y superficies debe hacerse con un ____ aprobado y un ____ desechable.",
    slots: 2,
    options: ["desinfectante", "paño"],
    answer: ["desinfectante", "paño"],
    explanation: "Se requiere desinfectante apropiado y paños desechables para evitar contaminación cruzada.",
    tags: ["compliance"],
    difficulty: 1
  },
  {
    type: "fill",
    prompt: "Un buen plan de control de plagas combina ____ preventivas y la aplicación de ____ solo cuando es necesario.",
    slots: 2,
    options: ["medidas", "biocidas"],
    answer: ["medidas", "biocidas"],
    explanation: "La prevención es prioritaria, los biocidas se usan solo cuando las medidas preventivas no son suficientes.",
    tags: ["compliance"],
    difficulty: 3
  },
  {
    type: "fill",
    prompt: "En caso de derrame de químicos, primero se debe ____ el área, usar ____ y seguir el protocolo.",
    slots: 2,
    options: ["aislar", "EPP"],
    answer: ["aislar", "EPP"],
    explanation: "La seguridad requiere aislar la zona de peligro antes de usar equipo de protección personal.",
    tags: ["compliance"],
    difficulty: 2
  },
  {
    type: "fill",
    prompt: "La formación en seguridad enseña a reportar cualquier ____ observada y registrar la incidencia en el ____ interno.",
    slots: 2,
    options: ["anomalía", "sistema"],
    answer: ["anomalía", "sistema"],
    explanation: "Detectar y reportar anomalías es clave, y debe registrarse en el sistema para seguimiento.",
    tags: ["compliance"],
    difficulty: 2
  }
];

/**
 * Genera una lección con 4 preguntas aleatorias del banco
 * @param lessonId ID de la lección
 * @returns Array de 4 preguntas FillQuestion con IDs únicos
 */
export function generateRandomFillLesson(lessonId: string): FillQuestion[] {
  // Crear una copia del banco para no modificar el original
  const availableQuestions = [...FILL_QUESTION_BANK];
  const selectedQuestions: FillQuestion[] = [];
  
  // Seleccionar 4 preguntas aleatorias
  for (let i = 0; i < 4 && availableQuestions.length > 0; i++) {
    const randomIndex = Math.floor(Math.random() * availableQuestions.length);
    const question = availableQuestions.splice(randomIndex, 1)[0];
    
    // Añadir ID único a la pregunta
    selectedQuestions.push({
      ...question,
      id: `${lessonId}_fill_${i + 1}`
    });
  }
  
  return selectedQuestions;
}

/**
 * Genera una lección determinística basada en un seed (para testing)
 * @param lessonId ID de la lección
 * @param seed Semilla para generar siempre las mismas preguntas
 * @returns Array de 4 preguntas FillQuestion con IDs únicos
 */
export function generateSeededFillLesson(lessonId: string, seed: number = 42): FillQuestion[] {
  // Usar el seed para generar índices determinísticos
  const indices = [];
  let currentSeed = seed;
  
  for (let i = 0; i < 4; i++) {
    // Simple LCG (Linear Congruential Generator) para números pseudoaleatorios
    currentSeed = (currentSeed * 1664525 + 1013904223) % Math.pow(2, 32);
    const index = Math.floor((currentSeed / Math.pow(2, 32)) * FILL_QUESTION_BANK.length);
    
    // Evitar duplicados
    if (!indices.includes(index)) {
      indices.push(index);
    } else {
      i--; // Reintentar si hay duplicado
    }
  }
  
  return indices.map((index, i) => ({
    ...FILL_QUESTION_BANK[index],
    id: `${lessonId}_fill_${i + 1}`
  }));
}
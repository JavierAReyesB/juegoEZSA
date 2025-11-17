import type { FillQuestion } from "@/domain/types";

/**
 * Banco de preguntas progresivas para el juego "Completa la frase"
 * Organizado por niveles de dificultad: ⭐2 → ⭐3 → ⭐4 → ⭐5
 * Cada nivel tiene 5 preguntas para permitir variedad aleatoria
 */

// ⭐2 (2 huecos) — 5 ítems
const LEVEL_2_QUESTIONS: Omit<FillQuestion, 'id'>[] = [
  {
    type: "fill",
    prompt: "Antes de iniciar la fumigación, se debe usar ____ de protección y verificar que la zona esté ____.",
    slots: 2,
    options: ["EPP", "despejada"],
    answer: ["EPP", "despejada"],
    difficultyStars: 2,
    explanation: "El equipo de protección personal es obligatorio antes de iniciar cualquier fumigación, y la zona debe estar libre de personas.",
    tags: ["compliance", "safety"]
  },
  {
    type: "fill",
    prompt: "Durante una desinfección de cucarachas, primero se debe ____ la superficie y luego aplicar el ____.",
    slots: 2,
    options: ["limpiar", "insecticida"],
    answer: ["limpiar", "insecticida"],
    difficultyStars: 2,
    explanation: "La limpieza previa elimina restos orgánicos que reducen la efectividad del insecticida.",
    tags: ["compliance"]
  },
  {
    type: "fill",
    prompt: "El operario debe ____ sus manos y ____ la ropa contaminada al terminar.",
    slots: 2,
    options: ["lavar", "cambiar"],
    answer: ["lavar", "cambiar"],
    difficultyStars: 2,
    explanation: "El lavado de manos y cambio de ropa evita la contaminación cruzada y protege la salud del operario.",
    tags: ["compliance", "hygiene"]
  },
  {
    type: "fill",
    prompt: "El supervisor debe ____ tareas y ____ resultados.",
    slots: 2,
    options: ["asignar", "revisar"],
    answer: ["asignar", "revisar"],
    difficultyStars: 2,
    explanation: "La supervisión efectiva requiere una clara asignación de responsabilidades y posterior verificación.",
    tags: ["compliance", "management"]
  },
  {
    type: "fill",
    prompt: "Para prevenir roedores, es clave ____ los accesos y mejorar la ____ de residuos.",
    slots: 2,
    options: ["sellar", "gestión"],
    answer: ["sellar", "gestión"],
    difficultyStars: 2,
    explanation: "Sellar puntos de acceso previene entrada, gestión de residuos elimina fuentes de alimento.",
    tags: ["compliance"]
  }
];

// ⭐3 (3 huecos) — 5 ítems  
const LEVEL_3_QUESTIONS: Omit<FillQuestion, 'id'>[] = [
  {
    type: "fill",
    prompt: "En caso de detectar cucarachas, se debe ____ al responsable, ____ el área y colocar ____ de advertencia.",
    slots: 3,
    options: ["avisar", "aislar", "señales"],
    answer: ["avisar", "aislar", "señales"],
    difficultyStars: 3,
    explanation: "Protocolo de contención: comunicar la situación, aislar la zona afectada y señalizar para evitar acceso.",
    tags: ["compliance", "safety"]
  },
  {
    type: "fill",
    prompt: "Para un correcto procedimiento, se debe ____ los materiales, ____ el producto y ____ el tiempo de exposición.",
    slots: 3,
    options: ["preparar", "aplicar", "controlar"],
    answer: ["preparar", "aplicar", "controlar"],
    difficultyStars: 3,
    explanation: "Secuencia operativa: preparación previa, aplicación correcta y control de tiempos para efectividad.",
    tags: ["compliance"]
  },
  {
    type: "fill",
    prompt: "Al preparar una mezcla: ____ el envase, ____ la dosis y ____ el equipo de aplicación.",
    slots: 3,
    options: ["etiquetar", "medir", "revisar"],
    answer: ["etiquetar", "medir", "revisar"],
    difficultyStars: 3,
    explanation: "Etiquetado para identificación, medición exacta de dosis y revisión de equipos antes del uso.",
    tags: ["compliance", "safety"]
  },
  {
    type: "fill",
    prompt: "En la bitácora de servicio: ____ fecha, ____ producto utilizado y ____ cantidad aplicada.",
    slots: 3,
    options: ["anotar", "escribir", "detallar"],
    answer: ["anotar", "escribir", "detallar"],
    difficultyStars: 3,
    explanation: "Documentación completa: fecha de intervención, tipo de producto y cantidades exactas aplicadas.",
    tags: ["compliance", "documentation"]
  },
  {
    type: "fill",
    prompt: "Antes de abrir un envase: ____ la etiqueta, ____ las instrucciones y ____ la fecha de caducidad.",
    slots: 3,
    options: ["leer", "revisar", "confirmar"],
    answer: ["leer", "revisar", "confirmar"],
    difficultyStars: 3,
    explanation: "Verificación previa: lectura de etiqueta, revisión de instrucciones y confirmación de vigencia del producto.",
    tags: ["compliance", "safety"]
  }
];

// ⭐4 (4 huecos) — 5 ítems
const LEVEL_4_QUESTIONS: Omit<FillQuestion, 'id'>[] = [
  {
    type: "fill",
    prompt: "Para eliminar cucarachas, primero ____ la zona, luego aplicar el ____ correcto y realizar ____ periódico para evitar nueva ____.",
    slots: 4,
    options: ["limpieza", "insecticida", "monitoreo", "infestación"],
    answer: ["limpieza", "insecticida", "monitoreo", "infestación"],
    difficultyStars: 4,
    explanation: "Protocolo completo: limpieza → tratamiento → monitoreo → prevención de reinfestación.",
    tags: ["compliance"]
  },
  {
    type: "fill",
    prompt: "Un plan efectivo incluye ____ preventivas, registro en ____, inspección de ____ y aplicación de ____ solo cuando sea necesario.",
    slots: 4,
    options: ["medidas", "sistema", "puntos críticos", "biocidas"],
    answer: ["medidas", "sistema", "puntos críticos", "biocidas"],
    difficultyStars: 4,
    explanation: "Enfoque integral: prevención → documentación → inspección → tratamiento químico como último recurso.",
    tags: ["compliance"]
  },
  {
    type: "fill",
    prompt: "Tras la limpieza, procede la ____ química, verifica las ____ de seguridad, registra la ____ y documenta en el ____ oficial.",
    slots: 4,
    options: ["desinfección", "etiquetas", "hora", "informe"],
    answer: ["desinfección", "etiquetas", "hora", "informe"],
    difficultyStars: 4,
    explanation: "Secuencia post-limpieza: desinfección → verificación de seguridad → registro temporal → documentación.",
    tags: ["compliance"]
  },
  {
    type: "fill",
    prompt: "Cuando detectes roedores, ____ inmediatamente al responsable, ____ las trampas con el cebo ____ y realiza ____ diario de capturas.",
    slots: 4,
    options: ["comunicar", "colocar", "adecuado", "seguimiento"],
    answer: ["comunicar", "colocar", "adecuado", "seguimiento"],
    difficultyStars: 4,
    explanation: "Protocolo de detección de roedores: comunicación inmediata, colocación de trampas, cebo apropiado y monitoreo constante.",
    tags: ["compliance", "pest-control"]
  },
  {
    type: "fill",
    prompt: "En una emergencia química, primero ____ la zona, ____ al personal especializado, ____ el equipo de protección y ____ el incidente.",
    slots: 4,
    options: ["evacuar", "contactar", "utilizar", "documentar"],
    answer: ["evacuar", "contactar", "utilizar", "documentar"],
    difficultyStars: 4,
    explanation: "Protocolo de emergencia: evacuación inmediata, contacto con especialistas, uso de EPP y documentación del incidente.",
    tags: ["compliance", "safety", "emergency"]
  }
];

// ⭐5 (5 huecos) — 5 ítems
const LEVEL_5_QUESTIONS: Omit<FillQuestion, 'id'>[] = [
  {
    type: "fill",
    prompt: "En cocinas, programa ____ de extractores, revisa ____ de entrada, registra ____, aplica ____ si hay actividad y realiza ____ semanal.",
    slots: 5,
    options: ["mantenimiento", "sellados", "incidencias", "biocidas", "monitoreo"],
    answer: ["mantenimiento", "sellados", "incidencias", "biocidas", "monitoreo"],
    difficultyStars: 5,
    explanation: "Protocolo integral de cocinas: mantenimiento → sellado → registro → tratamiento condicional → seguimiento.",
    tags: ["compliance"]
  },
  {
    type: "fill",
    prompt: "Ante derrame químico: primero ____ el área, usar ____, contener el ____, avisar al ____ y completar el ____.",
    slots: 5,
    options: ["aislar", "EPP", "derrame", "responsable", "informe"],
    answer: ["aislar", "EPP", "derrame", "responsable", "informe"],
    difficultyStars: 5,
    explanation: "Protocolo de emergencia: aislamiento → protección → contención → comunicación → documentación.",
    tags: ["compliance"]
  },
  {
    type: "fill",
    prompt: "Control integrado: evaluar ____, definir ____, ejecutar ____, verificar ____ y actualizar ____.",
    slots: 5,
    options: ["riesgos", "medidas", "tratamientos", "resultados", "plan"],
    answer: ["riesgos", "medidas", "tratamientos", "resultados", "plan"],
    difficultyStars: 5,
    explanation: "Ciclo completo IPM: evaluación → planificación → ejecución → verificación → mejora continua.",
    tags: ["compliance"]
  },
  {
    type: "fill",
    prompt: "En auditoria completa: ____ las instalaciones, ____ la documentación, ____ los procedimientos, ____ las no conformidades y ____ el plan de mejora.",
    slots: 5,
    options: ["inspeccionar", "revisar", "evaluar", "identificar", "elaborar"],
    answer: ["inspeccionar", "revisar", "evaluar", "identificar", "elaborar"],
    difficultyStars: 5,
    explanation: "Proceso de auditoría integral: inspección física, revisión documental, evaluación de procesos, identificación de fallos y elaboración de mejoras.",
    tags: ["compliance", "management", "documentation"]
  },
  {
    type: "fill",
    prompt: "Para certificación completa: ____ el personal, ____ los equipos, ____ los registros, ____ las instalaciones y ____ la validación final.",
    slots: 5,
    options: ["capacitar", "calibrar", "actualizar", "acondicionar", "obtener"],
    answer: ["capacitar", "calibrar", "actualizar", "acondicionar", "obtener"],
    difficultyStars: 5,
    explanation: "Proceso de certificación: capacitación de personal, calibración de equipos, actualización de registros, acondicionamiento de instalaciones y obtención de validación.",
    tags: ["compliance", "certification", "training"]
  }
];

/**
 * Banco completo organizado por niveles de dificultad
 */
export const PROGRESSIVE_FILL_BANK = {
  2: LEVEL_2_QUESTIONS,
  3: LEVEL_3_QUESTIONS, 
  4: LEVEL_4_QUESTIONS,
  5: LEVEL_5_QUESTIONS
} as const;

/**
 * Banco plano para compatibilidad
 */
export const ALL_PROGRESSIVE_QUESTIONS: Omit<FillQuestion, 'id'>[] = [
  ...LEVEL_2_QUESTIONS,
  ...LEVEL_3_QUESTIONS,
  ...LEVEL_4_QUESTIONS,
  ...LEVEL_5_QUESTIONS
];

/**
 * Construye una lección de 4 preguntas con progresión exacta [⭐2, ⭐3, ⭐4, ⭐5]
 * @param bank Banco de preguntas organizadas por nivel
 * @param count Número de preguntas (siempre 4 para progresión completa)
 * @param lessonId ID base para generar IDs únicos
 * @returns Array de 4 preguntas con dificultad progresiva
 */
export function buildLessonFromBank(
  bank: typeof PROGRESSIVE_FILL_BANK = PROGRESSIVE_FILL_BANK,
  count: number = 4,
  lessonId: string = "progressive"
): FillQuestion[] {
  
  if (count !== 4) {
    console.warn(`buildLessonFromBank: count=${count} no soportado. Usando 4 para progresión completa.`);
  }

  // Generar un timestamp único para cada llamada para garantizar variedad
  const uniqueTimestamp = Date.now() + Math.floor(Math.random() * 10000);
  const uniqueLessonId = `${lessonId}_${uniqueTimestamp}`;

  const targetLevels: Array<2 | 3 | 4 | 5> = [2, 3, 4, 5];
  const selectedQuestions: FillQuestion[] = [];
  
  targetLevels.forEach((level, index) => {
    const questionsAtLevel = bank[level];
    
    if (questionsAtLevel.length === 0) {
      // Estrategia de fallback: buscar nivel más cercano
      const fallbackLevel = findClosestLevel(level, bank);
      const fallbackQuestions = bank[fallbackLevel];
      
      console.warn(`buildLessonFromBank: No hay preguntas ⭐${level}, usando ⭐${fallbackLevel}`);
      
      if (fallbackQuestions.length > 0) {
        const randomIndex = Math.floor(Math.random() * fallbackQuestions.length);
        const question = fallbackQuestions[randomIndex];
        selectedQuestions.push({
          ...question,
          id: `${uniqueLessonId}_prog_${index + 1}_fallback_${fallbackLevel}_${randomIndex}`
        });
      }
    } else {
      // Selección aleatoria dentro del nivel correcto
      const randomIndex = Math.floor(Math.random() * questionsAtLevel.length);
      const question = questionsAtLevel[randomIndex];
      selectedQuestions.push({
        ...question,
        id: `${uniqueLessonId}_prog_${index + 1}_level_${level}_${randomIndex}`
      });
    }
  });

  // Verificar que no hay duplicados (misma pregunta con diferentes IDs)
  const uniqueQuestions = removeDuplicateQuestions(selectedQuestions);
  
  if (uniqueQuestions.length < 4) {
    console.warn(`buildLessonFromBank: Solo se pudieron generar ${uniqueQuestions.length}/4 preguntas únicas`);
  }

  return uniqueQuestions;
}

/**
 * Encuentra el nivel más cercano que tenga preguntas disponibles
 */
function findClosestLevel(
  targetLevel: 2 | 3 | 4 | 5, 
  bank: typeof PROGRESSIVE_FILL_BANK
): 2 | 3 | 4 | 5 {
  
  // Estrategia: para niveles bajos (2,3) preferir subir; para altos (4,5) preferir bajar
  const searchOrder = targetLevel <= 3 
    ? [targetLevel, targetLevel + 1, targetLevel - 1, targetLevel + 2] as Array<2 | 3 | 4 | 5>
    : [targetLevel, targetLevel - 1, targetLevel + 1, targetLevel - 2] as Array<2 | 3 | 4 | 5>;

  for (const level of searchOrder) {
    if (level >= 2 && level <= 5 && bank[level]?.length > 0) {
      return level;
    }
  }
  
  // Fallback: devolver cualquier nivel disponible
  const availableLevels = Object.keys(bank).filter(k => bank[k as any]?.length > 0);
  return availableLevels.length > 0 ? Number(availableLevels[0]) as 2 | 3 | 4 | 5 : 2;
}

/**
 * Elimina preguntas duplicadas basándose en el prompt
 */
function removeDuplicateQuestions(questions: FillQuestion[]): FillQuestion[] {
  const seen = new Set<string>();
  return questions.filter(q => {
    if (seen.has(q.prompt)) {
      return false;
    }
    seen.add(q.prompt);
    return true;
  });
}

/**
 * Versión determinística con seed para testing/demos
 */
export function buildSeededLessonFromBank(
  bank: typeof PROGRESSIVE_FILL_BANK = PROGRESSIVE_FILL_BANK,
  lessonId: string = "progressive",
  seed: number = 42
): FillQuestion[] {
  
  const targetLevels: Array<2 | 3 | 4 | 5> = [2, 3, 4, 5];
  const selectedQuestions: FillQuestion[] = [];
  let currentSeed = seed;

  targetLevels.forEach((level, index) => {
    const questionsAtLevel = bank[level];
    
    if (questionsAtLevel.length > 0) {
      // LCG para número pseudoaleatorio determinístico
      currentSeed = (currentSeed * 1664525 + 1013904223) % Math.pow(2, 32);
      const randomIndex = Math.floor((currentSeed / Math.pow(2, 32)) * questionsAtLevel.length);
      
      const question = questionsAtLevel[randomIndex];
      selectedQuestions.push({
        ...question,
        id: `${lessonId}_seeded_${index + 1}_level_${level}`
      });
    }
  });

  return selectedQuestions;
}
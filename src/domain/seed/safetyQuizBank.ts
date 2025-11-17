import type { MCQQuestion } from "@/domain/types";

/**
 * Banco de preguntas de Seguridad e Higiene
 * 20 preguntas de selección múltiple con aleatorización de opciones
 */

const SAFETY_QUIZ_QUESTIONS: Omit<MCQQuestion, 'id'>[] = [
  {
    type: "mcq",
    prompt: "¿Qué elemento es obligatorio usar en una obra para proteger la cabeza?",
    options: ["Casco", "Chaleco", "Guantes", "Botas"],
    answer: "Casco",
    explanation: "El casco es obligatorio para proteger la cabeza de golpes y caídas de objetos.",
    tags: ["safety", "epi"]
  },
  {
    type: "mcq",
    prompt: "¿Cuál es la primera acción en caso de incendio?",
    options: ["Salir de la zona", "Usar el extintor sin evaluar", "Guardar pertenencias", "Ignorar la alarma"],
    answer: "Salir de la zona",
    explanation: "La prioridad es la evacuación inmediata para proteger la vida.",
    tags: ["safety", "emergency"]
  },
  {
    type: "mcq",
    prompt: "¿Qué equipo se utiliza para proteger las manos de productos químicos?",
    options: ["Mascarilla", "Guantes", "Casco", "Arnés"],
    answer: "Guantes",
    explanation: "Los guantes especializados protegen las manos del contacto con químicos.",
    tags: ["safety", "epi", "chemicals"]
  },
  {
    type: "mcq",
    prompt: "¿Qué señal indica prohibición en seguridad laboral?",
    options: ["Círculo rojo", "Triángulo amarillo", "Cuadrado azul", "Círculo verde"],
    answer: "Círculo rojo",
    explanation: "Las señales de prohibición se representan con círculo rojo con barra diagonal.",
    tags: ["safety", "signage"]
  },
  {
    type: "mcq",
    prompt: "¿Qué debe hacerse antes de utilizar una herramienta eléctrica?",
    options: ["Verificar el cableado", "Sumergir en agua", "Usarla directamente", "Dejarla en el suelo"],
    answer: "Verificar el cableado",
    explanation: "Siempre verificar que el cableado esté en buen estado antes del uso.",
    tags: ["safety", "electrical"]
  },
  {
    type: "mcq",
    prompt: "¿Cuál es el tiempo máximo recomendado frente a un monitor sin pausa?",
    options: ["2 horas", "1 hora", "30 minutos", "4 horas"],
    answer: "2 horas",
    explanation: "Se recomienda hacer pausas cada 2 horas para descansar la vista.",
    tags: ["safety", "ergonomics"]
  },
  {
    type: "mcq",
    prompt: "¿Qué se debe hacer antes de manipular un producto químico?",
    options: ["Leer la etiqueta", "Agitarlo", "Abrirlo rápido", "Olerlo"],
    answer: "Leer la etiqueta",
    explanation: "La etiqueta contiene información vital sobre riesgos y precauciones.",
    tags: ["safety", "chemicals"]
  },
  {
    type: "mcq",
    prompt: "¿Qué elemento indica una salida de emergencia?",
    options: ["Señal verde con flecha", "Señal roja con círculo", "Triángulo amarillo", "Cuadro azul"],
    answer: "Señal verde con flecha",
    explanation: "Las salidas de emergencia se señalizan en verde con flecha direccional.",
    tags: ["safety", "emergency", "signage"]
  },
  {
    type: "mcq",
    prompt: "¿Cuál es la postura correcta al levantar un peso?",
    options: ["Flexionar rodillas", "Inclinar la espalda", "Tirar con fuerza", "Levantar con un brazo"],
    answer: "Flexionar rodillas",
    explanation: "Flexionar rodillas protege la espalda y distribuye mejor el peso.",
    tags: ["safety", "ergonomics"]
  },
  {
    type: "mcq",
    prompt: "¿Qué documento indica los riesgos de un producto químico?",
    options: ["Hoja de seguridad", "Factura", "Manual de usuario", "Recibo"],
    answer: "Hoja de seguridad",
    explanation: "La Hoja de Datos de Seguridad (SDS) contiene toda la información de riesgos.",
    tags: ["safety", "chemicals", "documentation"]
  },
  {
    type: "mcq",
    prompt: "¿Qué acción es obligatoria en caso de accidente laboral?",
    options: ["Notificar al supervisor", "Ignorarlo", "Seguir trabajando", "Salir sin informar"],
    answer: "Notificar al supervisor",
    explanation: "Todo accidente debe reportarse inmediatamente para seguimiento y prevención.",
    tags: ["safety", "compliance"]
  },
  {
    type: "mcq",
    prompt: "¿Qué EPP es indispensable para trabajos en altura?",
    options: ["Arnés de seguridad", "Mascarilla", "Guantes", "Casco de obra"],
    answer: "Arnés de seguridad",
    explanation: "El arnés previene caídas fatales en trabajos en altura.",
    tags: ["safety", "epi", "height"]
  },
  {
    type: "mcq",
    prompt: "¿Qué color identifica la señal de advertencia de riesgo eléctrico?",
    options: ["Amarillo", "Verde", "Rojo", "Azul"],
    answer: "Amarillo",
    explanation: "El amarillo es el color estándar para señales de advertencia de peligro.",
    tags: ["safety", "electrical", "signage"]
  },
  {
    type: "mcq",
    prompt: "¿Qué hacer si se derrama un producto tóxico?",
    options: ["Seguir trabajando", "Aislar el área", "Llamar a un compañero", "Ignorarlo"],
    answer: "Aislar el área",
    explanation: "Aislar evita exposición adicional y permite limpieza segura.",
    tags: ["safety", "chemicals", "emergency"]
  },
  {
    type: "mcq",
    prompt: "¿Qué riesgo se previene con protectores auditivos?",
    options: ["Pérdida de audición", "Resbalones", "Golpes", "Quemaduras"],
    answer: "Pérdida de audición",
    explanation: "Los protectores auditivos previenen daño por exposición a ruido excesivo.",
    tags: ["safety", "epi", "hearing"]
  },
  {
    type: "mcq",
    prompt: "¿Qué equipo es necesario para trabajos con soldadura?",
    options: ["Pantalla de soldador", "Casco normal", "Guantes de lana", "Botas deportivas"],
    answer: "Pantalla de soldador",
    explanation: "La pantalla protege ojos y cara de radiación y chispas de soldadura.",
    tags: ["safety", "epi", "welding"]
  },
  {
    type: "mcq",
    prompt: "¿Cuál es la acción correcta al detectar un cable en mal estado?",
    options: ["Reportarlo", "Usarlo con cuidado", "Ignorarlo", "Taparlo con cinta"],
    answer: "Reportarlo",
    explanation: "Cables defectuosos deben reportarse inmediatamente para reparación profesional.",
    tags: ["safety", "electrical", "compliance"]
  },
  {
    type: "mcq",
    prompt: "¿Qué significa una señal de círculo azul en seguridad laboral?",
    options: ["Obligación", "Prohibición", "Emergencia", "Advertencia"],
    answer: "Obligación",
    explanation: "El círculo azul indica acciones obligatorias de seguridad.",
    tags: ["safety", "signage"]
  },
  {
    type: "mcq",
    prompt: "¿Qué hacer antes de usar un extintor?",
    options: ["Verificar tipo y fecha", "Agitarlo fuerte", "Colocarlo en el suelo", "Quitar etiqueta"],
    answer: "Verificar tipo y fecha",
    explanation: "Verificar que sea el tipo correcto de extintor y que esté vigente.",
    tags: ["safety", "fire", "emergency"]
  },
  {
    type: "mcq",
    prompt: "¿Qué se debe hacer después de usar un producto químico?",
    options: ["Lavar manos", "Guardar en cualquier sitio", "Dejar abierto", "Olerlo"],
    answer: "Lavar manos",
    explanation: "Lavar manos elimina residuos químicos que podrían causar irritación.",
    tags: ["safety", "chemicals", "hygiene"]
  }
];

/**
 * Función para aleatorizar el orden de las opciones
 * Garantiza que la respuesta correcta se mantenga sincronizada
 */
function shuffleOptions(question: Omit<MCQQuestion, 'id'>): Omit<MCQQuestion, 'id'> {
  const { options, answer, ...rest } = question;
  
  // Crear array de índices y barajarlo
  const indices = Array.from({ length: options.length }, (_, i) => i);
  
  // Fisher-Yates shuffle
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  
  // Reordenar opciones según índices barajados
  const shuffledOptions = indices.map(i => options[i]);
  
  return {
    ...rest,
    options: shuffledOptions,
    answer // La respuesta se mantiene igual (texto, no índice)
  };
}

/**
 * Selecciona 5 preguntas aleatorias del banco y aleatoriza sus opciones
 * @param count Número de preguntas a seleccionar (default: 5)
 * @param lessonId ID base para generar IDs únicos
 * @returns Array de 5 preguntas con opciones aleatorizadas
 */
export function buildSafetyQuizLesson(
  count: number = 5,
  lessonId: string = "safety"
): MCQQuestion[] {
  
  // Generar timestamp único para IDs
  const uniqueTimestamp = Date.now() + Math.floor(Math.random() * 10000);
  
  // Crear copia del banco y barajarlo
  const shuffledBank = [...SAFETY_QUIZ_QUESTIONS];
  
  // Fisher-Yates shuffle del banco completo
  for (let i = shuffledBank.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledBank[i], shuffledBank[j]] = [shuffledBank[j], shuffledBank[i]];
  }
  
  // Seleccionar las primeras 'count' preguntas
  const selectedQuestions = shuffledBank.slice(0, count);
  
  // Aleatorizar opciones y agregar IDs únicos
  return selectedQuestions.map((question, index) => {
    const shuffledQuestion = shuffleOptions(question);
    return {
      ...shuffledQuestion,
      id: `${lessonId}_quiz_${uniqueTimestamp}_${index + 1}`
    };
  });
}

/**
 * Exportar el banco completo para referencia
 */
export const SAFETY_QUIZ_BANK = SAFETY_QUIZ_QUESTIONS;
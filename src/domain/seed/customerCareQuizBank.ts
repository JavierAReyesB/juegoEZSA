import type { MCQQuestion } from "@/domain/types";

/**
 * Banco de 30 preguntas de Atención al Cliente
 * Sistema de selección aleatoria de 5 preguntas por sesión
 */

const CUSTOMER_CARE_QUESTIONS_RAW = [
  {
    "id": "ac-1",
    "prompt": "Un cliente llama molesto por un retraso. ¿Cuál es la mejor primera respuesta?",
    "options": ["Explicarle por qué se retrasó", "Culpar al proveedor", "Escuchar y disculparse por el inconveniente", "Decirle que espere"],
    "answer": "Escuchar y disculparse por el inconveniente"
  },
  {
    "id": "ac-2",
    "prompt": "Si un cliente cuenta un problema largo y confuso, ¿qué deberías hacer primero?",
    "options": ["Cortarlo y pedirle ir al punto", "Hacer preguntas de clarificación", "Asumir la solución y responder", "Transferir la llamada"],
    "answer": "Hacer preguntas de clarificación"
  },
  {
    "id": "ac-3",
    "prompt": "Un cliente se queja por email. Mejor práctica:",
    "options": ["Responder con un correo estándar", "Responder en menos de 24h con empatía y pasos claros", "Esperar a que vuelva a escribir", "Llamarlo sin avisar"],
    "answer": "Responder en menos de 24h con empatía y pasos claros"
  },
  {
    "id": "ac-4",
    "prompt": "Señal de empatía en atención al cliente:",
    "options": ["Interrumpir para acelerar", "Decir 'entiendo cómo se siente'", "Hablar en jerga técnica", "Evitar reconocer el error"],
    "answer": "Decir 'entiendo cómo se siente'"
  },
  {
    "id": "ac-5",
    "prompt": "Cliente solicita algo fuera de política. Acción correcta:",
    "options": ["Prometerlo para quedar bien", "Negarlo sin explicación", "Explicar límites y proponer alternativa viable", "Ignorar el pedido"],
    "answer": "Explicar límites y proponer alternativa viable"
  },
  {
    "id": "ac-6",
    "prompt": "Para confirmar que entendiste el problema del cliente:",
    "options": ["Repetir con tus palabras y validar", "Asumir que entendiste", "Enviar un manual", "Pasar el caso a otra área"],
    "answer": "Repetir con tus palabras y validar"
  },
  {
    "id": "ac-7",
    "prompt": "Cliente envía mensaje en redes sociales. ¿Cómo responder?",
    "options": ["Públicamente con empatía y luego DM para datos", "Ignorarlo", "Pedirle que llame a soporte sin más", "Responder días después"],
    "answer": "Públicamente con empatía y luego DM para datos"
  },
  {
    "id": "ac-8",
    "prompt": "Un buen cierre de conversación incluye:",
    "options": ["Cortar rápido", "Confirmar siguiente paso y tiempos", "Pedirle que no vuelva a llamar", "Evitar compromisos"],
    "answer": "Confirmar siguiente paso y tiempos"
  },
  {
    "id": "ac-9",
    "prompt": "Ante un error de la empresa, lo correcto es:",
    "options": ["Negarlo", "Minimizarlo", "Asumir responsabilidad y corregir", "Culpar al cliente"],
    "answer": "Asumir responsabilidad y corregir"
  },
  {
    "id": "ac-10",
    "prompt": "Si no sabes la respuesta en el momento:",
    "options": ["Inventar una respuesta", "Decir que lo consultarás y dar plazo de respuesta", "Evitar responder", "Transferir sin contexto"],
    "answer": "Decir que lo consultarás y dar plazo de respuesta"
  },
  {
    "id": "ac-11",
    "prompt": "Cliente interrumpe constantemente. Mejor técnica:",
    "options": ["Subir la voz", "Escucha activa y guiar con preguntas", "Terminar la llamada", "Dejarlo hablar sin intervenir nunca"],
    "answer": "Escucha activa y guiar con preguntas"
  },
  {
    "id": "ac-12",
    "prompt": "Para desescalar a un cliente enojado:",
    "options": ["Reflejar su tono", "Mantener calma, validar emoción y proponer pasos", "Hablar más rápido", "Cortar la conversación"],
    "answer": "Mantener calma, validar emoción y proponer pasos"
  },
  {
    "id": "ac-13",
    "prompt": "Métrica clave de calidad en atención:",
    "options": ["Tiempo total de llamada", "Resolución en primer contacto (FCR)", "Cantidad de transferencias", "Número de correos enviados"],
    "answer": "Resolución en primer contacto (FCR)"
  },
  {
    "id": "ac-14",
    "prompt": "Correo de seguimiento efectivo incluye:",
    "options": ["Saludo informal sin datos", "Resumen del caso y próximos pasos", "Solo un 'gracias'", "Adjuntos irrelevantes"],
    "answer": "Resumen del caso y próximos pasos"
  },
  {
    "id": "ac-15",
    "prompt": "Ante un malentendido de contrato:",
    "options": ["Decir 'debería haber leído'", "Explicar claramente con ejemplos", "Evitar responder", "Cerrar el ticket"],
    "answer": "Explicar claramente con ejemplos"
  },
  {
    "id": "ac-16",
    "prompt": "Si prometes 'te llamo hoy' y no puedes:",
    "options": ["No pasa nada", "Avisar proactivamente y reprogramar", "Esperar a que reclame", "Transferir sin aviso"],
    "answer": "Avisar proactivamente y reprogramar"
  },
  {
    "id": "ac-17",
    "prompt": "Cliente solicita reembolso fuera de plazo. Mejor enfoque:",
    "options": ["Negar sin más", "Escuchar, revisar caso y ofrecer alternativas", "Bloquearlo", "Ignorar el ticket"],
    "answer": "Escuchar, revisar caso y ofrecer alternativas"
  },
  {
    "id": "ac-18",
    "prompt": "Una disculpa efectiva debe:",
    "options": ["Culpar a terceros", "Reconocer impacto y plantear solución", "Ser sarcástica", "Ser genérica sin acción"],
    "answer": "Reconocer impacto y plantear solución"
  },
  {
    "id": "ac-19",
    "prompt": "Si el cliente no entiende un término técnico:",
    "options": ["Repetirlo más fuerte", "Explicarlo en lenguaje simple", "Decir que lo busque", "Evitar explicarlo"],
    "answer": "Explicarlo en lenguaje simple"
  },
  {
    "id": "ac-20",
    "prompt": "Para priorizar tickets:",
    "options": ["Orden de llegada siempre", "Impacto + urgencia + SLA", "El que responde primero", "El más fácil"],
    "answer": "Impacto + urgencia + SLA"
  },
  {
    "id": "ac-21",
    "prompt": "Cliente agradece la ayuda. Respuesta adecuada:",
    "options": ["Ignorarlo", "Decir 'a ti' y cerrar", "Agradecer, ofrecer algo más y despedir", "Pedirle una reseña obligatoria"],
    "answer": "Agradecer, ofrecer algo más y despedir"
  },
  {
    "id": "ac-22",
    "prompt": "Si debes transferir el caso:",
    "options": ["Transferir sin contexto", "Explicar al cliente y pasar notas claras", "Cerrar el ticket", "Pedir que vuelva a llamar"],
    "answer": "Explicar al cliente y pasar notas claras"
  },
  {
    "id": "ac-23",
    "prompt": "Mensaje por chat efectivo debe ser:",
    "options": ["Largo y técnico", "Corto, claro y con pasos", "Emojis solamente", "Sin saludos ni cierres"],
    "answer": "Corto, claro y con pasos"
  },
  {
    "id": "ac-24",
    "prompt": "Cliente reporta un bug crítico:",
    "options": ["Prometer arreglo inmediato", "Registrar, comunicar prioridad y dar ETA honesto", "Decir que es normal", "Solicitar que no lo use"],
    "answer": "Registrar, comunicar prioridad y dar ETA honesto"
  },
  {
    "id": "ac-25",
    "prompt": "Para manejar expectativas:",
    "options": ["Prometer de más", "Dar tiempos realistas y actualizaciones", "Evitar fechas", "No responder correos"],
    "answer": "Dar tiempos realistas y actualizaciones"
  },
  {
    "id": "ac-26",
    "prompt": "Escalada a supervisor procede cuando:",
    "options": ["Cliente lo exige siempre", "No hay solución dentro de tu alcance o SLA", "Es más cómodo", "Para evitar trabajar el caso"],
    "answer": "No hay solución dentro de tu alcance o SLA"
  },
  {
    "id": "ac-27",
    "prompt": "Si detectas que el cliente cometió un error:",
    "options": ["Señalarlo con respeto y guiar solución", "Ridiculizarlo", "Cobrar extra", "Ignorarlo"],
    "answer": "Señalarlo con respeto y guiar solución"
  },
  {
    "id": "ac-28",
    "prompt": "En reuniones con cliente:",
    "options": ["No tomar notas", "Compartir resumen y acuerdos por email", "Evitar confirmar nada", "No enviar follow-up"],
    "answer": "Compartir resumen y acuerdos por email"
  },
  {
    "id": "ac-29",
    "prompt": "Si el cliente se contradice en su versión:",
    "options": ["Confrontarlo agresivamente", "Reformular hechos y pedir confirmación", "Ignorarlo", "Cerrar el caso"],
    "answer": "Reformular hechos y pedir confirmación"
  },
  {
    "id": "ac-30",
    "prompt": "Buen indicador de satisfacción del cliente:",
    "options": ["NPS/CSAT altos y comentarios positivos", "Número de tickets abiertos", "Tiempo en espera alto", "Cantidad de llamadas cortadas"],
    "answer": "NPS/CSAT altos y comentarios positivos"
  }
];

/**
 * Función para seleccionar preguntas únicas sin repetición
 */
function sampleUnique<T>(array: T[], count: number, seed?: number): T[] {
  if (count > array.length) {
    console.warn(`sampleUnique: count ${count} excede array length ${array.length}`);
    return array.slice(); // Retornar copia del array completo
  }

  const generateRandomValue = seed !== undefined 
    ? (() => {
        let currentSeed = seed;
        return () => {
          // LCG (Linear Congruential Generator) para números pseudoaleatorios determinísticos
          currentSeed = (currentSeed * 1664525 + 1013904223) % Math.pow(2, 32);
          return currentSeed / Math.pow(2, 32);
        };
      })()
    : Math.random;

  // Crear copia del array y aplicar Fisher-Yates shuffle
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(generateRandomValue() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, count);
}

/**
 * Función para barajar opciones usando Fisher-Yates
 */
function shuffleOptions(options: string[], seed?: number): string[] {
  const generateRandomValue = seed !== undefined 
    ? (() => {
        let currentSeed = seed;
        return () => {
          currentSeed = (currentSeed * 1664525 + 1013904223) % Math.pow(2, 32);
          return currentSeed / Math.pow(2, 32);
        };
      })()
    : Math.random;

  const result = [...options];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(generateRandomValue() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Banco de preguntas tipadas para Customer Care
 */
export const CUSTOMER_CARE_QUESTIONS: Omit<MCQQuestion, 'id'>[] = CUSTOMER_CARE_QUESTIONS_RAW.map(q => ({
  type: "mcq" as const,
  prompt: q.prompt,
  options: q.options,
  answer: q.answer,
  explanation: `La respuesta correcta es: ${q.answer}`,
  tags: ["customer-care", "support"] as const
}));

/**
 * Genera una sesión de 5 preguntas aleatorias de Customer Care
 * con opciones barajadas para evitar memorización
 */
export function buildCustomerCareQuizLesson(
  count: number = 5,
  lessonId: string = "customer-care"
): MCQQuestion[] {
  
  // Generar timestamp único para esta sesión
  const sessionSeed = Date.now() + Math.floor(Math.random() * 10000);
  
  // Seleccionar 5 preguntas únicas del banco de 30
  const selectedQuestions = sampleUnique(CUSTOMER_CARE_QUESTIONS, count, sessionSeed);
  
  // Barajar opciones de cada pregunta y agregar IDs únicos
  return selectedQuestions.map((question, index) => {
    // Usar seed diferente para cada pregunta para mayor variabilidad
    const questionSeed = sessionSeed + index * 1000;
    const shuffledOptions = shuffleOptions(question.options, questionSeed);
    
    return {
      ...question,
      options: shuffledOptions,
      id: `${lessonId}_cc_${sessionSeed}_${index + 1}`
    };
  });
}

/**
 * Exportar el banco completo para referencia
 */
export const CUSTOMER_CARE_BANK = CUSTOMER_CARE_QUESTIONS;
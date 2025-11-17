import type { Lesson } from "@/domain/types";
import { generateRandomFillLesson, generateSeededFillLesson } from "../seed/fillQuestionBank";

/**
 * Utilitarios para generar lecciones dinámicamente
 */

export interface LessonTemplate {
  id: string;
  title: string;
  estMinutes: number;
  tags: string[];
  description: string;
}

/**
 * Genera una lección completa tipo "fill" con preguntas aleatorias
 * @param template Plantilla base de la lección
 * @param useRandom Si usar verdadero random o seed determinístico
 * @param seed Semilla para generación determinística (solo si useRandom = false)
 * @returns Lección completa con 4 preguntas aleatorias
 */
export function createFillLesson(
  template: LessonTemplate, 
  useRandom: boolean = true, 
  seed?: number
): Lesson {
  const questions = useRandom 
    ? generateRandomFillLesson(template.id)
    : generateSeededFillLesson(template.id, seed);

  return {
    id: template.id,
    title: template.title,
    estMinutes: template.estMinutes,
    tags: template.tags,
    description: template.description,
    questions
  };
}

/**
 * Plantillas predefinidas para lecciones tipo "fill"
 */
export const FILL_LESSON_TEMPLATES: LessonTemplate[] = [
  {
    id: "fill_hygiene_basic",
    title: "Higiene Básica (Completa la frase)",
    estMinutes: 8,
    tags: ["compliance", "hygiene"],
    description: "Practica protocolos básicos de higiene completando frases situacionales."
  },
  {
    id: "fill_pest_control",
    title: "Control de Plagas (Completa la frase)", 
    estMinutes: 8,
    tags: ["compliance", "pest-control"],
    description: "Aprende procedimientos de control de plagas completando frases."
  },
  {
    id: "fill_safety_protocols",
    title: "Protocolos de Seguridad (Completa la frase)",
    estMinutes: 10,
    tags: ["compliance", "safety"],
    description: "Domina los protocolos de seguridad completando situaciones reales."
  },
  {
    id: "fill_chemical_handling",
    title: "Manejo de Químicos (Completa la frase)",
    estMinutes: 12,
    tags: ["compliance", "chemicals"],
    description: "Practica el manejo seguro de productos químicos."
  }
];

/**
 * Genera múltiples lecciones tipo "fill" usando las plantillas
 * @param count Número de lecciones a generar
 * @param useRandom Si usar verdadero random o seed determinístico
 * @returns Array de lecciones generadas
 */
export function generateMultipleFillLessons(count: number = 4, useRandom: boolean = true): Lesson[] {
  return FILL_LESSON_TEMPLATES.slice(0, count).map((template, index) => 
    createFillLesson(template, useRandom, 100 + index)
  );
}

/**
 * Crea una lección personalizada con parámetros específicos
 * @param id ID único de la lección
 * @param title Título de la lección
 * @param description Descripción de la lección
 * @param estMinutes Duración estimada en minutos
 * @param tags Tags asociados
 * @param useRandom Si usar random o seed determinístico
 * @param seed Semilla opcional
 * @returns Lección completa
 */
export function createCustomFillLesson(
  id: string,
  title: string,
  description: string,
  estMinutes: number = 8,
  tags: string[] = ["compliance"],
  useRandom: boolean = true,
  seed?: number
): Lesson {
  const template: LessonTemplate = {
    id,
    title,
    estMinutes,
    tags,
    description
  };
  
  return createFillLesson(template, useRandom, seed);
}
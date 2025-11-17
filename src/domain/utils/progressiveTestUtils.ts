import { buildLessonFromBank, buildSeededLessonFromBank, PROGRESSIVE_FILL_BANK } from "../seed/progressiveFillBank";
import type { FillQuestion } from "../types";

/**
 * Utilidades para testing del sistema progresivo
 * Ejecuta tests en consola para verificar la correcta implementación
 */

/**
 * Test rápido del generador progresivo
 * Ejecuta en consola: progressiveQuickTest()
 */
export function progressiveQuickTest(): void {
  console.group("🧪 Test del Sistema Progresivo Fill");
  
  // Test 1: Generar lección progresiva aleatoria
  console.log("\n📝 Test 1: Generación aleatoria");
  const randomLesson = buildLessonFromBank(PROGRESSIVE_FILL_BANK, 4, "test_random");
  
  randomLesson.forEach((q, i) => {
    console.log(`${i + 1}. ⭐${q.difficultyStars} (${q.slots} huecos): "${q.prompt.substring(0, 50)}..."`);
    console.log(`   Opciones: [${q.options.join(', ')}]`);
    console.log(`   Respuesta: [${q.answer.join(', ')}]`);
    
    // Validar que las longitudes coinciden
    const isValid = q.slots === q.difficultyStars && 
                   q.options.length === q.slots && 
                   q.answer.length === q.slots;
    console.log(`   ✅ Validación: ${isValid ? 'PASS' : 'FAIL'}\n`);
  });
  
  // Test 2: Generar lección determinística
  console.log("📝 Test 2: Generación determinística (seed 42)");
  const seededLesson = buildSeededLessonFromBank(PROGRESSIVE_FILL_BANK, "test_seeded", 42);
  
  seededLesson.forEach((q, i) => {
    console.log(`${i + 1}. ⭐${q.difficultyStars}: "${q.prompt.substring(0, 40)}..."`);
  });
  
  // Test 3: Verificar progresión exacta [2,3,4,5]
  console.log("\n📝 Test 3: Verificación de progresión");
  const expectedProgression = [2, 3, 4, 5];
  const actualProgression = randomLesson.map(q => q.difficultyStars);
  
  console.log(`Esperado: [${expectedProgression.join(', ')}]`);
  console.log(`Obtenido: [${actualProgression.join(', ')}]`);
  console.log(`✅ Progresión correcta: ${JSON.stringify(actualProgression) === JSON.stringify(expectedProgression)}`);
  
  // Test 4: Verificar disponibilidad del banco
  console.log("\n📝 Test 4: Estadísticas del banco");
  Object.entries(PROGRESSIVE_FILL_BANK).forEach(([level, questions]) => {
    console.log(`⭐${level}: ${questions.length} preguntas disponibles`);
  });
  
  console.groupEnd();
}

/**
 * Validar una pregunta individual
 */
export function validateFillQuestion(question: FillQuestion): boolean {
  const checks = [
    { name: "slots === difficultyStars", result: question.slots === question.difficultyStars },
    { name: "options.length === slots", result: question.options.length === question.slots },
    { name: "answer.length === slots", result: question.answer.length === question.slots },
    { name: "difficultyStars válido", result: [2, 3, 4, 5].includes(question.difficultyStars) },
    { name: "prompt contiene huecos", result: question.prompt.includes('____') },
    { name: "cantidad de huecos correcta", result: (question.prompt.match(/____/g) || []).length === question.slots }
  ];
  
  console.group(`🔍 Validación: ${question.id}`);
  checks.forEach(check => {
    console.log(`${check.result ? '✅' : '❌'} ${check.name}`);
  });
  console.groupEnd();
  
  return checks.every(check => check.result);
}

/**
 * Validar todo el banco de preguntas
 */
export function validateProgressiveBank(): void {
  console.group("🏦 Validación del Banco Completo");
  
  let totalValid = 0;
  let totalQuestions = 0;
  
  Object.entries(PROGRESSIVE_FILL_BANK).forEach(([level, questions]) => {
    console.log(`\n⭐${level} - ${questions.length} preguntas:`);
    
    questions.forEach((q, i) => {
      const mockQuestion: FillQuestion = { ...q, id: `test_${level}_${i}` };
      const isValid = validateFillQuestion(mockQuestion);
      
      if (isValid) totalValid++;
      totalQuestions++;
      
      console.log(`  ${i + 1}. ${isValid ? '✅' : '❌'} "${q.prompt.substring(0, 30)}..."`);
    });
  });
  
  console.log(`\n📊 Resumen: ${totalValid}/${totalQuestions} preguntas válidas`);
  console.groupEnd();
}

/**
 * Simular múltiples generaciones para verificar aleatoriedad
 */
export function testRandomness(iterations: number = 5): void {
  console.group(`🎲 Test de Aleatoriedad (${iterations} iteraciones)`);
  
  const progressionCounts: Record<string, number> = {};
  
  for (let i = 0; i < iterations; i++) {
    const lesson = buildLessonFromBank(PROGRESSIVE_FILL_BANK, 4, `test_${i}`);
    const progression = lesson.map(q => q.difficultyStars).join(',');
    
    progressionCounts[progression] = (progressionCounts[progression] || 0) + 1;
    console.log(`Iteración ${i + 1}: [${progression}]`);
  }
  
  console.log("\n📈 Distribución de progresiones:");
  Object.entries(progressionCounts).forEach(([progression, count]) => {
    console.log(`[${progression}]: ${count} veces`);
  });
  
  console.groupEnd();
}

// Exportar para uso global en consola del navegador
if (typeof window !== 'undefined') {
  (window as any).progressiveQuickTest = progressiveQuickTest;
  (window as any).validateProgressiveBank = validateProgressiveBank;
  (window as any).testRandomness = testRandomness;
}
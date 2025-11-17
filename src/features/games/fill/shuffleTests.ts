/**
 * Tests unitarios y de consola para el sistema de shuffle del FillGame
 * Ejecutar en consola del navegador: shuffleTests.runAllTests()
 */

// Importar la función de shuffle desde el archivo (simulada aquí para testing)
function shuffleDistinct(options: string[], answer: string[], seed?: number): string[] {
  const generateRandomValue = seed !== undefined 
    ? (() => {
        let currentSeed = seed;
        return () => {
          currentSeed = (currentSeed * 1664525 + 1013904223) % Math.pow(2, 32);
          return currentSeed / Math.pow(2, 32);
        };
      })()
    : Math.random;

  const fisherYatesShuffle = (array: string[]): string[] => {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(generateRandomValue() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  };

  // Intentar hasta 5 veces conseguir un orden diferente
  for (let attempt = 0; attempt < 5; attempt++) {
    const shuffled = fisherYatesShuffle(options);
    
    if (JSON.stringify(shuffled) !== JSON.stringify(answer)) {
      return shuffled;
    }
  }

  // Fallback: invertir el array
  return [...options].reverse();
}

export const shuffleTests = {
  /**
   * Test 1: Caso normal - orden exacto igual a respuesta
   */
  testNormalCase(): boolean {
    console.group('🧪 Test 1: Caso normal');
    
    const options = ["a", "b", "c", "d"];
    const answer = ["a", "b", "c", "d"];
    
    const shuffled = shuffleDistinct(options, answer);
    const isDifferent = JSON.stringify(shuffled) !== JSON.stringify(answer);
    
    console.log('Opciones:', options);
    console.log('Respuesta:', answer);
    console.log('Barajado:', shuffled);
    console.log('¿Es diferente?', isDifferent);
    
    console.groupEnd();
    return isDifferent;
  },

  /**
   * Test 2: Caso parcialmente ordenado
   */
  testPartiallyOrdered(): boolean {
    console.group('🧪 Test 2: Caso parcialmente ordenado');
    
    const options = ["limpieza", "insecticida", "monitoreo"];
    const answer = ["limpieza", "insecticida", "monitoreo"];
    
    const shuffled = shuffleDistinct(options, answer);
    const isDifferent = JSON.stringify(shuffled) !== JSON.stringify(answer);
    
    console.log('Opciones:', options);
    console.log('Respuesta:', answer);
    console.log('Barajado:', shuffled);
    console.log('¿Es diferente?', isDifferent);
    
    console.groupEnd();
    return isDifferent;
  },

  /**
   * Test 3: Determinismo con seed
   */
  testDeterministic(): boolean {
    console.group('🧪 Test 3: Determinismo con seed');
    
    const options = ["x", "y", "z"];
    const answer = ["x", "y", "z"];
    const seed = 12345;
    
    const shuffled1 = shuffleDistinct(options, answer, seed);
    const shuffled2 = shuffleDistinct(options, answer, seed);
    
    const areEqual = JSON.stringify(shuffled1) === JSON.stringify(shuffled2);
    const isDifferentFromAnswer = JSON.stringify(shuffled1) !== JSON.stringify(answer);
    
    console.log('Opciones:', options);
    console.log('Respuesta:', answer);
    console.log('Seed:', seed);
    console.log('Barajado 1:', shuffled1);
    console.log('Barajado 2:', shuffled2);
    console.log('¿Son iguales entre sí?', areEqual);
    console.log('¿Es diferente de answer?', isDifferentFromAnswer);
    
    console.groupEnd();
    return areEqual && isDifferentFromAnswer;
  },

  /**
   * Test 4: Caso extremo - solo 2 elementos
   */
  testTwoElements(): boolean {
    console.group('🧪 Test 4: Caso de 2 elementos');
    
    const options = ["primera", "segunda"];
    const answer = ["primera", "segunda"];
    
    const shuffled = shuffleDistinct(options, answer);
    const isDifferent = JSON.stringify(shuffled) !== JSON.stringify(answer);
    
    console.log('Opciones:', options);
    console.log('Respuesta:', answer);
    console.log('Barajado:', shuffled);
    console.log('¿Es diferente?', isDifferent);
    console.log('Nota: Con 2 elementos, debe usar fallback (invertir)');
    
    console.groupEnd();
    return isDifferent;
  },

  /**
   * Test 5: Múltiples iteraciones de aleatoriedad
   */
  testRandomness(): boolean {
    console.group('🧪 Test 5: Aleatoriedad (10 iteraciones)');
    
    const options = ["uno", "dos", "tres", "cuatro"];
    const answer = ["uno", "dos", "tres", "cuatro"];
    
    const results: string[][] = [];
    let allDifferent = true;
    
    for (let i = 0; i < 10; i++) {
      const shuffled = shuffleDistinct(options, answer);
      results.push(shuffled);
      
      const isDifferent = JSON.stringify(shuffled) !== JSON.stringify(answer);
      if (!isDifferent) {
        allDifferent = false;
      }
      
      console.log(`Iteración ${i + 1}:`, shuffled, isDifferent ? '✅' : '❌');
    }
    
    // Verificar que no todos los resultados son iguales (hay variedad)
    const uniqueResults = new Set(results.map(r => JSON.stringify(r)));
    const hasVariety = uniqueResults.size > 1;
    
    console.log(`Resultados únicos: ${uniqueResults.size}/10`);
    console.log('¿Todos diferentes de answer?', allDifferent);
    console.log('¿Hay variedad en resultados?', hasVariety);
    
    console.groupEnd();
    return allDifferent && hasVariety;
  },

  /**
   * Test 6: Caso con preguntas reales progresivas
   */
  testRealProgressiveQuestions(): boolean {
    console.group('🧪 Test 6: Preguntas progresivas reales');
    
    const testCases = [
      {
        level: 2,
        options: ["limpieza", "insecticida"],
        answer: ["limpieza", "insecticida"]
      },
      {
        level: 3,
        options: ["limpieza", "insecticida", "monitoreo"],
        answer: ["limpieza", "insecticida", "monitoreo"]
      },
      {
        level: 4,
        options: ["limpieza", "insecticida", "monitoreo", "infestación"],
        answer: ["limpieza", "insecticida", "monitoreo", "infestación"]
      },
      {
        level: 5,
        options: ["mantenimiento", "sellados", "incidencias", "biocidas", "monitoreo"],
        answer: ["mantenimiento", "sellados", "incidencias", "biocidas", "monitoreo"]
      }
    ];
    
    let allPassed = true;
    
    testCases.forEach(testCase => {
      const shuffled = shuffleDistinct(testCase.options, testCase.answer);
      const isDifferent = JSON.stringify(shuffled) !== JSON.stringify(testCase.answer);
      
      console.log(`⭐${testCase.level} - Original:`, testCase.options);
      console.log(`⭐${testCase.level} - Respuesta:`, testCase.answer);
      console.log(`⭐${testCase.level} - Barajado:`, shuffled, isDifferent ? '✅' : '❌');
      
      if (!isDifferent) allPassed = false;
    });
    
    console.groupEnd();
    return allPassed;
  },

  /**
   * Ejecutar todos los tests
   */
  runAllTests(): void {
    console.group('🎯 Shuffle Tests - Suite Completa');
    
    const tests = [
      { name: 'Caso normal', fn: this.testNormalCase },
      { name: 'Parcialmente ordenado', fn: this.testPartiallyOrdered },
      { name: 'Determinismo', fn: this.testDeterministic },
      { name: 'Dos elementos', fn: this.testTwoElements },
      { name: 'Aleatoriedad', fn: this.testRandomness },
      { name: 'Preguntas reales', fn: this.testRealProgressiveQuestions }
    ];
    
    let passed = 0;
    let failed = 0;
    
    tests.forEach(test => {
      try {
        const result = test.fn.call(this);
        if (result) {
          console.log(`✅ ${test.name}: PASS`);
          passed++;
        } else {
          console.log(`❌ ${test.name}: FAIL`);
          failed++;
        }
      } catch (error) {
        console.log(`💥 ${test.name}: ERROR`, error);
        failed++;
      }
    });
    
    console.log(`\n📊 Resumen: ${passed} PASS, ${failed} FAIL`);
    console.groupEnd();
    
    if (failed === 0) {
      console.log('🎉 ¡Todos los tests pasaron!');
    } else {
      console.log('⚠️ Algunos tests fallaron. Revisar implementación.');
    }
  }
};

// Exportar para uso global en consola del navegador
if (typeof window !== 'undefined') {
  (window as any).shuffleTests = shuffleTests;
}
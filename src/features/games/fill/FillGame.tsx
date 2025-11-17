import { useState, useCallback, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AccentButton } from "@/components/atoms/AccentButton";
import { CheckCircle2, XCircle, RotateCcw } from "lucide-react";
import type { FillQuestion } from "@/domain/types";

/**
 * Función de shuffle robusta usando Fisher-Yates
 * Garantiza que el resultado NUNCA coincida con el array de respuesta
 */
function shuffleDistinct(options: string[], answer: string[], seed?: number): string[] {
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

  // Fisher-Yates shuffle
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
    
    // Verificar que el orden barajado es diferente al answer
    if (JSON.stringify(shuffled) !== JSON.stringify(answer)) {
      if (import.meta.env.DEV) {
        console.assert(
          JSON.stringify(shuffled) !== JSON.stringify(answer),
          'shuffleDistinct: El resultado debe ser diferente a answer',
          { shuffled, answer }
        );
      }
      return shuffled;
    }
  }

  // Fallback: invertir el array para garantizar diferencia
  const fallbackShuffled = [...options].reverse();
  
  if (import.meta.env.DEV) {
    console.warn('shuffleDistinct: Se usó fallback (array invertido) después de 5 intentos');
    console.assert(
      JSON.stringify(fallbackShuffled) !== JSON.stringify(answer),
      'shuffleDistinct fallback: El resultado debe ser diferente a answer',
      { fallbackShuffled, answer }
    );
  }
  
  return fallbackShuffled;
}

/**
 * Genera un seed único basado en el ID de la pregunta y timestamp
 */
function generateQuestionSeed(questionId: string): number {
  // Usar crypto API si está disponible, fallback a Date + hash del ID
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const array = new Uint32Array(1);
    crypto.getRandomValues(array);
    return array[0];
  }
  
  // Fallback: combinar timestamp con hash simple del ID
  let hash = 0;
  for (let i = 0; i < questionId.length; i++) {
    const char = questionId.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convertir a 32bit integer
  }
  
  return Math.abs(hash) + Date.now();
}

interface FillGameProps {
  question: FillQuestion;
  onResult: (ok: boolean) => void;
}

export function FillGame({ question, onResult }: FillGameProps) {
  // Estado para los huecos (slots) - null significa vacío
  const [slots, setSlots] = useState<(string | null)[]>(
    new Array(question.slots || 4).fill(null)
  );
  
  // Estado para las fichas barajadas (estable durante la partida)
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([]);
  const [questionSeed, setQuestionSeed] = useState<number>(0);
  
  // Estado para las fichas disponibles (derivado de shuffledOptions)
  const [availableOptions, setAvailableOptions] = useState<string[]>([]);
  
  // Ficha seleccionada para tap-to-place
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  
  // Estado de feedback después de validar
  const [feedback, setFeedback] = useState<{ 
    type: 'correct' | 'incorrect' | null; 
    message: string 
  }>({ type: null, message: '' });
  
  // Estado para mostrar si ya se validó
  const [hasValidated, setHasValidated] = useState(false);

  // Verificar si todos los huecos están llenos
  const allSlotsFilled = slots.every(slot => slot !== null);

  // Función para inicializar/reinicializar el juego
  const initializeGame = useCallback((forceReshuffle: boolean = false) => {
    // Generar nuevo seed si es primera vez o si se fuerza reshuffle
    const newSeed = forceReshuffle || questionSeed === 0 
      ? generateQuestionSeed(question.id) 
      : questionSeed;
    
    // Barajar opciones garantizando que sea diferente a answer
    const newShuffled = shuffleDistinct(question.options, question.answer, newSeed);
    
    if (import.meta.env.DEV) {
      console.log('FillGame - inicializando:', {
        questionId: question.id,
        seed: newSeed,
        original: question.options,
        shuffled: newShuffled,
        answer: question.answer,
        isDifferent: JSON.stringify(newShuffled) !== JSON.stringify(question.answer)
      });
    }
    
    setQuestionSeed(newSeed);
    setShuffledOptions(newShuffled);
    setAvailableOptions(newShuffled.slice());
    setSlots(new Array(question.slots || 4).fill(null));
    setSelectedOption(null);
    setFeedback({ type: null, message: '' });
    setHasValidated(false);
  }, [question.id, question.options, question.answer, question.slots, questionSeed]);

  // Función de reintentar
  const handleRetry = useCallback(() => {
    initializeGame(true); // Forzar reshuffle
  }, [initializeGame]);

  // Efecto para inicializar cuando cambia la pregunta
  useEffect(() => {
    initializeGame(false); // No forzar reshuffle en cambio de pregunta (usar nuevo seed)
  }, [question.id, initializeGame]); // Dependencias: ID de pregunta y función de inicialización

  // Colocar una ficha en un hueco
  const placeInSlot = useCallback((slotIndex: number, option: string) => {
    setSlots(prev => {
      const newSlots = [...prev];
      
      // Si el hueco ya tenía una ficha, devolverla a las opciones disponibles
      if (newSlots[slotIndex]) {
        setAvailableOptions(current => [...current, newSlots[slotIndex]!]);
      }
      
      // Colocar la nueva ficha
      newSlots[slotIndex] = option;
      return newSlots;
    });
    
    // Remover la ficha de las opciones disponibles
    setAvailableOptions(prev => prev.filter(opt => opt !== option));
    setSelectedOption(null);
  }, []);

  // Remover una ficha de un hueco y devolverla a opciones
  const removeFromSlot = useCallback((slotIndex: number) => {
    const optionToReturn = slots[slotIndex];
    if (!optionToReturn) return;

    setSlots(prev => {
      const newSlots = [...prev];
      newSlots[slotIndex] = null;
      return newSlots;
    });
    
    setAvailableOptions(prev => [...prev, optionToReturn]);
  }, [slots]);

  // Manejar clic en una ficha disponible
  const handleOptionClick = useCallback((option: string) => {
    setSelectedOption(prev => prev === option ? null : option);
  }, []);

  // Drag & Drop handlers
  const handleDragStart = useCallback((e: React.DragEvent, option: string) => {
    e.dataTransfer.setData('text/plain', option);
    e.dataTransfer.effectAllowed = 'move';
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }, []);

  const handleDrop = useCallback((e: React.DragEvent, slotIndex: number) => {
    e.preventDefault();
    const option = e.dataTransfer.getData('text/plain');
    if (option && !hasValidated) {
      placeInSlot(slotIndex, option);
    }
  }, [placeInSlot, hasValidated]);

  // Manejar clic en un hueco
  const handleSlotClick = useCallback((slotIndex: number) => {
    if (hasValidated) return; // No permitir cambios después de validar
    
    if (selectedOption) {
      // Colocar la ficha seleccionada en el hueco
      placeInSlot(slotIndex, selectedOption);
    } else if (slots[slotIndex]) {
      // Si el hueco tiene una ficha, removerla
      removeFromSlot(slotIndex);
    }
  }, [selectedOption, slots, placeInSlot, removeFromSlot, hasValidated]);

  // Validar la respuesta
  const handleValidate = useCallback(() => {
    if (!allSlotsFilled) return;
    
    const userAnswer = slots.filter(slot => slot !== null) as string[];
    const isCorrect = JSON.stringify(userAnswer) === JSON.stringify(question.answer);
    
    setHasValidated(true);
    
    if (isCorrect) {
      setFeedback({
        type: 'correct',
        message: '¡Correcto!'
      });
      onResult(true);
    } else {
      setFeedback({
        type: 'incorrect',
        message: question.explanation || 'Incorrecto. Inténtalo de nuevo.'
      });
      onResult(false);
    }
  }, [slots, question.answer, question.explanation, onResult, allSlotsFilled]);

  // Renderizar la frase con huecos
  const renderPromptWithSlots = () => {
    const parts = question.prompt.split('____');
    const result = [];
    
    for (let i = 0; i < parts.length; i++) {
      result.push(
        <span key={`text-${i}`} className="text-foreground">
          {parts[i]}
        </span>
      );
      
      if (i < parts.length - 1) {
        const slotIndex = i;
        const slotContent = slots[slotIndex];
        
        result.push(
          <button
            key={`slot-${i}`}
            onClick={() => handleSlotClick(slotIndex)}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, slotIndex)}
            className={`
              inline-flex items-center justify-center min-w-[72px] h-9 px-2 mx-1
              rounded-lg border border-slate-200 bg-white/70 text-sm text-slate-700
              transition-all duration-200 hover:border-slate-300 focus:outline-none 
              focus:ring-2 focus:ring-emerald-200 focus:border-emerald-300
              ${selectedOption && !slotContent ? 'ring-2 ring-emerald-200 border-emerald-300' : ''}
              ${slotContent ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : ''}
              ${hasValidated ? 'cursor-default' : 'cursor-pointer'}
            `}
            role="button"
            aria-label={
              slotContent 
                ? `Hueco ${slotIndex + 1} contiene ${slotContent}`
                : `Hueco ${slotIndex + 1} vacío`
            }
            disabled={hasValidated}
          >
            {slotContent || '____'}
          </button>
        );
      }
    }
    
    return result;
  };

  return (
    <div className="mx-auto w-full max-w-4xl py-4 space-y-6">
      {/* Prompt con huecos */}
      <Card className="p-4 md:p-6">
        <div className="mb-4">
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
            <span>Situación real • {question.slots} huecos</span>
            <div className="flex items-center gap-1">
              <span>Dificultad:</span>
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className={`text-sm ${
                      star <= (question.difficultyStars || question.difficulty || 1)
                        ? 'text-yellow-500'
                        : 'text-gray-300'
                    }`}
                    aria-hidden="true"
                  >
                    ★
                  </span>
                ))}
                <span className="ml-1 text-xs">
                  ({question.difficultyStars || question.difficulty || 1}/5)
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full flex flex-wrap justify-center text-base md:text-lg leading-relaxed text-center">
          {renderPromptWithSlots()}
        </div>
      </Card>

      {/* Fichas disponibles */}
      <Card className="p-4 md:p-6">
        <h3 className="text-sm font-medium text-muted-foreground mb-3">
          Arrastra o toca para colocar:
        </h3>
        <div className="mt-6 mx-auto md:max-w-3xl w-full md:flex md:flex-wrap md:justify-center md:gap-3 grid grid-cols-2 gap-2">
          {availableOptions.map((option, index) => (
            <button
              key={`${option}-${index}`}
              onClick={() => handleOptionClick(option)}
              draggable={!hasValidated}
              onDragStart={(e) => handleDragStart(e, option)}
              className={`
                shrink-0 px-3 h-9 rounded-lg border bg-white/80 shadow-sm text-sm
                transition-all duration-200 hover:shadow-md focus:outline-none
                focus:ring-2 focus:ring-emerald-200 focus:border-emerald-300
                ${selectedOption === option ? 'outline outline-2 outline-emerald-300 bg-emerald-50' : ''}
                ${hasValidated ? 'cursor-default opacity-50' : 'cursor-grab active:cursor-grabbing'}
              `}
              role="button"
              aria-label={`Ficha ${option}`}
              aria-grabbed={selectedOption === option}
              disabled={hasValidated}
            >
              {option}
            </button>
          ))}
        </div>
      </Card>

      {/* Feedback */}
      {feedback.type && (
        <Card className={`p-4 border-l-4 ${
          feedback.type === 'correct' 
            ? 'border-l-green-500 bg-green-50' 
            : 'border-l-red-500 bg-red-50'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {feedback.type === 'correct' ? (
                <CheckCircle2 className="h-5 w-5 text-green-600" />
              ) : (
                <XCircle className="h-5 w-5 text-red-600" />
              )}
              <p className={`text-sm font-medium ${
                feedback.type === 'correct' ? 'text-green-800' : 'text-red-800'
              }`}>
                {feedback.message}
              </p>
            </div>
            
            {/* Botón Reintentar solo si es incorrecto */}
            {feedback.type === 'incorrect' && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleRetry}
                className="ml-4 flex items-center gap-1 text-xs"
                aria-label="Reintentar pregunta con nuevo orden de opciones"
              >
                <RotateCcw className="h-3 w-3" />
                Reintentar
              </Button>
            )}
          </div>
        </Card>
      )}

      {/* Botón Continuar */}
      <div className="flex justify-end">
        <AccentButton
          onClick={handleValidate}
          disabled={!allSlotsFilled || hasValidated}
          className="px-6"
        >
          Continuar
        </AccentButton>
      </div>
    </div>
  );
}
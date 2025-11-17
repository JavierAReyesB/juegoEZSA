import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, RotateCcw, Home, ArrowRight } from "lucide-react";
import { AccentButton } from "@/components/atoms/AccentButton";
import { RAT_CASE_CONTENT } from "@/data/cases/rat-case";

interface RatCaseGameProps {
  onExit: () => void;
}

interface StepState {
  selectedAnswer: string | null;
  isCorrect: boolean | null;
  hasAnswered: boolean;
}

/**
 * Función para barajar opciones usando Fisher-Yates
 */
function shuffleOptions(options: string[]): string[] {
  const result = [...options];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function RatCaseGame({ onExit }: RatCaseGameProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [stepStates, setStepStates] = useState<StepState[]>(
    RAT_CASE_CONTENT.steps.map(() => ({
      selectedAnswer: null,
      isCorrect: null,
      hasAnswered: false
    }))
  );
  
  // Barajar opciones para cada paso (se mantiene estable durante la sesión)
  const [shuffledOptions] = useState(() => 
    RAT_CASE_CONTENT.steps.map(step => shuffleOptions(step.options))
  );

  const isGameComplete = currentStepIndex >= RAT_CASE_CONTENT.steps.length;
  const currentStep = isGameComplete ? null : RAT_CASE_CONTENT.steps[currentStepIndex];
  const currentState = isGameComplete ? null : stepStates[currentStepIndex];
  const isLastStep = currentStepIndex === RAT_CASE_CONTENT.steps.length - 1;

  // Calcular estadísticas
  const correctAnswers = stepStates.filter(state => state.isCorrect === true).length;
  const totalAnswered = stepStates.filter(state => state.hasAnswered).length;

  const handleAnswerSelect = useCallback((selectedOption: string) => {
    if (!currentState || !currentStep || currentState.hasAnswered) return;

    const isCorrect = selectedOption === currentStep.answer;
    
    setStepStates(prev => {
      const newStates = [...prev];
      newStates[currentStepIndex] = {
        selectedAnswer: selectedOption,
        isCorrect,
        hasAnswered: true
      };
      return newStates;
    });
  }, [currentState?.hasAnswered, currentStep?.answer, currentStepIndex]);

  const handleNext = useCallback(() => {
    if (isLastStep) {
      // Ir a pantalla de resumen
      setCurrentStepIndex(RAT_CASE_CONTENT.steps.length);
    } else {
      setCurrentStepIndex(prev => prev + 1);
    }
  }, [isLastStep]);

  const handleRestart = useCallback(() => {
    setCurrentStepIndex(0);
    setStepStates(RAT_CASE_CONTENT.steps.map(() => ({
      selectedAnswer: null,
      isCorrect: null,
      hasAnswered: false
    })));
  }, []);

  // Pantalla de resumen final
  if (isGameComplete) {
    const percentage = Math.round((correctAnswers / RAT_CASE_CONTENT.steps.length) * 100);
    
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto w-full max-w-4xl py-6 space-y-6"
      >
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-primary">
              Caso Completado
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center space-y-4">
              <div className="text-6xl font-bold text-primary">
                {correctAnswers}/{RAT_CASE_CONTENT.steps.length}
              </div>
              <div className="text-lg text-muted-foreground">
                {percentage}% de aciertos
              </div>
              
              <Badge 
                variant={percentage >= 70 ? "default" : "secondary"}
                className="text-base px-4 py-2"
              >
                {percentage >= 85 ? "¡Excelente trabajo!" : 
                 percentage >= 70 ? "Buen desempeño" : 
                 "Puedes mejorar"}
              </Badge>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                variant="outline"
                onClick={handleRestart}
                className="flex items-center gap-2"
                aria-label="Reintentar caso práctico"
              >
                <RotateCcw className="w-4 h-4" />
                Reintentar
              </Button>
              <AccentButton
                onClick={onExit}
                className="flex items-center gap-2"
                aria-label="Volver a lecciones"
              >
                <Home className="w-4 h-4" />
                Volver a Lecciones
              </AccentButton>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  // Si no hay currentStep o currentState, no renderizar (estado de transición)
  if (!currentStep || !currentState) {
    return null;
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto w-full max-w-4xl py-6 space-y-6"
    >
      {/* Progreso */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Paso {currentStepIndex + 1} de {RAT_CASE_CONTENT.steps.length}</span>
        <span>{correctAnswers}/{totalAnswered} correctas</span>
      </div>

      {/* Barra de progreso */}
      <div className="w-full bg-secondary rounded-full h-2">
        <div 
          className="bg-primary h-2 rounded-full transition-all duration-300"
          style={{ width: `${((currentStepIndex + 1) / RAT_CASE_CONTENT.steps.length) * 100}%` }}
        />
      </div>

      {/* Contenido principal */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStepIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                Situación {currentStepIndex + 1}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Escena */}
              <div className="p-4 bg-muted/50 rounded-lg border-l-4 border-primary">
                <p className="text-sm leading-relaxed">
                  {currentStep.scene}
                </p>
              </div>

              {/* Pregunta */}
              <div>
                <h3 className="font-medium text-base mb-4">
                  {currentStep.question}
                </h3>

                {/* Opciones */}
                <div className="space-y-3">
                  {shuffledOptions[currentStepIndex].map((option, index) => {
                    const isSelected = currentState.selectedAnswer === option;
                    const isCorrectOption = option === currentStep.answer;
                    
                    let buttonVariant: "outline" | "default" | "destructive" = "outline";
                    let extraClasses = "";
                    
                    if (currentState.hasAnswered) {
                      if (isSelected && currentState.isCorrect) {
                        buttonVariant = "default";
                        extraClasses = "bg-green-100 border-green-300 text-green-800 hover:bg-green-100";
                      } else if (isSelected && !currentState.isCorrect) {
                        buttonVariant = "destructive";
                        extraClasses = "bg-red-100 border-red-300 text-red-800 hover:bg-red-100";
                      } else if (isCorrectOption && !currentState.isCorrect) {
                        extraClasses = "bg-green-50 border-green-200 text-green-700";
                      }
                    }

                    return (
                      <Button
                        key={option}
                        variant={buttonVariant}
                        onClick={() => handleAnswerSelect(option)}
                        disabled={currentState.hasAnswered}
                        className={`w-full justify-start text-left h-auto py-3 px-4 ${extraClasses}`}
                        aria-label={`Opción ${index + 1}: ${option}`}
                      >
                        <span className="text-sm font-medium mr-3">
                          {String.fromCharCode(65 + index)}.
                        </span>
                        <span className="text-sm">
                          {option}
                        </span>
                      </Button>
                    );
                  })}
                </div>
              </div>

              {/* Feedback */}
              {currentState.hasAnswered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className={`border-l-4 ${
                    currentState.isCorrect 
                      ? "border-l-green-500 bg-green-50 border-green-200" 
                      : "border-l-red-500 bg-red-50 border-red-200"
                  }`}>
                    <CardContent className="pt-4">
                      <div className="flex items-start gap-3">
                        {currentState.isCorrect ? (
                          <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        ) : (
                          <XCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                        )}
                        <div className="space-y-2">
                          <p className={`text-sm font-medium ${
                            currentState.isCorrect ? "text-green-800" : "text-red-800"
                          }`}>
                            {currentState.isCorrect ? "¡Correcto!" : "Incorrecto"}
                          </p>
                          
                          {!currentState.isCorrect && (
                            <p className="text-sm text-red-700">
                              La respuesta correcta era: <strong>{currentStep.answer}</strong>
                            </p>
                          )}
                          
                          <p className={`text-sm ${
                            currentState.isCorrect ? "text-green-700" : "text-red-700"
                          }`}>
                            {currentStep.explanation}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              {/* Botón siguiente */}
              {currentState.hasAnswered && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="flex justify-end"
                >
                  <AccentButton
                    onClick={handleNext}
                    className="flex items-center gap-2"
                    aria-label={isLastStep ? "Finalizar caso" : "Siguiente situación"}
                  >
                    {isLastStep ? "Finalizar" : "Siguiente"}
                    <ArrowRight className="w-4 h-4" />
                  </AccentButton>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
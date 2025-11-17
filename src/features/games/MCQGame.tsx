import { useState } from "react";
import { Card } from "@/components/ui/card";
import { AccentButton } from "@/components/atoms/AccentButton";
import type { MCQQuestion } from "@/domain/types";

interface MCQGameProps {
  question: MCQQuestion;
  onResult: (ok: boolean) => void;
}

export function MCQGame({ question, onResult }: MCQGameProps) {
  const [picked, setPicked] = useState<string | null>(null);
  
  return (
    <Card className="p-6 bg-white/90 backdrop-blur border border-brand-gray-neutral shadow-lg">
      <div className="font-semibold mb-4 text-brand-text-dark text-lg">{question.prompt}</div>
      <div className="grid gap-3">
        {question.options.map((opt: string) => {
          const correct = picked && opt === question.answer;
          const isWrong = picked && opt !== question.answer && opt === picked;
          return (
            <button
              key={opt}
              onClick={() => !picked && setPicked(opt)}
              className={`w-full text-left px-4 py-3 rounded-xl border transition-all font-medium
                ${!picked && "hover:shadow-md hover:-translate-y-0.5 hover:border-brand-blue-pastel"}
                ${picked 
                  ? (correct 
                      ? "bg-brand-green-pastel/30 border-brand-green-pastel text-brand-text-dark" 
                      : isWrong 
                        ? "bg-red-50 border-red-200 text-red-700"
                        : "bg-white/70 border-brand-gray-neutral text-brand-text-medium"
                    ) 
                  : "bg-white/70 border-brand-gray-neutral text-brand-text-dark hover:bg-brand-blue-light/20"
                }`}
              disabled={!!picked}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {picked && (
        <div className={`mt-4 p-3 rounded-xl ${picked === question.answer ? "bg-brand-green-pastel/20 text-brand-text-dark" : "bg-red-50 text-red-700"}`}> 
          <div className="font-semibold">
            {picked === question.answer ? "¡Correcto!" : "Respuesta incorrecta."}
          </div>
          {question.explanation && (
            <div className="text-sm mt-1 text-brand-text-medium">{question.explanation}</div>
          )}
        </div>
      )}
      <div className="mt-6 flex justify-end">
        <AccentButton onClick={() => onResult(picked === question.answer)} disabled={!picked}>
          Continuar
        </AccentButton>
      </div>
    </Card>
  );
}
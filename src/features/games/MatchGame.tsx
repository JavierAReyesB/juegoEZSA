import { useState, useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AccentButton } from "@/components/atoms/AccentButton";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { MatchQuestion } from "@/domain/types";

interface MatchGameProps {
  question: MatchQuestion;
  onResult: (ok: boolean) => void;
}

export function MatchGame({ question, onResult }: MatchGameProps) {
  // options[i] must match answer[i] by index
  const pairs = question.options.map((opt: string, i: number) => ({ 
    left: opt, 
    right: question.answer[i] 
  }));
  
  const [right, setRight] = useState<string[]>(() => 
    pairs.map((p) => p.right).sort(() => Math.random() - 0.5)
  );

  const swap = (i: number, j: number) => 
    setRight((xs) => { 
      const n = [...xs]; 
      [n[i], n[j]] = [n[j], n[i]]; 
      return n; 
    });
    
  const correct = useMemo(() => 
    right.every((r: string, i: number) => r === pairs[i].right), 
    [right, pairs]
  );

  return (
    <Card className="p-6 bg-white/90 backdrop-blur border border-brand-gray-neutral shadow-lg">
      <div className="font-semibold mb-4 text-brand-text-dark text-lg">{question.prompt}</div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <h4 className="font-semibold text-brand-text-dark text-center">Términos</h4>
          {pairs.map((p: { left: string; right: string }) => (
            <div 
              key={p.left} 
              className="w-full px-4 py-3 rounded-xl bg-brand-blue-pastel/30 border border-brand-blue-pastel text-brand-text-dark font-medium text-center"
            >
              {p.left}
            </div>
          ))}
        </div>
        <div className="space-y-3">
          <h4 className="font-semibold text-brand-text-dark text-center">Definiciones</h4>
          {right.map((r: string, i: number) => {
            const isCorrectPosition = r === pairs[i].right;
            return (
              <div key={r} className="flex gap-2">
                <Button 
                  className={`flex-1 justify-center h-auto py-3 px-4 text-sm
                    ${isCorrectPosition 
                      ? "bg-brand-green-pastel/30 border-brand-green-pastel text-brand-text-dark hover:bg-brand-green-pastel/40" 
                      : "bg-white border-brand-gray-neutral text-brand-text-dark hover:bg-brand-blue-light/20"
                    }`} 
                  variant="outline"
                >
                  {r}
                </Button>
                <Button 
                  size="icon" 
                  variant="secondary" 
                  onClick={() => swap(i, Math.max(0, i - 1))}
                  disabled={i === 0}
                  className="hover:bg-brand-blue-light/20"
                >
                  <ChevronLeft className="w-4 h-4"/>
                </Button>
                <Button 
                  size="icon" 
                  variant="secondary" 
                  onClick={() => swap(i, Math.min(right.length - 1, i + 1))}
                  disabled={i === right.length - 1}
                  className="hover:bg-brand-blue-light/20"
                >
                  <ChevronRight className="w-4 h-4"/>
                </Button>
              </div>
            );
          })}
        </div>
      </div>
      <div className={`mt-4 p-3 rounded-xl text-sm font-medium text-center
        ${correct 
          ? "bg-brand-green-pastel/20 text-brand-text-dark" 
          : "bg-brand-blue-light/20 text-brand-text-medium"
        }`}>
        {correct ? "¡Todo emparejado correctamente!" : "Acomoda las definiciones hasta que coincidan con los términos."}
      </div>
      {question.explanation && correct && (
        <div className="mt-2 p-3 rounded-xl bg-brand-blue-light/20 text-brand-text-medium text-sm">
          {question.explanation}
        </div>
      )}
      <div className="mt-6 flex justify-end">
        <AccentButton onClick={() => onResult(correct)} disabled={!correct}>
          Continuar
        </AccentButton>
      </div>
    </Card>
  );
}
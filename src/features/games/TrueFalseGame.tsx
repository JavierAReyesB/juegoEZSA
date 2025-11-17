import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AccentButton } from "@/components/atoms/AccentButton";
import type { TrueFalseQuestion } from "@/domain/types";

interface TrueFalseGameProps {
  question: TrueFalseQuestion;
  onResult: (ok: boolean) => void;
}

export function TrueFalseGame({ question, onResult }: TrueFalseGameProps) {
  return (
    <Card className="p-6 bg-white/90 backdrop-blur border border-brand-gray-neutral shadow-lg">
      <div className="font-semibold mb-6 text-brand-text-dark text-lg">{question.prompt}</div>
      <div className="flex gap-4 justify-center">
        <AccentButton 
          onClick={() => onResult("true" === question.answer)}
          className="px-8 py-3"
        >
          Verdadero
        </AccentButton>
        <Button 
          variant="secondary" 
          onClick={() => onResult("false" === question.answer)}
          className="px-8 py-3"
        >
          Falso
        </Button>
      </div>
      {question.explanation && (
        <div className="mt-4 p-3 rounded-xl bg-brand-blue-light/20 text-brand-text-medium text-sm">
          {question.explanation}
        </div>
      )}
    </Card>
  );
}
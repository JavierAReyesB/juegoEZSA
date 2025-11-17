import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AccentButton } from "@/components/atoms/AccentButton";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { OrderQuestion } from "@/domain/types";

interface OrderGameProps {
  question: OrderQuestion;
  onResult: (ok: boolean) => void;
}

export function OrderGame({ question, onResult }: OrderGameProps) {
  const [items, setItems] = useState<string[]>(() => question.options.slice());
  
  const shuffleOnce = () => setItems((xs) => [...xs].sort(() => Math.random() - 0.5));
  useEffect(() => { 
    shuffleOnce(); 
  }, []);

  const move = (i: number, dir: -1 | 1) => {
    setItems((xs) => {
      const n = [...xs];
      const j = i + dir;
      if (j < 0 || j >= n.length) return n;
      [n[i], n[j]] = [n[j], n[i]];
      return n;
    });
  };

  const correct = JSON.stringify(items) === JSON.stringify(question.answer);

  return (
    <Card className="p-6 bg-white/90 backdrop-blur border border-brand-gray-neutral shadow-lg">
      <div className="font-semibold mb-4 text-brand-text-dark text-lg">{question.prompt}</div>
      <div className="space-y-3">
        {items.map((it: string, i: number) => (
          <div key={it} className="flex items-center justify-between p-3 rounded-xl bg-white/70 border border-brand-gray-neutral shadow-sm">
            <span className="font-medium text-brand-text-dark">{i + 1}. {it}</span>
            <div className="flex gap-1">
              <Button 
                variant="secondary" 
                size="icon" 
                onClick={() => move(i, -1)}
                disabled={i === 0}
                className="hover:bg-brand-blue-light/20"
              >
                <ChevronLeft className="w-4 h-4"/>
              </Button>
              <Button 
                variant="secondary" 
                size="icon" 
                onClick={() => move(i, +1)}
                disabled={i === items.length - 1}
                className="hover:bg-brand-blue-light/20"
              >
                <ChevronRight className="w-4 h-4"/>
              </Button>
            </div>
          </div>
        ))}
      </div>
      <div className={`mt-4 p-3 rounded-xl text-sm font-medium
        ${correct 
          ? "bg-brand-green-pastel/20 text-brand-text-dark" 
          : "bg-brand-blue-light/20 text-brand-text-medium"
        }`}>
        {correct ? "¡Orden correcto!" : "Ajusta el orden hasta que coincida"}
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
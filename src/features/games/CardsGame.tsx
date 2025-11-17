import { useState, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { AccentButton } from "@/components/atoms/AccentButton";
import type { CardQuestion } from "@/domain/types";

interface CardsGameProps {
  question: CardQuestion;
  onResult: (ok: boolean) => void;
}

export function CardsGame({ question, onResult }: CardsGameProps) {
  const deckRef = useRef<{ id: string; key: string; text: string }[]>();
  
  if (!deckRef.current) {
    const pairs = question.pairs.map((p: { a: string; b: string }, i: number) => ({ 
      id: `p${i}`, 
      a: p.a, 
      b: p.b 
    }));
    
    const cards = pairs.flatMap((p: { id: string; a: string; b: string }) => ([
      { id: `${p.id}-a`, key: p.id, text: p.a },
      { id: `${p.id}-b`, key: p.id, text: p.b },
    ]));
    
    // Shuffle the deck once
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    
    deckRef.current = cards;
  }
  
  const deck = deckRef.current;

  const [revealed, setRevealed] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [lock, setLock] = useState(false);

  const click = (id: string) => {
    if (lock || revealed.includes(id) || matched.includes(id) || revealed.length >= 2) return;
    
    const next = [...revealed, id];
    setRevealed(next);
    
    if (next.length === 2) {
      setLock(true);
      const c1 = deck.find((c) => c.id === next[0])!;
      const c2 = deck.find((c) => c.id === next[1])!;
      const isMatch = c1.key === c2.key && c1.id !== c2.id;
      setTimeout(() => {
        if (isMatch) setMatched((m) => [...m, c1.id, c2.id]);
        setRevealed([]);
        setLock(false);
      }, 800);
    }
  };

  const allMatched = matched.length === deck.length && deck.length > 0;

  return (
    <div className="space-y-4">
      <Card className="p-6 bg-white/90 backdrop-blur border border-brand-gray-neutral shadow-lg">
        <div className="font-semibold mb-4 text-brand-text-dark text-lg">{question.prompt}</div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {deck.map((c: { id: string; key: string; text: string }) => {
            const isUp = revealed.includes(c.id) || matched.includes(c.id);
            const isMatched = matched.includes(c.id);
            return (
              <motion.button
                key={c.id}
                onClick={() => click(c.id)}
                className={`h-16 sm:h-20 md:h-24 rounded-xl border shadow-sm flex items-center justify-center font-medium transition-all text-xs sm:text-sm p-2
                  ${isUp 
                    ? (isMatched 
                        ? "bg-brand-green-pastel/30 border-brand-green-pastel text-brand-text-dark" 
                        : "bg-white border-brand-blue-pastel text-brand-text-dark"
                      )
                    : "bg-gradient-to-br from-brand-blue-pastel/20 via-brand-blue-light/20 to-brand-green-pastel/20 border-brand-gray-neutral text-brand-text-medium hover:from-brand-blue-pastel/30 hover:via-brand-blue-light/30 hover:to-brand-green-pastel/30"
                  }`}
                whileTap={{ scale: 0.98 }}
                disabled={lock || revealed.length >= 2}
              >
                <AnimatePresence mode="wait">
                  {isUp ? (
                    <motion.span 
                      key="text"
                      initial={{ rotateY: 90, opacity: 0 }} 
                      animate={{ rotateY: 0, opacity: 1 }} 
                      exit={{ rotateY: -90, opacity: 0 }} 
                      transition={{ duration: 0.18 }}
                      className="text-center"
                    >
                      {c.text}
                    </motion.span>
                  ) : (
                    <motion.span 
                      key="card"
                      initial={{ opacity: 0.7 }} 
                      animate={{ opacity: 1 }} 
                      exit={{ opacity: 0.7 }}
                      className="text-2xl"
                    >
                      🂠
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>
        {allMatched && (
          <div className="mt-4 p-3 rounded-xl bg-brand-green-pastel/20 text-brand-text-dark font-semibold">
            ¡Excelente! Has emparejado todas las cartas.
          </div>
        )}
      </Card>
      <div className="flex justify-end">
        <AccentButton onClick={() => onResult(allMatched)} disabled={!allMatched}>
          Continuar
        </AccentButton>
      </div>
    </div>
  );
}
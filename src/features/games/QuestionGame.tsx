import type { Question } from "@/domain/types";
import { MCQGame } from "./MCQGame";
import { TrueFalseGame } from "./TrueFalseGame";
import { OrderGame } from "./OrderGame";
import { MatchGame } from "./MatchGame";
import { CardsGame } from "./CardsGame";
import { FillGame } from "./fill/FillGame";

interface QuestionGameProps {
  question: Question;
  onResult: (ok: boolean) => void;
}

export function QuestionGame({ question, onResult }: QuestionGameProps) {
  switch (question.type) {
    case "mcq":
      return <MCQGame question={question} onResult={onResult} />;
    case "truefalse":
      return <TrueFalseGame question={question} onResult={onResult} />;
    case "order":
      return <OrderGame question={question} onResult={onResult} />;
    case "match":
      return <MatchGame question={question} onResult={onResult} />;
    case "cards":
      return <CardsGame question={question} onResult={onResult} />;
    case "fill":
      return <FillGame question={question} onResult={onResult} />;
    default:
      // TypeScript exhaustiveness check
      const _exhaustive: never = question;
      return _exhaustive;
  }
}
import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { SectionTitle } from "@/components/atoms/SectionTitle";
import { CelebrateOverlay } from "@/components/molecules/CelebrateOverlay";
import { QuestionGame } from "./QuestionGame";
import { useData } from "@/data/context/DataContext";
import { buildSafetyQuizLesson } from "@/domain/seed/safetyQuizBank";
import { buildLessonFromBank, PROGRESSIVE_FILL_BANK } from "@/domain/seed/progressiveFillBank";
import { buildCustomerCareQuizLesson } from "@/domain/seed/customerCareQuizBank";
import { RatCaseGame } from "./cases/RatCaseGame";
import type { Lesson } from "@/domain/types";

interface PlayLessonProps {
  lesson: Lesson;
  userId: string;
  onExit: () => void;
  isDailyLesson?: boolean;
  dailyQuestionId?: string;
}

export function PlayLesson({ lesson, userId, onExit, isDailyLesson = false, dailyQuestionId }: PlayLessonProps) {
  const adapter = useData();
  
  // Estado para las preguntas generadas dinámicamente
  const [generatedQuestions, setGeneratedQuestions] = useState(() => {
    // Generar preguntas en la inicialización del componente
    if (lesson.dynamicQuestions) {
      switch (lesson.dynamicQuestions) {
        case "safety-quiz":
          return buildSafetyQuizLesson(5, lesson.id);
        case "customer-care-quiz":
          return buildCustomerCareQuizLesson(5, lesson.id);
        case "progressive-fill":
          return buildLessonFromBank(PROGRESSIVE_FILL_BANK, 4, lesson.id);
        default:
          console.warn(`Tipo de preguntas dinámicas no reconocido: ${lesson.dynamicQuestions}`);
          return lesson.questions;
      }
    }
    return lesson.questions;
  });

  // Regenerar preguntas cuando cambia la lección
  useEffect(() => {
    if (lesson.dynamicQuestions) {
      switch (lesson.dynamicQuestions) {
        case "safety-quiz":
          setGeneratedQuestions(buildSafetyQuizLesson(5, lesson.id));
          break;
        case "customer-care-quiz":
          setGeneratedQuestions(buildCustomerCareQuizLesson(5, lesson.id));
          break;
        case "progressive-fill":
          setGeneratedQuestions(buildLessonFromBank(PROGRESSIVE_FILL_BANK, 4, lesson.id));
          break;
        default:
          console.warn(`Tipo de preguntas dinámicas no reconocido: ${lesson.dynamicQuestions}`);
          setGeneratedQuestions(lesson.questions);
      }
    } else {
      setGeneratedQuestions(lesson.questions);
    }
  }, [lesson.id, lesson.dynamicQuestions]); // Solo regenerar cuando cambia el lesson.id
  
  // For daily lessons, filter to only the specific question
  const questions = isDailyLesson && dailyQuestionId 
    ? generatedQuestions.filter(q => q.id === dailyQuestionId)
    : generatedQuestions;
  
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  
  // Verificar si es un caso práctico
  if (lesson.caseStudy) {
    switch (lesson.caseStudy) {
      case "rat-control":
        return <RatCaseGame onExit={onExit} />;
      default:
        console.warn(`Caso práctico no reconocido: ${lesson.caseStudy}`);
        break;
    }
  }
  
  const q = questions[idx];

  const next = async (ok: boolean) => {
    setScore((s) => s + (ok ? 1 : 0));
    if (idx < questions.length - 1) {
      setIdx(idx + 1);
    } else {
      // Complete daily lesson if it's a daily lesson
      if (isDailyLesson && ok) {
        await adapter.completeDailyLesson(userId);
      }
      
      // Update progress locally (XP & mastered ids) then celebrate
      const progress = await adapter.loadUserProgress(userId);
      if (progress) {
        // Mark questions as mastered if answered correctly
        lesson.questions.forEach((qq) => {
          if (ok) progress.masteredQuestions.add(qq.id);
        });
        progress.xp += Math.max(1, score);
        await adapter.saveUserProgress(progress);
      }
      setCelebrate(true);
    }
  };

  return (
    <div className="space-y-6">
      <SectionTitle 
        icon={Play} 
        title={isDailyLesson ? "🔥 Lección Diaria" : `Jugando: ${lesson.title}`} 
        subtitle={`${idx + 1}/${questions.length}`} 
      />
      <Progress 
        value={((idx + 1) / questions.length) * 100} 
        className="w-full"
      />
      <AnimatePresence mode="wait">
        <motion.div 
          key={q.id} 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          <QuestionGame question={q} onResult={next} />
        </motion.div>
      </AnimatePresence>
      <CelebrateOverlay show={celebrate} onDone={onExit} />
    </div>
  );
}
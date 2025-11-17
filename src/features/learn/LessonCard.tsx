import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { Card } from "@/components/ui/card";
import { AccentButton } from "@/components/atoms/AccentButton";
import { Tag } from "@/components/atoms/Tag";
import type { Lesson } from "@/domain/types";

interface LessonCardProps {
  lesson: Lesson;
  onPlay: (lesson: Lesson) => void;
}

export function LessonCard({ lesson, onPlay }: LessonCardProps) {
  return (
    <motion.div whileHover={{ y: -4 }} className="h-full">
      <Card className="p-6 h-full min-h-[280px] flex flex-col justify-between bg-white/90 backdrop-blur border border-brand-gray-neutral shadow-lg hover:shadow-xl transition-all duration-200 hover:border-brand-blue-pastel/60">
        <div className="flex-1 flex flex-col">
          <div className="text-lg font-semibold mb-2 text-brand-text-dark line-clamp-2">{lesson.title}</div>
          <div className="text-sm text-brand-text-medium mb-3 line-clamp-3 flex-1">{lesson.description}</div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-brand-text-light pt-2 border-t border-brand-gray-neutral">
            <span className="inline-flex items-center gap-1">
              ⏱ {lesson.estMinutes ?? 5} min
            </span>
            <span>•</span>
            <span>{lesson.questions.length} preguntas</span>
            {lesson.tags?.slice(0, 2).map((t) => (
              <Tag 
                key={t} 
                text={t} 
                variant={t as 'compliance' | 'soporte' | 'producto' | 'general'} 
              />
            ))}
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-brand-gray-neutral">
          <AccentButton onClick={() => onPlay(lesson)} className="w-full flex items-center justify-center gap-2">
            <Play className="w-4 h-4"/> Jugar
          </AccentButton>
        </div>
      </Card>
    </motion.div>
  );
}
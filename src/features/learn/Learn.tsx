import { useState, useEffect } from "react";
import { Layers } from "lucide-react";
import { SectionTitle } from "@/components/atoms/SectionTitle";
import { LessonCard } from "./LessonCard";
import { PathCard } from "./PathCard";
import { useData } from "@/data/context/DataContext";
import type { Lesson, ContentPack } from "@/domain/types";

interface LearnProps {
  onPlay: (lesson: Lesson) => void;
  onNavigateToPath?: () => void;
}

export function Learn({ onPlay, onNavigateToPath }: LearnProps) {
  const adapter = useData();
  const [packs, setPacks] = useState<ContentPack[] | null>(null);
  
  useEffect(() => { 
    adapter.loadContentPacks().then(setPacks); 
  }, [adapter]);

  return (
    <div className="space-y-6">
      <SectionTitle icon={Layers} title="Lecciones" subtitle="Selecciona un módulo para jugar" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
        {/* Card especial del Path */}
        {onNavigateToPath && (
          <PathCard onNavigate={onNavigateToPath} />
        )}

        {/* Lecciones normales */}
        {packs?.flatMap((p) => p.lessons.map((l) => (
          <LessonCard key={l.id} lesson={l} onPlay={onPlay} />
        )))}
      </div>
    </div>
  );
}
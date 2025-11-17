import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Play, CheckCircle2 } from "lucide-react";
import { useData } from "@/data/context/DataContext";
import type { UserProgress, Question } from "@/domain/types";

interface DailyLessonProps {
  userId: string;
  progress: UserProgress;
  onLessonStart: (lessonId: string, questionId: string) => Promise<void>;
}

export function DailyLesson({ userId, progress, onLessonStart }: DailyLessonProps) {
  const adapter = useData();
  const [dailyQuestion, setDailyQuestion] = useState<Question | null>(null);
  const [dailyLessonInfo, setDailyLessonInfo] = useState<{lessonId: string, questionId: string} | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDailyLesson = async () => {
      setLoading(true);
      try {
        const info = await adapter.getDailyLesson(userId);
        if (info) {
          setDailyLessonInfo(info);
          
          // Find the actual question
          const packs = await adapter.loadContentPacks();
          for (const pack of packs) {
            for (const lesson of pack.lessons) {
              const question = lesson.questions.find(q => q.id === info.questionId);
              if (question) {
                setDailyQuestion(question);
                break;
              }
            }
          }
        }
      } catch (error) {
        console.error('Error loading daily lesson:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDailyLesson();
  }, [adapter, userId, progress.lastDailyLessonDate]);

  if (loading) {
    return (
      <Card className="p-6 border-border/50 shadow-sm">
        <div className="animate-pulse">
          <div className="h-4 bg-slate-200 rounded w-32 mb-3"></div>
          <div className="h-6 bg-slate-200 rounded w-48 mb-4"></div>
          <div className="h-10 bg-slate-200 rounded w-32"></div>
        </div>
      </Card>
    );
  }

  if (!dailyQuestion || !dailyLessonInfo) {
    return (
      <Card className="p-6 border-border/50 shadow-sm">
        <h3 className="font-semibold text-lg mb-2">Lección Diaria</h3>
        <p className="text-muted-foreground text-sm">No hay lección disponible hoy</p>
      </Card>
    );
  }

  const isCompleted = progress.dailyLessonCompleted && 
    progress.lastDailyLessonDate === new Date().toISOString().split('T')[0];

  const getQuestionTypeLabel = (type: string) => {
    switch (type) {
      case 'mcq': return 'Pregunta de opción múltiple';
      case 'truefalse': return 'Verdadero o Falso';
      case 'cards': return 'Juego de memoria';
      case 'order': return 'Ordenar elementos';
      case 'match': return 'Emparejar elementos';
      case 'fill': return 'Completa la frase';
      default: return 'Pregunta';
    }
  };

  return (
    <Card className={`p-3 md:p-6 lg:p-7 border-border/50 shadow-sm hover:shadow-md transition-shadow relative ${!isCompleted ? 'border-l-4 border-l-brand-green' : ''}`}>
      {/* Layout móvil con flex columna, desktop con grid */}
      <div className="flex flex-col space-y-3 md:space-y-0 md:grid md:gap-4 md:grid-cols-[auto_1fr_auto] md:items-center">
        
        {/* Móvil: Header compacto en una línea */}
        <div className="flex items-center justify-between gap-2 md:flex-col md:flex-row md:items-center md:gap-2">
          {/* Título principal */}
          <h3 className="font-semibold text-base md:text-lg">Lección Diaria</h3>
          
          {/* Chips de estado y racha */}
          <div className="inline-flex items-center gap-1">
            {/* Contador de racha */}
            <div className="inline-flex items-center gap-1 px-2 py-0.5 md:py-1 text-xs md:text-sm text-muted-foreground bg-muted/30 rounded-md md:rounded-full">
              <span aria-hidden="true">🔥</span>
              <span className="whitespace-nowrap">{progress.streakDays} días</span>
            </div>
            
            {/* Badge de estado */}
            {isCompleted ? (
              <span className="inline-flex items-center px-2 py-0.5 md:py-1 rounded-md md:rounded-full text-xs font-medium bg-brand-green/10 text-brand-green border border-brand-green/20 whitespace-nowrap">
                Completada
              </span>
            ) : (
              <span className="inline-flex items-center px-2 py-0.5 md:py-1 rounded-md md:rounded-full text-xs font-medium bg-orange-50 text-orange-600 border border-orange-200 animate-pulse whitespace-nowrap">
                Pendiente
              </span>
            )}
          </div>
        </div>
        
        {/* Descripción: título + subtítulo */}
        <div className="flex-1 min-w-0">
          <p className="text-sm md:text-base font-semibold md:font-medium mb-1 line-clamp-1 md:truncate">
            {getQuestionTypeLabel(dailyQuestion.type)}
          </p>
          <p className="text-xs md:text-sm text-muted-foreground leading-snug line-clamp-2">
            {dailyQuestion.prompt}
          </p>
        </div>
        
        {/* CTA: botón full width en móvil */}
        <div className="flex items-center md:justify-end">
          {isCompleted ? (
            <div className="flex items-center gap-2 text-brand-green text-sm font-medium w-full justify-center md:w-auto">
              <CheckCircle2 className="h-4 w-4" />
              <span>✅ Completada</span>
            </div>
          ) : (
            <button
              onClick={async () => {
                if (dailyLessonInfo) {
                  await onLessonStart(dailyLessonInfo.lessonId, dailyLessonInfo.questionId);
                }
              }}
              className="inline-flex items-center justify-center gap-2 w-full h-10 md:w-44 lg:w-48 md:h-auto px-4 py-2 bg-brand-gradient-blue-green text-white rounded-lg font-medium text-sm hover:bg-brand-gradient-blue-green-hover transition-all duration-200 hover:scale-105 focus:ring-2 focus:ring-brand-blue focus:ring-offset-2"
              aria-label="Iniciar lección diaria"
            >
              <Play className="h-4 w-4" />
              Jugar ahora
            </button>
          )}
        </div>
      </div>
    </Card>
  );
}
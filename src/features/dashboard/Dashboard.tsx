import { ActivityFeed } from "@/components/activity/ActivityFeed";
import { useData } from "@/data/context/DataContext";
import type { ActivityEvent, ContentPack, Lesson, User, UserProgress } from "@/domain/types";
import { useEffect, useMemo, useState } from "react";
import { DailyLesson } from "./DailyLesson";
import { ProfileCard } from "./ProfileCard";
import { QuickActions } from "./QuickActions";
import { StatsRow } from "./StatsRow";

interface DashboardProps {
  userId: string;
  onLessonStart?: (lesson: Lesson, questionId: string) => void;
  onPendingDailyChange?: (hasPending: boolean) => void;
}

export function Dashboard({ userId, onLessonStart, onPendingDailyChange }: DashboardProps) {
  const adapter = useData();
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [activities, setActivities] = useState<ActivityEvent[]>([]);
  const [packs, setPacks] = useState<ContentPack[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasPendingDaily, setHasPendingDaily] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [userProgress, contentPacks, userData, activityData, pendingDaily] = await Promise.all([
          adapter.loadUserProgress(userId),
          adapter.loadContentPacks(),
          adapter.loadUser(userId),
          adapter.loadRecentActivity(userId),
          adapter.hasPendingDaily(userId)
        ]);
        setProgress(userProgress);
        setPacks(contentPacks);
        setUser(userData);
        setActivities(activityData);
        setHasPendingDaily(pendingDaily);
        onPendingDailyChange?.(pendingDaily);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [adapter, userId]);

  const stats = useMemo(() => {
    if (!progress || !packs.length) return null;
    
    const totalQuestions = packs.flatMap(p => p.lessons).flatMap(l => l.questions).length;
    const completionRate = totalQuestions > 0 ? Math.round((progress.masteredQuestions.size / totalQuestions) * 100) : 0;
    
    return {
      xp: progress.xp,
      streak: progress.streakDays,
      completion: completionRate,
      totalLessons: packs.flatMap(p => p.lessons).length
    };
  }, [progress, packs]);

  const handleDailyLessonStart = async (lessonId: string, questionId: string) => {
    try {
      // Find the lesson by lessonId
      const lesson = packs.flatMap(p => p.lessons).find(l => l.id === lessonId);
      if (lesson && onLessonStart) {
        onLessonStart(lesson, questionId);
      }
    } catch (error) {
      console.error('Error starting daily lesson:', error);
    }
  };

  if (loading || !progress || !user) {
    return (
      <main className="scroll-mt-32 py-8">
        <div className="max-w-[1120px] mx-auto w-full px-4 md:px-6">
          <div className="space-y-6">
            {/* Skeleton Perfil */}
            <div className="h-32 bg-slate-200/60 rounded-2xl animate-pulse"></div>
            
            {/* Skeleton Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="h-24 bg-slate-200/60 rounded-xl animate-pulse"></div>
              <div className="h-24 bg-slate-200/60 rounded-xl animate-pulse"></div>
              <div className="h-24 bg-slate-200/60 rounded-xl animate-pulse"></div>
              <div className="h-24 bg-slate-200/60 rounded-xl animate-pulse"></div>
            </div>
            
            {/* Skeleton Actividad + Acciones */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <div className="h-40 bg-slate-200/60 rounded-2xl animate-pulse"></div>
              </div>
              <div className="lg:col-span-1">
                <div className="h-40 bg-slate-200/60 rounded-2xl animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="scroll-mt-32 py-8">
      <div className="max-w-[1120px] mx-auto w-full px-4 md:px-6">
        <div className="space-y-6">
          {/* Sección Perfil - Full width */}
          <section aria-labelledby="profile-heading">
            <ProfileCard user={user} progress={progress} />
          </section>

          {/* Sección Lección Diaria */}
          <section aria-labelledby="daily-lesson-heading">
            <DailyLesson 
              userId={userId} 
              progress={progress} 
              onLessonStart={handleDailyLessonStart}
            />
          </section>

          {/* Sección Estadísticas - Una fila */}
          <section aria-labelledby="stats-heading">
            <StatsRow 
              xp={stats?.xp || 0}
              streakDays={stats?.streak || 0}
              progressPct={stats?.completion || 0}
              lessonsCount={stats?.totalLessons || 0}
            />
          </section>

          

          {/* Sección inferior - Actividad + Acciones */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <ActivityFeed activities={activities} />
            </div>
            <div className="lg:col-span-1">
              <QuickActions />
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
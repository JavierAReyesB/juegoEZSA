import { TrendingUp, Flame, Target, BookOpen } from "lucide-react";

interface StatsGridProps {
  xp: number;
  streakDays: number;
  progressPct: number;
  lessonsCount: number;
}

export function StatsGrid({ xp, streakDays, progressPct, lessonsCount }: StatsGridProps) {
  const stats = [
    {
      label: "Experiencia",
      value: `${xp} XP`,
      icon: TrendingUp,
      color: "text-blue-600",
      bg: "bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-100/60"
    },
    {
      label: "Racha",
      value: `${streakDays} días`,
      icon: Flame,
      color: "text-orange-600",
      bg: "bg-gradient-to-br from-orange-50 to-amber-50 border-orange-100/60"
    },
    {
      label: "Progreso",
      value: `${progressPct}%`,
      icon: Target,
      color: "text-emerald-600",
      bg: "bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-100/60"
    },
    {
      label: "Lecciones",
      value: lessonsCount,
      icon: BookOpen,
      color: "text-cyan-600",
      bg: "bg-gradient-to-br from-cyan-50 to-blue-50 border-cyan-100/60"
    }
  ];

  return (
    <div 
      className="p-6 rounded-2xl bg-white border border-slate-200/60 shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:shadow-md transition-all duration-200"
    >
      <h3 className="text-lg font-semibold text-slate-900 mb-4">Estadísticas</h3>
      
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="p-4 rounded-xl border border-slate-200/60 hover:border-slate-300/60 hover:shadow-sm transition-all duration-200 h-full flex flex-col justify-between"
              style={{
                minHeight: '88px'
              }}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="text-xs uppercase tracking-wide text-slate-600 font-medium">
                  {stat.label}
                </div>
                <div className={`w-7 h-7 rounded-full ${stat.bg} border flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-3.5 h-3.5 ${stat.color}`} />
                </div>
              </div>
              <div className="text-xl font-bold text-slate-900">
                {stat.value}
              </div>
              {stat.label === "Progreso" && (
                <div className="mt-2">
                  <div className="w-full bg-slate-200 rounded-full h-1.5">
                    <div 
                      className="bg-gradient-to-r from-emerald-500 to-green-500 h-1.5 rounded-full transition-all duration-500"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
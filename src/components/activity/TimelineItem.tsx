import { Clock, Trophy, BookOpen, Star, LogIn, Zap } from "lucide-react";
import type { ActivityEvent } from "@/domain/types";

interface TimelineItemProps {
  activity: ActivityEvent;
  isLast?: boolean;
  density?: "compact" | "comfortable";
  showTimeline?: boolean;
}

export function TimelineItem({ 
  activity, 
  isLast = false, 
  density = "compact",
  showTimeline = true 
}: TimelineItemProps) {
  const getActivityConfig = (type: ActivityEvent['type']) => {
    switch (type) {
      case 'lesson_completed': 
        return {
          icon: BookOpen,
          bgGradient: 'bg-gradient-to-br from-blue-50 to-cyan-50',
          iconColor: 'text-brand-blue-pastel',
          chipBg: 'bg-blue-50 border border-blue-100',
          chipText: 'text-blue-700',
          chipLabel: 'Lección'
        };
      case 'badge_earned': 
        return {
          icon: Trophy,
          bgGradient: 'bg-gradient-to-br from-emerald-50 to-green-50',
          iconColor: 'text-brand-green-pastel',
          chipBg: 'bg-emerald-50 border border-emerald-100',
          chipText: 'text-emerald-700',
          chipLabel: 'Badge'
        };
      case 'streak_milestone': 
        return {
          icon: Star,
          bgGradient: 'bg-gradient-to-br from-amber-50 to-yellow-50',
          iconColor: 'text-amber-600',
          chipBg: 'bg-amber-50 border border-amber-100',
          chipText: 'text-amber-700',
          chipLabel: 'Racha'
        };
      case 'login': 
        return {
          icon: LogIn,
          bgGradient: 'bg-gradient-to-br from-slate-50 to-gray-50',
          iconColor: 'text-slate-500',
          chipBg: 'bg-slate-50 border border-slate-100',
          chipText: 'text-slate-600',
          chipLabel: 'Sesión'
        };
      default: 
        return {
          icon: Clock,
          bgGradient: 'bg-gradient-to-br from-slate-50 to-gray-50',
          iconColor: 'text-slate-500',
          chipBg: 'bg-slate-50 border border-slate-100',
          chipText: 'text-slate-600',
          chipLabel: 'Actividad'
        };
    }
  };

  const formatRelativeTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffMinutes < 60) return `Hace ${diffMinutes}m`;
    if (diffHours < 24) return `Hace ${diffHours}h`;
    if (diffDays < 7) return `Hace ${diffDays}d`;
    return date.toLocaleDateString('es-ES');
  };

  const config = getActivityConfig(activity.type);
  const Icon = config.icon;
  const timeString = formatRelativeTime(activity.timestamp);
  
  const isCompact = density === "compact";
  const iconSize = isCompact ? "w-4 h-4" : "w-5 h-5";
  const containerSize = isCompact ? "w-7 h-7" : "w-8 h-8";
  const padding = isCompact ? "px-3 py-2" : "px-4 py-3";
  const gapSize = isCompact ? "gap-3" : "gap-4";

  const formatTitle = (title: string) => {
    // Enhanced title formatting with semantic highlighting
    if (activity.type === 'lesson_completed') {
      return (
        <span className="font-medium text-[15px] md:text-sm leading-tight">
          Completaste <span className="text-slate-900 font-semibold">"{title}"</span>
        </span>
      );
    }
    if (activity.type === 'badge_earned') {
      return (
        <span className="font-medium text-[15px] md:text-sm leading-tight">
          Ganaste el badge <span className="text-slate-900 font-semibold">{title}</span>
        </span>
      );
    }
    return (
      <span className="font-medium text-[15px] md:text-sm leading-tight text-slate-700">
        {title}
      </span>
    );
  };

  if (!showTimeline) {
    // Single column layout for desktop and grid for smaller screens
    return (
      <div 
        className={`group bg-white border border-slate-200/60 rounded-lg hover:shadow-md hover:-translate-y-0.5 hover:ring-1 hover:ring-slate-200/70 transition-all duration-200 cursor-pointer focus-within:ring-2 focus-within:ring-brand-blue-pastel/60 focus-within:ring-offset-1 ${isCompact ? padding : 'p-3 md:p-4'} md:min-h-[72px] lg:px-4 lg:py-3`}
        style={{
          boxShadow: '0 1px 2px rgba(0,0,0,0.04)'
        }}
        tabIndex={0}
        role="button"
        aria-label={`${activity.type === 'lesson_completed' ? 'Lección completada' : activity.type === 'badge_earned' ? 'Badge ganado' : 'Actividad'} ${activity.title}, hace ${timeString}`}
      >
        {/* Mobile/tablet: flex layout */}
        <div className="flex items-start gap-3 lg:hidden">
          {/* Icon with gradient background */}
          <div className={`${containerSize} rounded-full ${config.bgGradient} flex items-center justify-center flex-shrink-0 ring-1 ring-white/20`}>
            <Icon className={`${iconSize} ${config.iconColor}`} />
          </div>
          
          {/* Content in single elegant line */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <div className="flex-1 min-w-0 line-clamp-1">
                {formatTitle(activity.title)}
              </div>
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${config.chipBg} ${config.chipText} flex-shrink-0`}>
                {config.chipLabel}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <time 
                dateTime={activity.timestamp}
                className="text-xs text-slate-500"
                aria-label={`Actividad realizada ${timeString}`}
              >
                {timeString}
              </time>
            </div>
          </div>
        </div>

        {/* Desktop: simplified single column layout */}
        <div className="hidden lg:flex items-center gap-4 min-h-[40px]">
          {/* Icon */}
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-100 to-slate-50 flex items-center justify-center ring-1 ring-white/60 flex-shrink-0">
            <div className={`w-6 h-6 rounded-full ${config.bgGradient} flex items-center justify-center ring-1 ring-white/20`}>
              <Icon className="w-3 h-3 text-slate-600" />
            </div>
          </div>
          
          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="line-clamp-1">
                  {activity.type === 'lesson_completed' ? (
                    <span className="font-medium text-sm leading-tight text-slate-700">
                      Completaste <span className="text-slate-900 font-semibold">"{activity.title}"</span>
                    </span>
                  ) : activity.type === 'badge_earned' ? (
                    <span className="font-medium text-sm leading-tight text-slate-700">
                      Ganaste el badge <span className="text-slate-900 font-semibold">{activity.title}</span>
                    </span>
                  ) : (
                    <span className="font-medium text-sm leading-tight text-slate-700">
                      {activity.title}
                    </span>
                  )}
                </div>
              </div>
              
              {/* Right side metadata */}
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${config.chipBg} ${config.chipText}`}>
                  {config.chipLabel}
                </span>
                <span className="text-slate-400 text-xs">·</span>
                <time 
                  dateTime={activity.timestamp}
                  className="text-xs text-slate-500"
                  aria-label={`Actividad realizada ${timeString}`}
                >
                  {timeString}
                </time>
                <span className="text-xs text-brand-blue-pastel/0 group-hover:text-brand-blue-pastel transition-colors duration-200 font-medium">
                  Ver →
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative flex items-start ${gapSize} group`}>
      {/* Subtle timeline line with node */}
      {!isLast && showTimeline && (
        <div className={`absolute ${isCompact ? 'left-3.5 top-8' : 'left-4 top-9'} w-px h-full bg-slate-200/40`} />
      )}
      
      {/* Timeline node */}
      {showTimeline && (
        <div className={`absolute ${isCompact ? 'left-2.5 top-7' : 'left-3 top-8'} w-2 h-2 rounded-full bg-slate-300 z-20`} />
      )}
      
      {/* Icon circle with gradient */}
      <div className={`relative z-10 ${containerSize} rounded-full ${config.bgGradient} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-200 ring-1 ring-white/20`}>
        <Icon className={`${iconSize} ${config.iconColor}`} />
      </div>
      
      {/* Content card */}
      <div 
        className={`flex-1 min-w-0 bg-white border border-slate-200/60 rounded-lg ${padding} group-hover:shadow-md group-hover:-translate-y-0.5 group-hover:ring-1 group-hover:ring-slate-200/70 transition-all duration-200 cursor-pointer focus-within:ring-2 focus-within:ring-brand-blue-pastel/60 focus-within:ring-offset-1`}
        style={{
          boxShadow: '0 1px 2px rgba(0,0,0,0.04)'
        }}
        tabIndex={0}
        role="button"
        aria-label={`Ver detalles de actividad: ${activity.title}`}
      >
        {/* Single elegant line layout */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <div className="flex-1 min-w-0 line-clamp-1">
              {formatTitle(activity.title)}
            </div>
            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${config.chipBg} ${config.chipText} flex-shrink-0`}>
              {config.chipLabel}
            </span>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-slate-400 text-xs hidden sm:inline">·</span>
            <time 
              dateTime={activity.timestamp}
              className="text-xs text-slate-500"
              aria-label={`Actividad realizada ${timeString}`}
            >
              {timeString}
            </time>
            <span className="hidden md:inline-flex text-xs text-brand-blue-pastel/0 group-hover:text-brand-blue-pastel transition-colors duration-200 font-medium ml-1">
              Ver →
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
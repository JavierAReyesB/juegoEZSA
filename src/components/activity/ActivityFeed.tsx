import { Clock, CheckCircle2, Award, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ActivityItem, ActivityType } from "@/types/activity";
import type { ActivityEvent } from "@/domain/types";

interface ActivityFeedProps {
  activities: ActivityEvent[];
  maxItems?: number;
}

const getActivityConfig = (type: ActivityType) => {
  switch (type) {
    case "lesson":
      return {
        icon: CheckCircle2,
        iconColor: "text-brand-blue",
        iconBg: "bg-brand-blue/15",
        badge: "Lección",
        variant: "lesson" as const
      };
    case "streak":
      return {
        icon: Award,
        iconColor: "text-brand-turquoise",
        iconBg: "bg-brand-turquoise/15",
        badge: "Racha",
        variant: "streak" as const
      };
    case "badge":
      return {
        icon: Target,
        iconColor: "text-brand-green",
        iconBg: "bg-brand-green/15",
        badge: "Badge",
        variant: "badge" as const
      };
    default:
      return {
        icon: CheckCircle2,
        iconColor: "text-brand-blue",
        iconBg: "bg-brand-blue/15",
        badge: "Actividad",
        variant: "lesson" as const
      };
  }
};

const mapActivityEventToItem = (event: ActivityEvent): ActivityItem => {
  let type: ActivityType = "lesson";
  let description = "";

  switch (event.type) {
    case "lesson_completed":
      type = "lesson";
      description = "Completaste una lección con éxito";
      break;
    case "streak_milestone":
      type = "streak";
      description = "Alcanzaste un nuevo hito en tu racha";
      break;
    case "badge_earned":
      type = "badge";
      description = "Ganaste un nuevo logro";
      break;
  }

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

  return {
    id: event.id,
    type,
    title: event.title,
    description,
    time: formatRelativeTime(event.timestamp),
    timestamp: event.timestamp
  };
};

export function ActivityFeed({ activities, maxItems = 8 }: ActivityFeedProps) {
  const items = activities.slice(0, maxItems).map(mapActivityEventToItem);

  if (items.length === 0) {
    return (
      <div 
        className="p-6 rounded-2xl bg-white border border-slate-200/60 shadow-lg"
        style={{
          boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 8px 16px rgba(0,0,0,0.04)'
        }}
      >
        <h2 id="activity-heading" className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-slate-600" />
          Actividad Reciente
        </h2>
        <div className="text-center py-8">
          <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-brand-blue/15 border border-brand-blue/30 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6 text-brand-blue" />
          </div>
          <p className="text-sm text-slate-600">
            No hay actividad reciente
          </p>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="p-6 rounded-2xl bg-white border border-slate-200/60 shadow-lg"
      style={{
        boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 8px 16px rgba(0,0,0,0.04)'
      }}
    >
      <h2 id="activity-heading" className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
        <Clock className="w-5 h-5 text-slate-600" />
        Actividad Reciente
      </h2>
      
      <div className="space-y-0" aria-labelledby="activity-heading">
        {items.map((item, index) => {
          const config = getActivityConfig(item.type);
          const Icon = config.icon;
          const isLast = index === items.length - 1;
          
          return (
            <div
              key={item.id}
              className={`flex items-start gap-3 py-3 ${!isLast ? 'border-b border-border/50' : ''}`}
              role="listitem"
            >
              {/* Icono con chip suave */}
              <div className={`w-8 h-8 rounded-full ${config.iconBg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                <Icon className={`w-4 h-4 ${config.iconColor}`} />
              </div>
              
              {/* Contenido */}
              <div className="flex-1 min-w-0">
                {/* Título y Badge */}
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-sm font-medium text-slate-900 truncate flex-1">
                    {item.title}
                  </h3>
                  <Badge variant={config.variant} className="text-xs flex-shrink-0">
                    {config.badge}
                  </Badge>
                </div>
                
                {/* Descripción */}
                {item.description && (
                  <p className="text-sm text-slate-600 mb-1 line-clamp-2">
                    {item.description}
                  </p>
                )}
                
                {/* Tiempo */}
                {item.timestamp ? (
                  <time 
                    dateTime={item.timestamp}
                    className="text-xs text-slate-500"
                    title={new Date(item.timestamp).toLocaleString('es-ES')}
                  >
                    {item.time}
                  </time>
                ) : (
                  <p className="text-xs text-slate-500">
                    {item.time}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
      
      {activities.length > maxItems && (
        <div className="mt-4 pt-4 border-t border-slate-200/50">
          <button className="w-full text-sm text-brand-blue hover:text-brand-blue/80 font-medium py-2 rounded-lg hover:bg-slate-50 transition-colors focus:ring-2 focus:ring-brand-blue/60 focus:ring-offset-2 focus:outline-none">
            Ver todas las actividades ({activities.length})
          </button>
        </div>
      )}
    </div>
  );
}
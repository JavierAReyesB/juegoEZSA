import React from "react";
import { Clock, BookOpen, Play } from "lucide-react";
import { TimelineItem } from "./TimelineItem";
import { ActivitySkeleton } from "./ActivitySkeleton";
import { ActivityDateGroup } from "./ActivityDateGroup";
import type { ActivityEvent } from "@/domain/types";

interface RecentActivityProps {
  activities: ActivityEvent[];
  loading?: boolean;
  density?: "compact" | "comfortable";
  maxItems?: number;
}

export function RecentActivity({ 
  activities, 
  loading = false, 
  density = "compact",
  maxItems = 10 
}: RecentActivityProps) {
  const groupActivitiesByDate = (activities: ActivityEvent[]) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000);
    const thisWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);

    const groups: { [key: string]: ActivityEvent[] } = {
      'Hoy': [],
      'Ayer': [],
      'Esta semana': [],
      'Anterior': []
    };

    activities.forEach(activity => {
      const activityDate = new Date(activity.timestamp);
      const activityDay = new Date(activityDate.getFullYear(), activityDate.getMonth(), activityDate.getDate());

      if (activityDay.getTime() === today.getTime()) {
        groups['Hoy'].push(activity);
      } else if (activityDay.getTime() === yesterday.getTime()) {
        groups['Ayer'].push(activity);
      } else if (activityDate >= thisWeek) {
        groups['Esta semana'].push(activity);
      } else {
        groups['Anterior'].push(activity);
      }
    });

    return groups;
  };

  const isCompact = density === "compact";
  const useGrid = activities.length > 6; // Use grid for desktop efficiency
  const padding = isCompact ? "p-4" : "p-6";
  const headerSize = isCompact ? "mb-4" : "mb-6";

  if (loading) {
    return (
      <div 
        className={`rounded-xl bg-white border border-slate-200/60 shadow-lg ${padding}`}
        style={{
          boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 8px 16px rgba(0,0,0,0.04)'
        }}
      >
        <h3 className={`font-semibold text-slate-900 ${headerSize} flex items-center gap-2`}>
          <Clock className="w-5 h-5 text-slate-600" />
          Actividad Reciente
        </h3>
        <ActivitySkeleton density={density} showTimeline={!useGrid} count={isCompact ? 8 : 6} />
      </div>
    );
  }

  if (activities.length === 0) {
    const emptyPadding = isCompact ? "py-8" : "py-12";
    const iconSize = isCompact ? "w-12 h-12" : "w-16 h-16";
    const iconContainer = isCompact ? "w-12 h-12" : "w-16 h-16";
    
    return (
      <div 
        className={`rounded-xl bg-white border border-slate-200/60 shadow-lg ${padding}`}
        style={{
          boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 8px 16px rgba(0,0,0,0.04)'
        }}
      >
        <h3 className={`font-semibold text-slate-900 ${headerSize} flex items-center gap-2`}>
          <Clock className="w-5 h-5 text-slate-600" />
          Actividad Reciente
        </h3>
        <div className={`text-center ${emptyPadding}`}>
          <div className={`${iconContainer} mx-auto mb-3 rounded-full bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100/60 flex items-center justify-center`}>
            <BookOpen className={`${iconSize} text-brand-blue-pastel`} />
          </div>
          <h4 className={`font-semibold text-slate-900 mb-2 ${isCompact ? 'text-sm' : ''}`}>
            ¡Comienza tu primera actividad!
          </h4>
          {!isCompact && (
            <p className="text-sm text-slate-600 mb-4 max-w-xs mx-auto">
              Completa lecciones, gana badges y mantén tu racha de aprendizaje.
            </p>
          )}
          <button className={`inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-700 rounded-lg font-medium hover:bg-blue-100 transition-colors focus:ring-2 focus:ring-blue-500/60 focus:ring-offset-2 ${isCompact ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'}`}>
            <Play className="w-4 h-4" />
            {isCompact ? 'Empezar' : 'Comenzar una lección'}
          </button>
        </div>
      </div>
    );
  }

  const displayActivities = activities.slice(0, maxItems);
  const groupedActivities = groupActivitiesByDate(displayActivities);

  if (useGrid) {
    // Desktop single column + tablet/mobile grid layout
    return (
      <div 
        className={`rounded-xl bg-white border border-slate-200/60 shadow-lg ${padding}`}
        style={{
          boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 8px 16px rgba(0,0,0,0.04)'
        }}
      >
        <h3 className={`font-semibold text-slate-900 ${headerSize} flex items-center gap-2`}>
          <Clock className="w-5 h-5 text-slate-600" />
          Actividad Reciente
        </h3>
        
        {/* Desktop: centered single column wrapper */}
        <div className="hidden lg:block">
          <div className="max-w-[880px] mx-auto w-full min-w-0">
            <div className="space-y-1.5">
              {displayActivities.map((activity) => (
                <TimelineItem 
                  key={activity.id} 
                  activity={activity} 
                  density={density}
                  showTimeline={false}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Tablet/mobile: grid layout */}
        <div 
          className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 lg:hidden" 
          style={{
            gridAutoRows: 'minmax(72px, auto)'
          }}
        >
          {displayActivities.map((activity) => (
            <TimelineItem 
              key={activity.id} 
              activity={activity} 
              density={density}
              showTimeline={false}
            />
          ))}
        </div>
        
        {activities.length > maxItems && (
          <div className="mt-6 pt-4 border-t border-slate-200/40">
            <button className="w-full text-sm text-blue-600 hover:text-blue-700 font-medium py-2 rounded-lg hover:bg-blue-50 transition-colors focus:ring-2 focus:ring-blue-500/60 focus:ring-offset-2">
              Ver todas las actividades ({activities.length})
            </button>
          </div>
        )}
      </div>
    );
  }

  // Timeline layout with date grouping
  return (
    <div 
      className={`rounded-xl bg-white border border-slate-200/60 shadow-lg ${padding}`}
      style={{
        boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 8px 16px rgba(0,0,0,0.04)'
      }}
    >
      <h3 className={`font-semibold text-slate-900 ${headerSize} flex items-center gap-2`}>
        <Clock className="w-5 h-5 text-slate-600" />
        Actividad Reciente
      </h3>
      
      {/* Desktop: centered single column with date groups */}
      <div className="hidden lg:block">
        <div className="max-w-[880px] mx-auto w-full min-w-0">
          <div className="space-y-4">
            {Object.entries(groupedActivities).map(([groupLabel, groupActivities]) => {
              if (groupActivities.length === 0) return null;
              
              return (
                <ActivityDateGroup 
                  key={groupLabel} 
                  label={groupLabel} 
                  activities={groupActivities}
                >
                  {groupActivities.map((activity) => (
                    <TimelineItem 
                      key={activity.id} 
                      activity={activity} 
                      density={density}
                      showTimeline={false}
                    />
                  ))}
                </ActivityDateGroup>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile/tablet: traditional timeline layout */}
      <div className="lg:hidden space-y-3">
        {Object.entries(groupedActivities).map(([groupLabel, groupActivities]) => {
          if (groupActivities.length === 0) return null;
          
          return (
            <ActivityDateGroup 
              key={groupLabel} 
              label={groupLabel} 
              activities={groupActivities}
            >
              {groupActivities.map((activity, index) => (
                <TimelineItem 
                  key={activity.id} 
                  activity={activity} 
                  density={density}
                  isLast={index === groupActivities.length - 1}
                  showTimeline={true}
                />
              ))}
            </ActivityDateGroup>
          );
        })}
      </div>
      
      {activities.length > maxItems && (
        <div className="mt-4 pt-4 border-t border-slate-200/40">
          <button className="w-full text-sm text-blue-600 hover:text-blue-700 font-medium py-2 rounded-lg hover:bg-blue-50 transition-colors focus:ring-2 focus:ring-blue-500/60 focus:ring-offset-2">
            Ver todas las actividades ({activities.length})
          </button>
        </div>
      )}
    </div>
  );
}
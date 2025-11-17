interface ActivitySkeletonProps {
  density?: "compact" | "comfortable";
  showTimeline?: boolean;
  count?: number;
}

export function ActivitySkeleton({ 
  density = "compact", 
  showTimeline = true, 
  count = 6 
}: ActivitySkeletonProps) {
  const isCompact = density === "compact";
  const containerSize = isCompact ? "w-7 h-7" : "w-8 h-8";
  const padding = isCompact ? "px-3 py-2" : "px-4 py-3";
  const gapSize = isCompact ? "gap-3" : "gap-4";
  const spacing = isCompact ? "space-y-1.5" : "space-y-4";

  if (!showTimeline) {
    // Grid skeleton for multi-column layout
    return (
      <div 
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-4" 
        style={{
          gridAutoRows: 'minmax(72px, auto)'
        }}
        aria-busy="true" 
        aria-label="Cargando actividad reciente"
      >
        {Array.from({ length: count }).map((_, index) => (
          <div 
            key={index} 
            className={`bg-white border border-slate-200/60 rounded-lg md:min-h-[72px] xl:min-h-[84px] ${isCompact ? padding : 'p-3 md:p-4'}`}
            style={{
              boxShadow: '0 1px 2px rgba(0,0,0,0.04)'
            }}
          >
            {/* Mobile skeleton */}
            <div className="flex items-start gap-3 md:hidden">
              <div className={`${containerSize} rounded-full bg-slate-100 animate-pulse flex-shrink-0`} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <div className="h-4 bg-slate-100 rounded animate-pulse flex-1" />
                  <div className="h-4 w-12 bg-slate-100 rounded-full animate-pulse" />
                </div>
                <div className="flex items-center justify-between">
                  <div className="h-3 bg-slate-100 rounded animate-pulse w-16" />
                  <div className="h-3 w-8 bg-slate-100 rounded animate-pulse" />
                </div>
              </div>
            </div>

            {/* Desktop skeleton with internal grid */}
            <div className="hidden md:grid grid-cols-[48px_1fr_auto] gap-3 items-center min-h-[48px]">
              {/* Icon area */}
              <div className="flex items-center justify-center">
                <div className="w-8 h-8 xl:w-10 xl:h-10 rounded-full bg-slate-100 animate-pulse" />
              </div>
              
              {/* Content area */}
              <div className="min-w-0 py-2">
                <div className="flex items-center gap-2 mb-1">
                  <div className="h-4 bg-slate-100 rounded animate-pulse flex-1" />
                  <div className="hidden lg:block h-4 w-12 bg-slate-100 rounded-full animate-pulse" />
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 bg-slate-100 rounded animate-pulse w-16" />
                  <div className="lg:hidden h-3 w-8 bg-slate-100 rounded animate-pulse" />
                </div>
              </div>
              
              {/* Metadata area */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <div className="hidden xl:block h-4 w-12 bg-slate-100 rounded-full animate-pulse" />
                <div className="h-3 w-8 bg-slate-100 rounded animate-pulse" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={spacing} aria-busy="true" aria-label="Cargando actividad reciente">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className={`relative flex items-start ${gapSize}`}>
          {/* Timeline line */}
          {index < count - 1 && showTimeline && (
            <div className={`absolute ${isCompact ? 'left-3.5 top-8' : 'left-4 top-9'} w-px h-full bg-slate-200/40`} />
          )}
          
          {/* Timeline node */}
          {showTimeline && (
            <div className={`absolute ${isCompact ? 'left-2.5 top-7' : 'left-3 top-8'} w-2 h-2 rounded-full bg-slate-200 z-20 animate-pulse`} />
          )}
          
          {/* Icon circle skeleton */}
          <div className={`relative z-10 ${containerSize} rounded-full bg-slate-100 animate-pulse flex-shrink-0`} />
          
          {/* Content card skeleton */}
          <div 
            className={`flex-1 min-w-0 bg-white border border-slate-200/60 rounded-lg ${padding}`}
            style={{
              boxShadow: '0 1px 2px rgba(0,0,0,0.04)'
            }}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <div className="h-4 bg-slate-100 rounded animate-pulse flex-1" />
                <div className="h-4 w-12 bg-slate-100 rounded-full animate-pulse" />
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-16 bg-slate-100 rounded animate-pulse" />
                <div className="h-3 w-8 bg-slate-100 rounded animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
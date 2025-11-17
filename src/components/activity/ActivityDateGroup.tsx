import type { ActivityEvent } from "@/domain/types";

interface ActivityDateGroupProps {
  label: string;
  activities: ActivityEvent[];
  children: React.ReactNode;
}

export function ActivityDateGroup({ label, children }: ActivityDateGroupProps) {
  return (
    <div className="space-y-3">
      {/* Section header - desktop centered with lines */}
      <div className="flex items-center gap-3 py-2 lg:justify-center">
        <div className="hidden lg:block flex-1 h-px bg-slate-200/60 max-w-12" />
        <span className="text-xs font-semibold text-slate-600 bg-slate-50 border border-slate-200/60 px-3 py-1.5 rounded-full">
          {label}
        </span>
        <div className="w-6 h-px bg-slate-200/60 lg:flex-1 lg:max-w-12" />
      </div>
      
      {/* Activities for this date group */}
      <div className="space-y-1.5">
        {children}
      </div>
    </div>
  );
}
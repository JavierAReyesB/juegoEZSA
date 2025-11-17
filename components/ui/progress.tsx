import * as React from "react";

export interface ProgressProps {
  value?: number;
  className?: string;
}

export function Progress({ value = 0, className }: ProgressProps) {
  return (
    <div 
      className={`relative h-3 w-full overflow-hidden rounded-full bg-gradient-to-r from-slate-100 to-slate-200 shadow-inner ${className ?? ""}`}
    >
      <div 
        className="h-full w-full flex-1 bg-gradient-to-r from-brand-dark via-brand-turquoise to-brand-green transition-all duration-500 ease-out shadow-sm"
        style={{ 
          transform: `translateX(-${100 - (value || 0)}%)`,
          background: `linear-gradient(90deg, #002147 0%, #00AEEF 50%, #5BB143 100%)`
        }} 
      />
      <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-full" />
    </div>
  );
}
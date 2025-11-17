import React from "react";

interface SectionTitleProps {
  icon: React.ComponentType<any>;
  title: string;
  subtitle?: string;
}

export function SectionTitle({ icon: Icon, title, subtitle }: SectionTitleProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="p-2 rounded-xl bg-brand-blue-light/60 backdrop-blur border border-brand-blue-pastel-dark/30 shadow-sm">
        <Icon className="w-5 h-5 text-brand-text-dark" />
      </div>
      <div>
        <div className="text-lg font-semibold bg-brand-gradient-blue-green bg-clip-text text-transparent">
          {title}
        </div>
        {subtitle && <div className="text-sm text-brand-text-medium">{subtitle}</div>}
      </div>
    </div>
  );
}
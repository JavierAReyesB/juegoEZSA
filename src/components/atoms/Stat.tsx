interface StatProps {
  label: string;
  value: string | number;
}

export function Stat({ label, value }: StatProps) {
  return (
    <div 
      className="p-3 sm:p-4 rounded-xl bg-white border border-slate-200/60 shadow-lg hover:shadow-xl transition-all duration-200"
      style={{
        boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 8px 16px rgba(0,0,0,0.04)'
      }}
    >
      <div className="text-xs uppercase tracking-wide text-slate-600 font-medium">{label}</div>
      <div className="text-xl sm:text-2xl font-bold text-slate-900">
        {value}
      </div>
    </div>
  );
}
import * as React from "react"

const cn = (...classes: (string | undefined)[]) => {
  return classes.filter(Boolean).join(' ');
};

type BadgeVariant = "lesson" | "streak" | "badge" | "outline";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: BadgeVariant;
}

function Badge({ className, variant = "lesson", ...props }: BadgeProps) {
  const baseClasses = "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-brand-blue focus:ring-offset-2";
  
  const variantClasses = {
    lesson: "border-transparent bg-brand-blue text-white hover:bg-brand-blue/90",
    streak: "border-brand-turquoise bg-brand-turquoise/10 text-brand-turquoise hover:bg-brand-turquoise/20",
    badge: "border-brand-green text-brand-green hover:bg-brand-green/10",
    outline: "text-slate-900 border-slate-300 hover:bg-slate-50",
  };

  return (
    <div 
      className={cn(
        baseClasses,
        variantClasses[variant],
        className
      )} 
      {...props} 
    />
  )
}

export { Badge }
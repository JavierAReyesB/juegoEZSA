import * as React from "react";

export function Card(props: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div 
      {...props} 
      className={`rounded-2xl border border-slate-200 bg-white/80 backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-300 p-6 ${props.className ?? ""}`} 
    />
  );
}

export function CardContent(props: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div 
      {...props} 
      className={`space-y-4 ${props.className ?? ""}`} 
    />
  );
}

export function CardHeader(props: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div 
      {...props} 
      className={`flex flex-col space-y-2 pb-4 ${props.className ?? ""}`} 
    />
  );
}

export function CardTitle(props: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3 
      {...props} 
      className={`text-2xl font-bold tracking-tight bg-gradient-to-r from-brand-dark to-brand-turquoise bg-clip-text text-transparent ${props.className ?? ""}`} 
    />
  );
}
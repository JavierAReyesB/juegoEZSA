"use client";

import * as React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "destructive" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...rest }, ref) => {
    const variantClasses = {
      default: "bg-brand-gradient-blue-green hover:bg-brand-gradient-blue-green-hover text-brand-text-dark border border-brand-blue-pastel-dark/20 shadow-lg hover:shadow-xl",
      secondary: "bg-white text-brand-text-dark hover:bg-brand-blue-light/20 border border-brand-gray-neutral shadow-sm hover:shadow-md",
      destructive: "bg-brand-blue-pastel hover:bg-brand-blue-pastel-dark text-brand-text-dark border border-brand-blue-pastel-dark shadow-lg",
      outline: "border-2 border-brand-green-pastel bg-transparent text-brand-text-dark hover:bg-brand-green-pastel/20 shadow-sm hover:shadow-md",
      ghost: "bg-transparent hover:bg-accent hover:text-accent-foreground border-transparent"
    };

    const sizeClasses = {
      default: "px-6 py-3 text-sm",
      sm: "px-4 py-2 text-xs",
      lg: "px-8 py-4 text-base",
      icon: "h-10 w-10 p-0"
    };

    return (
      <button 
        ref={ref} 
        {...rest} 
        className={`inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none disabled:transform-none ${variantClasses[variant]} ${sizeClasses[size]} ${className ?? ""}`} 
      />
    );
  }
);

Button.displayName = "Button";
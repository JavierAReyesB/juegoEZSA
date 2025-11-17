"use client";

import * as React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "destructive" | "outline";
  size?: "default" | "sm" | "lg" | "icon";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...rest }, ref) => {
    const variantClasses = {
      default: "bg-gradient-to-r from-brand-dark via-brand-turquoise to-brand-green text-white hover:from-brand-darker hover:via-brand-turquoise hover:to-brand-green shadow-lg hover:shadow-xl",
      secondary: "bg-white text-brand-dark hover:bg-brand-turquoise/5 border border-brand-turquoise/30 shadow-sm hover:shadow-md",
      destructive: "bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 shadow-lg",
      outline: "border-2 border-brand-turquoise bg-transparent text-brand-dark hover:bg-brand-turquoise/10 shadow-sm hover:shadow-md"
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
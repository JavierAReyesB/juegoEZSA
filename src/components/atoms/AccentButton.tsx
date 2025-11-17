import React from "react";
import { Button } from "@/components/ui/button";

interface AccentButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export function AccentButton({ children, className = "", ...props }: AccentButtonProps) {
  return (
    <Button
      {...props}
      className={`bg-brand-gradient-blue-green hover:bg-brand-gradient-blue-green-hover text-brand-text-dark font-semibold shadow-md hover:shadow-lg transition-all duration-200 border border-brand-blue-pastel-dark/20 ${className}`}
    >
      {children}
    </Button>
  );
}
"use client";

import { Button } from "@/components/ui/button";
import { UserAvatar } from "@/components/UserAvatar";
import { BookOpen, Trophy, Map } from "lucide-react";
import { useEffect, useState } from "react";

interface HeaderProps {
  currentTab: "dashboard" | "learn" | "path" | "admin" | "playing";
  onTabChange: (tab: "dashboard" | "learn" | "path" | "admin" | "playing") => void;
  hasPendingDaily?: boolean;
  user?: {
    name: string;
    email?: string;
    image?: string | null;
    role?: "admin" | "user";
  };
}

export function Header({ currentTab, onTabChange, hasPendingDaily, user }: HeaderProps) {
  const [hasScrolled, setHasScrolled] = useState(false);

  // Default user data for demo
  const currentUser = user || {
    name: 'Demo User',
    email: 'demo@ezsa.com',
    role: 'admin' as const
  };

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`sticky top-0 z-50 w-full transition-all duration-200 bg-gradient-to-b from-green-50 to-transparent supports-[backdrop-filter]:backdrop-blur ${
        hasScrolled ? 'shadow-sm border-b border-border' : ''
      }`}
      data-scrolled={hasScrolled}
    >
      <div className="container mx-auto h-20 px-4">
        <div className="flex items-center justify-between h-full">
          {/* Logos a la izquierda */}
          <div className="hidden md:flex items-center gap-4 flex-shrink-0">
            <div className="flex items-center justify-center h-8 sm:h-10">
              <img
                src="/brand/ezsa.png"
                alt="EZSA"
                className="h-full w-auto object-contain"
              />
            </div>
            <div className="h-6 w-px bg-border"></div>
            <div className="flex items-center justify-center h-8 sm:h-9">
              <img
                src="/brand/sasti.png"
                alt="Grupo SASTI"
                className="h-full w-auto object-contain"
              />
            </div>
          </div>

          {/* Nav centrado + Título */}
          <div className="flex items-center gap-6 flex-1 justify-center min-w-0">
            {/* Nav */}
            <nav className="flex items-center gap-1 overflow-x-auto no-scrollbar whitespace-nowrap">
              
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onTabChange("dashboard")}
                className={`relative flex items-center gap-2 min-h-[44px] px-3 ${
                  currentTab === "dashboard" ? "bg-accent text-accent-foreground" : ""
                }`}
                aria-current={currentTab === "dashboard" ? "page" : undefined}
                aria-label={hasPendingDaily ? "Panel de logros - Lección diaria pendiente" : "Panel de logros"}
              >
                <Trophy className="w-4 h-4 flex-shrink-0" />
                <span className="hidden xs:inline">Logros</span>
                {hasPendingDaily && (
                  <span 
                    className="pointer-events-none absolute -top-0 -right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white shadow-sm animate-pulse z-10"
                    aria-label="Lección diaria pendiente"
                  />
                )}
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => onTabChange("learn")}
                className={`flex items-center gap-2 min-h-[44px] px-3 ${
                  currentTab === "learn" ? "bg-accent text-accent-foreground" : ""
                }`}
                aria-current={currentTab === "learn" ? "page" : undefined}
                aria-label="Lecciones de formación"
              >
                <BookOpen className="w-4 h-4 flex-shrink-0" />
                <span className="hidden xs:inline">Lecciones</span>
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => onTabChange("path")}
                className={`flex items-center gap-2 min-h-[44px] px-3 ${
                  currentTab === "path" ? "bg-accent text-accent-foreground" : ""
                }`}
                aria-current={currentTab === "path" ? "page" : undefined}
                aria-label="Camino de aprendizaje"
              >
                <Map className="w-4 h-4 flex-shrink-0" />
                <span className="hidden xs:inline">Camino</span>
              </Button>
            </nav>

            {/* Título */}
            {/* <h1 className="text-lg sm:text-xl font-bold text-foreground hidden sm:block">
              Formación Interactiva
            </h1> */}
          </div>

          {/* Acciones a la derecha */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <UserAvatar 
              user={currentUser} 
              size="lg" 
              onTabChange={onTabChange}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
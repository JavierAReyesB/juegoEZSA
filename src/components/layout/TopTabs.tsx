import { Trophy, Layers, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TopTabsProps {
  currentTab: "dashboard" | "learn" | "admin" | "playing";
  onTabChange: (tab: "dashboard" | "learn" | "admin" | "playing") => void;
}

export function TopTabs({ currentTab, onTabChange }: TopTabsProps) {
  const tabs = [
    {
      id: "dashboard" as const,
      label: "Panel", 
      shortLabel: "Panel",
      icon: Trophy,
      ariaLabel: "Panel de control"
    },
    {
      id: "learn" as const,
      label: "Lecciones",
      shortLabel: "Lecc.",
      icon: Layers,
      ariaLabel: "Lecciones de formación"
    },
    {
      id: "admin" as const,
      label: "Admin",
      shortLabel: "Admin", 
      icon: Settings,
      ariaLabel: "Administración"
    }
  ];

  return (
    <nav 
      className="flex justify-center items-center w-full overflow-x-auto no-scrollbar snap-x snap-mandatory"
      role="tablist"
      aria-label="Navegación principal"
    >
      <div className="flex items-center gap-1 bg-white/90 backdrop-blur border border-slate-200/60 rounded-xl px-3 py-1.5 shadow-sm min-w-fit">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;
          
          return (
            <Button
              key={tab.id}
              variant={isActive ? "default" : "secondary"}
              onClick={() => onTabChange(tab.id)}
              className="snap-start flex-none min-h-[44px] px-3 py-2 text-xs sm:text-sm rounded-lg transition-all duration-200 hover:shadow-sm focus:ring-2 focus:ring-blue-500/60 focus:ring-offset-2"
              aria-label={tab.ariaLabel}
              aria-current={isActive ? "page" : undefined}
              role="tab"
              title={tab.ariaLabel}
            >
              <Icon className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 flex-shrink-0" />
              {/* XS: mostrar solo icono en pantallas muy pequeñas */}
              <span className="hidden xs:inline sm:hidden">
                {tab.shortLabel}
              </span>
              {/* SM+: mostrar label completo */}
              <span className="hidden sm:inline">
                {tab.label}
              </span>
            </Button>
          );
        })}
      </div>
    </nav>
  );
}
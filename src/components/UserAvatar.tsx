"use client";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { User, Settings, Shield, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

export interface UserAvatarProps {
  user: {
    name: string;
    email?: string;
    image?: string | null;
    role?: "admin" | "user";
  };
  size?: "sm" | "md" | "lg";
  onTabChange?: (tab: "dashboard" | "learn" | "admin" | "playing") => void;
}

const sizeVariants = {
  sm: {
    container: "h-8 w-8",
    text: "text-xs"
  },
  md: {
    container: "h-9 w-9", 
    text: "text-sm"
  },
  lg: {
    container: "h-10 w-10",
    text: "text-base"
  }
} as const;

function getInitials(name: string): string {
  if (!name || name.trim().length === 0) return "?";
  
  const words = name.trim().split(/\s+/);
  if (words.length === 1) {
    return words[0].charAt(0).toUpperCase();
  }
  
  return words
    .slice(0, 2)
    .map(word => word.charAt(0))
    .join('')
    .toUpperCase();
}

export function UserAvatar({ user, size = "md", onTabChange }: UserAvatarProps) {
  const sizeClasses = sizeVariants[size];
  
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          className={cn("relative rounded-full p-0", sizeClasses.container)}
          aria-label="Menú de usuario"
        >
          <Avatar className={sizeClasses.container}>
            {user.image ? (
              <AvatarImage 
                src={user.image} 
                alt={user.name}
                className="rounded-full object-cover"
              />
            ) : null}
            <AvatarFallback 
              className={cn(
                "rounded-full grid place-content-center bg-primary/10 text-primary font-semibold ring-1 ring-primary/15",
                sizeClasses.text
              )}
            >
              {getInitials(user.name)}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 bg-white dark:bg-slate-900 border border-border shadow-lg">
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">
              {user.name}
            </p>
            {user.email && (
              <p className="text-xs leading-none text-muted-foreground">
                {user.email}
              </p>
            )}
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <User className="mr-2 h-4 w-4" />
          <span>Perfil</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Settings className="mr-2 h-4 w-4" />
          <span>Configuración</span>
        </DropdownMenuItem>
        {user.role === "admin" && onTabChange && (
          <DropdownMenuItem onClick={() => onTabChange("admin")}>
            <Shield className="mr-2 h-4 w-4" />
            <span>Administración</span>
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Cerrar sesión</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
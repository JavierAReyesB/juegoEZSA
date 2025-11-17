import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { UserProgress, User as UserType } from "@/domain/types";
import { Building2, Calendar, Mail, MapPin } from "lucide-react";

interface ProfileCardProps {
  user: UserType;
  progress: UserProgress;
}

const formatLastActivity = (timestamp?: string): string => {
  if (!timestamp) return "Sin actividad";
  
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return "Hoy";
  if (diffDays === 1) return "Ayer";
  if (diffDays < 7) return `Hace ${diffDays} días`;
  
  return date.toLocaleDateString('es-ES');
};

const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map(word => word.charAt(0))
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

export function ProfileCard({ user, progress }: ProfileCardProps) {
  const lastActivity = formatLastActivity(progress.lastPlayedAt);
  const initials = getInitials(user.name);
  
  return (
    <Card className="p-6 border-border/50 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Avatar + Datos de usuario */}
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <div className="h-16 w-16 rounded-full overflow-hidden flex-shrink-0">
            {user.photoUrl ? (
              <img 
                src={user.photoUrl} 
                alt={user.name}
                className="h-full w-full object-cover rounded-full"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-brand-blue-pastel to-brand-green-pastel flex items-center justify-center text-white font-semibold text-lg">
                {initials}
              </div>
            )}
          </div>
          
          {/* Datos del usuario */}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-xl truncate mb-2">
              {user.name}
            </h3>
            
            {/* Badge de rol/departamento */}
            {(user.role || user.department) && (
              <Badge 
                variant="outline" 
                className="mb-3 bg-slate-50 text-slate-700 border-slate-200"
              >
                {user.role && user.department ? `${user.role} · ${user.department}` : user.role || user.department}
              </Badge>
            )}
            
            {/* Info del usuario */}
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span className="truncate">{user.email}</span>
              </div>
              
              {(user.role || user.department) && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Building2 className="h-4 w-4" />
                  <span className="truncate">
                    {user.role && user.department ? `${user.role}, ${user.department}` : user.role || user.department}
                  </span>
                </div>
              )}
              
              {user.location && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span className="truncate">{user.location}</span>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Última actividad */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground md:flex-col md:items-end md:text-right">
          <Calendar className="h-4 w-4 md:mb-1" />
          <span className="whitespace-nowrap">
            Última actividad: {lastActivity}
          </span>
        </div>
      </div>
    </Card>
  );
}
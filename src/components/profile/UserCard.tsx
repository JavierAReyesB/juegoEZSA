import { User, Mail, MapPin, Calendar } from "lucide-react";
import type { User as UserType, UserProgress } from "@/domain/types";

interface UserCardProps {
  user: UserType;
  progress: UserProgress;
}

export function UserCard({ user, progress }: UserCardProps) {
  const formatLastActivity = (timestamp?: string) => {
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

  return (
    <div 
      className="p-6 rounded-xl bg-white border border-slate-200/60 shadow-lg"
      style={{
        boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 8px 16px rgba(0,0,0,0.04)'
      }}
    >
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 rounded-full bg-brand-gradient-blue-green flex items-center justify-center text-white font-bold text-lg shadow-md">
          {user.photoUrl ? (
            <img 
              src={user.photoUrl} 
              alt={user.name}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            user.name.split(' ').map(n => n[0]).join('').toUpperCase()
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg text-brand-text-dark truncate">{user.name}</h3>
          
          <div className="space-y-1 mt-1">
            <div className="flex items-center gap-2 text-sm text-brand-text-medium">
              <Mail className="w-3 h-3" />
              <span className="truncate">{user.email}</span>
            </div>
            
            {user.role && (
              <div className="flex items-center gap-2 text-sm text-brand-text-medium">
                <User className="w-3 h-3" />
                <span>{user.role}</span>
                {user.department && <span className="text-brand-text-light">• {user.department}</span>}
              </div>
            )}
            
            {user.location && (
              <div className="flex items-center gap-2 text-sm text-brand-text-medium">
                <MapPin className="w-3 h-3" />
                <span>{user.location}</span>
              </div>
            )}
          </div>
          
          <div className="mt-3 pt-3 border-t border-brand-gray-neutral/50">
            <div className="flex items-center gap-2 text-xs text-brand-text-medium">
              <Calendar className="w-3 h-3" />
              <span>Última actividad: {formatLastActivity(progress.lastPlayedAt)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
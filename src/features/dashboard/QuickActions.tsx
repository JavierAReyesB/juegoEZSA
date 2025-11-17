import { ArrowRight, BookOpen, TrendingUp, Trophy } from "lucide-react"

const actions = [
  {
    title: "Próximas Lecciones",
    description: "Continúa tu formación con nuevos contenidos disponibles",
    icon: BookOpen,
    iconColor: "text-dark",
    iconBg: "bg-dark/10",
    action: "Ver lecciones",
  },
  {
    title: "Logros",
    description: "Desbloquea badges completando objetivos de aprendizaje",
    icon: Trophy,
    iconColor: "text-brand",
    iconBg: "bg-brand/10",
    action: "Ver logros",
  },
  {
    title: "Actividad",
    description: "Mantén tu racha diaria para maximizar tu aprendizaje",
    icon: TrendingUp,
    iconColor: "text-teal",
    iconBg: "bg-teal/10",
    action: "Ver actividad",
  },
]

export function QuickActions() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Acciones Rápidas</h2>
      {actions.map((action) => {
        const Icon = action.icon
        return (
          <div
            key={action.title}
            className="p-4 rounded-xl shadow-sm border border-border/50 bg-white hover:border-border/70 hover:shadow-md transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <div className={`size-9 rounded-full grid place-content-center ${action.iconBg} ${action.iconColor}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 space-y-1">
                  <h3 className="text-sm font-semibold text-foreground">{action.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{action.description}</p>
                </div>
              </div>
              <button className="w-full gap-2 group bg-transparent border border-border/50 text-foreground hover:border-border/70 focus-visible:ring-2 focus-visible:ring-brand/40 px-3 py-1 rounded-md text-sm font-medium transition-all flex items-center justify-center">
                {action.action}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}

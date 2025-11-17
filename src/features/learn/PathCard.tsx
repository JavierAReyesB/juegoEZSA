import { motion } from "framer-motion";
import { Map, ArrowRight, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";

interface PathCardProps {
  onNavigate: () => void;
}

export function PathCard({ onNavigate }: PathCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      className="h-full"
    >
      <Card className="relative p-6 h-full min-h-[280px] flex flex-col justify-between overflow-hidden bg-gradient-to-br from-purple-500 via-blue-500 to-green-500 border-0 shadow-2xl">
        {/* Efectos de fondo */}
        <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10"></div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-yellow-300/20 rounded-full blur-3xl"></div>

        <div className="relative z-10 flex-1 flex flex-col">
          {/* Badge "Nuevo" */}
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-400 text-yellow-900 text-xs font-bold rounded-full shadow-lg animate-pulse">
              <Sparkles className="w-3 h-3" />
              NUEVO
            </span>
          </div>

          {/* Icono grande */}
          <div className="mb-4 flex items-center justify-center">
            <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
              <Map className="w-10 h-10 text-white" />
            </div>
          </div>

          {/* Contenido */}
          <div className="text-center text-white flex-1 flex flex-col justify-center">
            <h3 className="text-2xl font-bold mb-2 drop-shadow-lg">
              Camino de Aprendizaje
            </h3>
            <p className="text-sm text-white/90 mb-3 drop-shadow">
              Avanza paso a paso por etapas estructuradas, como en Duolingo.
              Desbloquea nuevos desafíos a medida que progresas.
            </p>
          </div>
        </div>

        {/* Botón de acción */}
        <div className="relative z-10 mt-4 pt-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNavigate}
            className="w-full flex items-center justify-center gap-2 bg-white text-purple-600 font-bold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            Comenzar camino
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>
      </Card>
    </motion.div>
  );
}

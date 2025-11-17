import { useEffect } from "react";
import { motion } from "framer-motion";

interface CelebrateOverlayProps {
  show: boolean;
  onDone: () => void;
}

export function CelebrateOverlay({ show, onDone }: CelebrateOverlayProps) {
  useEffect(() => {
    if (!show) return;
    const t = setTimeout(onDone, 1200);
    return () => clearTimeout(t);
  }, [show, onDone]);

  if (!show) return null;
  
  const bits = Array.from({ length: 18 }, (_, i) => i);
  
  return (
    <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center">
      <div className="absolute inset-0 backdrop-blur-sm bg-black/10" />
      {bits.map((i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-gradient-to-br from-brand-blue-pastel via-brand-green-pastel to-brand-green-mint"
          initial={{ opacity: 0, x: 0, y: 0 }}
          animate={{ 
            opacity: [0, 1, 0], 
            x: (Math.random() - 0.5) * 400, 
            y: (Math.random() - 0.5) * 300, 
            scale: [1, 1.8, 1] 
          }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      ))}
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }} 
        animate={{ scale: 1, opacity: 1 }} 
        className="px-6 py-4 rounded-2xl bg-white/95 backdrop-blur shadow-xl border border-brand-blue-pastel/30 text-xl font-bold text-brand-text-dark"
      >
        ¡Lección completada! 🎉
      </motion.div>
    </div>
  );
}
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Trophy, Gift, X } from "lucide-react";
import type { Lesson } from "@/domain/types";

// Tipos internos
type NodeState = "locked" | "unlocked" | "current" | "completed" | "review";
type NodeKind = "lesson" | "checkpoint" | "trophy";

interface PathNode {
  id: string;
  state: NodeState;
  kind: NodeKind;
  title: string;
  xpReward: number;
  progress: number; // 0-100
  tags?: string[];
}

interface UserStats {
  streak: number;
  xp: number;
  hearts: number;
  crowns: number;
}

interface Confetti {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  rotation: number;
  velocity: { x: number; y: number };
}

interface LearningPathProps {
  userId: string;
  onLessonStart: (lesson: Lesson) => void;
}

// Pool de juegos disponibles
type GameRef = { id: string; title: string; url: string; tags?: string[] };

const AVAILABLE_GAMES: GameRef[] = [
  { id: "quiz", title: "Quiz Rápido", url: "/?embed=true", tags: ["general"] },
  { id: "memory", title: "Memory Cards", url: "/?embed=true", tags: ["general"] },
  { id: "match", title: "Emparejar", url: "/?embed=true", tags: ["general"] },
  { id: "fill", title: "Completar", url: "/?embed=true", tags: ["general"] },
];

// Función para generar lecciones mock según el tipo de juego
const generateMockLesson = (gameId: string, nodeTitle: string): Lesson => {
  const lessonId = `path-${gameId}-${Date.now()}`;

  switch (gameId) {
    case "quiz":
      return {
        id: lessonId,
        title: nodeTitle,
        description: "Responde correctamente a las preguntas",
        questions: [
          {
            id: `${lessonId}-q1`,
            type: "mcq",
            prompt: "¿Cuál es el protocolo principal para sitios web seguros?",
            options: ["HTTP", "HTTPS", "FTP", "SSH"],
            answer: "HTTPS",
            explanation: "HTTPS cifra la comunicación entre el navegador y el servidor.",
            tags: ["general"],
            difficulty: 2,
          },
          {
            id: `${lessonId}-q2`,
            type: "truefalse",
            prompt: "Los datos personales deben protegerse según la RGPD.",
            answer: "true",
            explanation: "El RGPD (Reglamento General de Protección de Datos) exige la protección de datos personales.",
            tags: ["general"],
            difficulty: 1,
          },
          {
            id: `${lessonId}-q3`,
            type: "mcq",
            prompt: "¿Qué significa 'phishing'?",
            options: ["Un tipo de pez", "Ataque de ingeniería social", "Protocolo de red", "Sistema operativo"],
            answer: "Ataque de ingeniería social",
            explanation: "El phishing es un ataque donde se intenta engañar a usuarios para obtener información confidencial.",
            tags: ["general"],
            difficulty: 2,
          },
        ],
        tags: ["general"],
        estMinutes: 5,
      };

    case "memory":
      return {
        id: lessonId,
        title: nodeTitle,
        description: "Encuentra las parejas correctas",
        questions: [
          {
            id: `${lessonId}-q1`,
            type: "cards",
            prompt: "Empareja los conceptos de seguridad con sus definiciones",
            pairs: [
              { a: "Firewall", b: "Protege la red de accesos no autorizados" },
              { a: "Antivirus", b: "Detecta y elimina malware" },
              { a: "VPN", b: "Crea una conexión segura y cifrada" },
              { a: "2FA", b: "Autenticación de dos factores" },
            ],
            explanation: "Estos son conceptos fundamentales de seguridad informática.",
            tags: ["general"],
            difficulty: 2,
          },
        ],
        tags: ["general"],
        estMinutes: 3,
      };

    case "match":
      return {
        id: lessonId,
        title: nodeTitle,
        description: "Ordena los elementos correctamente",
        questions: [
          {
            id: `${lessonId}-q1`,
            type: "match",
            prompt: "Relaciona cada término con su descripción correcta",
            options: ["Firewall", "Antivirus", "VPN", "2FA"],
            answer: ["Firewall", "Antivirus", "VPN", "2FA"],
            explanation: "Conceptos clave de seguridad informática.",
            tags: ["general"],
            difficulty: 2,
          },
        ],
        tags: ["general"],
        estMinutes: 4,
      };

    case "fill":
      return {
        id: lessonId,
        title: nodeTitle,
        description: "Completa las frases correctamente",
        questions: [
          {
            id: `${lessonId}-q1`,
            type: "fill",
            prompt: "El ____ es un protocolo que cifra la comunicación web, mientras que el ____ protege contra software malicioso.",
            slots: 2,
            options: ["HTTPS", "HTTP", "Antivirus", "Firewall", "VPN"],
            answer: ["HTTPS", "Antivirus"],
            difficultyStars: 3,
            explanation: "HTTPS cifra la comunicación y el antivirus protege contra malware.",
            tags: ["general"],
            difficulty: 3,
          },
        ],
        tags: ["general"],
        estMinutes: 4,
      };

    default:
      // Fallback genérico
      return {
        id: lessonId,
        title: nodeTitle,
        description: "Lección de práctica",
        questions: [
          {
            id: `${lessonId}-q1`,
            type: "mcq",
            prompt: "¿Cuál es la mejor práctica de seguridad?",
            options: ["Usar contraseñas simples", "Compartir credenciales", "Usar autenticación de dos factores", "Desactivar firewall"],
            answer: "Usar autenticación de dos factores",
            explanation: "La autenticación de dos factores añade una capa extra de seguridad.",
            tags: ["general"],
            difficulty: 1,
          },
        ],
        tags: ["general"],
        estMinutes: 3,
      };
  }
};

// Datos mock por defecto
const defaultNodes: PathNode[] = [
  { id: "n1", state: "completed", kind: "lesson", title: "Introducción", xpReward: 10, progress: 100, tags: ["general"] },
  { id: "n2", state: "completed", kind: "lesson", title: "Conceptos Básicos", xpReward: 15, progress: 100, tags: ["general"] },
  { id: "n3", state: "current", kind: "lesson", title: "Práctica Guiada", xpReward: 20, progress: 0, tags: ["general"] },
  { id: "n4", state: "locked", kind: "checkpoint", title: "Checkpoint 1", xpReward: 30, progress: 0, tags: ["general"] },
  { id: "n5", state: "locked", kind: "lesson", title: "Nivel Intermedio", xpReward: 25, progress: 0, tags: ["general"] },
  { id: "n6", state: "locked", kind: "lesson", title: "Casos Prácticos", xpReward: 25, progress: 0, tags: ["general"] },
  { id: "n7", state: "locked", kind: "trophy", title: "Examen Final", xpReward: 50, progress: 0, tags: ["general"] },
];

const defaultUserStats: UserStats = {
  streak: 5,
  xp: 1240,
  hearts: 5,
  crowns: 1,
};

export function LearningPath({ userId, onLessonStart }: LearningPathProps) {
  const [nodes, setNodes] = useState<PathNode[]>(defaultNodes);
  const [userStats, setUserStats] = useState<UserStats>(defaultUserStats);
  const [showToast, setShowToast] = useState<string | null>(null);
  const [confettiList, setConfettiList] = useState<Confetti[]>([]);
  const [shockwave, setShockwave] = useState<{ x: number; y: number } | null>(null);
  const [scrollRatio, setScrollRatio] = useState(0);
  const [activeGame, setActiveGame] = useState<{ levelId: string; game: GameRef; lesson: Lesson } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Parallax en scroll
  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, -rect.top / rect.height));
        setScrollRatio(ratio);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Completar nivel
  const completeLevel = (levelId: string) => {
    console.log("[LearningPath] Completing level:", levelId);
    const index = nodes.findIndex((n) => n.id === levelId);
    if (index === -1) {
      console.warn("[LearningPath] Level not found:", levelId);
      return;
    }

    const node = nodes[index];
    const updatedNodes = [...nodes];

    // Marcar como completado con animación
    updatedNodes[index] = { ...node, state: "completed", progress: 100 };

    // Desbloquear siguiente nodo
    if (index + 1 < updatedNodes.length) {
      const nextNode = updatedNodes[index + 1];
      if (nextNode.state === "locked") {
        updatedNodes[index + 1] = {
          ...nextNode,
          state: "current",
        };

        // Scroll al siguiente nodo después de un momento
        setTimeout(() => {
          const nextElement = nodeRefs.current.get(nextNode.id);
          if (nextElement) {
            nextElement.scrollIntoView({ behavior: "smooth", block: "center" });
            // Añadir animación de glow/pulse
            nextElement.classList.add("animate-pulse-glow");
            setTimeout(() => {
              nextElement.classList.remove("animate-pulse-glow");
            }, 600);
          }
        }, 500);
      }
    }

    // Actualizar XP y crowns
    const newStats = {
      ...userStats,
      xp: userStats.xp + node.xpReward,
      crowns: node.kind === "trophy" ? userStats.crowns + 1 : userStats.crowns,
    };

    // Guardar progreso y stats
    saveProgress(updatedNodes, newStats);

    // Mostrar toast
    setShowToast(`+${node.xpReward} XP`);
    setTimeout(() => setShowToast(null), 2000);

    // Efectos visuales: confeti y shockwave
    const nodeElement = nodeRefs.current.get(levelId);
    if (nodeElement) {
      const rect = nodeElement.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      spawnConfetti(x, y);
      setShockwave({ x, y });
      setTimeout(() => setShockwave(null), 800);
    }
  };

  // Listener para postMessage (comunicación con juegos)
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      console.log("[LearningPath] Received message:", event.data);
      // TODO: En producción, validar event.origin por seguridad
      if (event.data?.type === "GAME_COMPLETED") {
        console.log("[LearningPath] Game completed, activeGame:", activeGame);
        if (activeGame) {
          completeLevel(activeGame.levelId);
          setActiveGame(null);
        }
      } else if (event.data?.type === "GAME_FAILED") {
        console.log("[LearningPath] Game failed");
        // Restar vida si falla
        setUserStats((prev) => ({
          ...prev,
          hearts: Math.max(0, prev.hearts - 1),
        }));
      } else if (event.data?.type === "EMBED_READY") {
        console.log("[LearningPath] Embed ready, sending lesson data");
        // El iframe está listo, enviar datos de la lección
        if (activeGame && iframeRef.current?.contentWindow) {
          console.log("[LearningPath] Sending LOAD_LESSON with:", activeGame.lesson);
          iframeRef.current.contentWindow.postMessage(
            {
              type: "LOAD_LESSON",
              lesson: activeGame.lesson,
            },
            "*"
          );
        } else {
          console.warn("[LearningPath] No activeGame or iframe contentWindow");
        }
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [activeGame, nodes, userStats]);

  // Cargar progreso desde localStorage
  useEffect(() => {
    const savedNodes = localStorage.getItem(`path-nodes-${userId}`);
    const savedStats = localStorage.getItem(`path-stats-${userId}`);

    if (savedNodes) {
      try {
        setNodes(JSON.parse(savedNodes));
      } catch (e) {
        console.error("Error loading nodes:", e);
      }
    }

    if (savedStats) {
      try {
        setUserStats(JSON.parse(savedStats));
      } catch (e) {
        console.error("Error loading stats:", e);
      }
    }
  }, [userId]);

  // Guardar progreso
  const saveProgress = (newNodes: PathNode[], newStats?: UserStats) => {
    setNodes(newNodes);
    localStorage.setItem(`path-nodes-${userId}`, JSON.stringify(newNodes));

    if (newStats) {
      setUserStats(newStats);
      localStorage.setItem(`path-stats-${userId}`, JSON.stringify(newStats));
    }
  };

  // Generar confeti
  const spawnConfetti = (x: number, y: number) => {
    const colors = ["#10B981", "#3B82F6", "#F59E0B", "#EF4444", "#8B5CF6"];
    const newConfetti: Confetti[] = Array.from({ length: 20 }, (_, i) => ({
      id: Date.now() + i,
      x,
      y,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 8 + 4,
      rotation: Math.random() * 360,
      velocity: {
        x: (Math.random() - 0.5) * 8,
        y: (Math.random() - 0.5) * 8 - 4,
      },
    }));

    setConfettiList((prev) => [...prev, ...newConfetti]);
    setTimeout(() => {
      setConfettiList((prev) => prev.filter((c) => !newConfetti.includes(c)));
    }, 2000);
  };

  // Seleccionar juego al azar (reproducible con seed basado en levelId)
  const pickRandomGame = (levelId: string, tags?: string[]): GameRef => {
    // Filtrar por tags si existen
    let availableGames = AVAILABLE_GAMES;
    if (tags && tags.length > 0) {
      const filtered = AVAILABLE_GAMES.filter((g) =>
        g.tags?.some((t) => tags.includes(t))
      );
      if (filtered.length > 0) {
        availableGames = filtered;
      }
    }

    // Seed simple basado en levelId para reproducibilidad
    const seed = levelId.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const index = seed % availableGames.length;
    return availableGames[index];
  };

  // Abrir juego para un nivel
  const enterLevel = (node: PathNode, index: number) => {
    if (node.state === "locked") {
      return;
    }

    // Elegir juego al azar
    const game = pickRandomGame(node.id, node.tags);

    // Generar lección mock para este juego
    const lesson = generateMockLesson(game.id, node.title);

    // Abrir overlay con el juego
    console.log("[LearningPath] Opening game:", game, "for level:", node.id);
    setActiveGame({ levelId: node.id, game, lesson });
  };

  // Cerrar overlay con Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && activeGame) {
        setActiveGame(null);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [activeGame]);

  return (
    <>
      <style>{`
        @keyframes bob {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        @keyframes startPulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.05); opacity: 0.9; }
        }

        @keyframes dashFlow {
          to { stroke-dashoffset: -20; }
        }

        @keyframes reviewBreath {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.1); opacity: 0.8; }
        }

        @keyframes toastRise {
          0% { transform: translate(-50%, 0) scale(0.8); opacity: 0; }
          20% { transform: translate(-50%, -10px) scale(1); opacity: 1; }
          80% { transform: translate(-50%, -30px) scale(1); opacity: 1; }
          100% { transform: translate(-50%, -50px) scale(0.9); opacity: 0; }
        }

        @keyframes confettiFall {
          0% { transform: translate(0, 0) rotate(0deg); opacity: 1; }
          100% { transform: translate(var(--tx), 300px) rotate(720deg); opacity: 0; }
        }

        @keyframes shockwave {
          0% { transform: translate(-50%, -50%) scale(0); opacity: 0.6; }
          100% { transform: translate(-50%, -50%) scale(3); opacity: 0; }
        }

        @keyframes floatY {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
          50% { box-shadow: 0 0 20px 10px rgba(16, 185, 129, 0.4); }
        }

        .animate-bob {
          animation: bob 2s ease-in-out infinite;
        }

        .animate-start-pulse {
          animation: startPulse 1.5s ease-in-out infinite;
        }

        .animate-toast {
          animation: toastRise 2s ease-out forwards;
        }

        .animate-confetti {
          animation: confettiFall 2s ease-out forwards;
        }

        .animate-shockwave {
          animation: shockwave 0.6s ease-out forwards;
        }

        .animate-pulse-glow {
          animation: pulse-glow 0.6s ease-out;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-bob,
          .animate-start-pulse,
          .animate-toast,
          .animate-confetti,
          .animate-shockwave,
          .animate-pulse-glow {
            animation: none;
          }
        }
      `}</style>

      <div
        ref={containerRef}
        className="min-h-screen relative overflow-hidden py-8 px-4"
        style={{ perspective: "800px" }}
      >
        {/* Fondo con parallax (capas A, B, C) */}
        <div className="fixed inset-0 -z-10 bg-gradient-to-b from-blue-50 via-green-50 to-purple-50">
          {/* Layer A - manchas lejanas */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              transform: `translateY(${scrollRatio * 50}px)`,
              transition: "transform 0.1s linear",
            }}
          >
            <div className="absolute top-10 left-20 w-96 h-96 bg-blue-300 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-green-300 rounded-full blur-3xl" />
          </div>

          {/* Layer B - burbujas flotantes */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              transform: `translateY(${scrollRatio * 100}px)`,
              transition: "transform 0.1s linear",
            }}
          >
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute w-32 h-32 bg-purple-400 rounded-full blur-2xl"
                style={{
                  top: `${20 + i * 15}%`,
                  left: `${10 + i * 12}%`,
                  animation: `floatY ${3 + i * 0.5}s ease-in-out infinite`,
                  animationDelay: `${i * 0.3}s`,
                }}
              />
            ))}
          </div>

          {/* Layer C - líneas diagonales */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              transform: `translateY(${scrollRatio * 150}px)`,
              transition: "transform 0.1s linear",
              backgroundImage:
                "repeating-linear-gradient(45deg, transparent, transparent 40px, rgba(0,0,0,0.1) 40px, rgba(0,0,0,0.1) 42px)",
            }}
          />
        </div>

        {/* Header compacto */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-800 mb-4 text-center">
            Camino de Aprendizaje
          </h1>

          {/* Stats inline */}
          <div className="flex items-center justify-center gap-3 flex-wrap">
            {/* Botón de reset (solo en desarrollo) */}
            {process.env.NODE_ENV !== "production" && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  if (window.confirm("¿Resetear todo el progreso?")) {
                    localStorage.removeItem(`path-nodes-${userId}`);
                    localStorage.removeItem(`path-stats-${userId}`);
                    setNodes(defaultNodes);
                    setUserStats(defaultUserStats);
                  }
                }}
                className="inline-flex items-center gap-1.5 bg-red-100 text-red-600 px-3 py-1.5 rounded-full text-sm font-semibold shadow-sm hover:bg-red-200 transition-colors"
                title="Borrar todo el progreso"
              >
                <span>🔄</span>
                <span>Reset</span>
              </motion.button>
            )}

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-1.5 bg-orange-100 text-orange-600 px-3 py-1.5 rounded-full text-sm font-semibold shadow-sm"
              title={`Racha de ${userStats.streak} días`}
            >
              <span>🔥</span>
              <span>{userStats.streak}</span>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-1.5 bg-yellow-100 text-yellow-700 px-3 py-1.5 rounded-full text-sm font-semibold shadow-sm"
              title={`${userStats.xp} puntos de experiencia`}
            >
              <span>⭐</span>
              <span>{userStats.xp}</span>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-1.5 bg-red-100 text-red-600 px-3 py-1.5 rounded-full text-sm font-semibold shadow-sm"
              title={`${userStats.hearts} vidas restantes`}
            >
              <span>❤️</span>
              <span>{userStats.hearts}</span>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-1.5 bg-purple-100 text-purple-600 px-3 py-1.5 rounded-full text-sm font-semibold shadow-sm"
              title={`${userStats.crowns} coronas ganadas`}
            >
              <span>👑</span>
              <span>{userStats.crowns}</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Toast de XP */}
        <AnimatePresence>
          {showToast && (
            <div className="fixed top-24 left-1/2 z-50 animate-toast pointer-events-none">
              <div className="bg-green-500 text-white px-6 py-3 rounded-full font-bold shadow-2xl">
                {showToast}
              </div>
            </div>
          )}
        </AnimatePresence>

        {/* Confeti */}
        {confettiList.map((confetti) => (
          <div
            key={confetti.id}
            className="fixed pointer-events-none animate-confetti z-40"
            style={{
              left: confetti.x,
              top: confetti.y,
              width: confetti.size,
              height: confetti.size,
              backgroundColor: confetti.color,
              borderRadius: "2px",
              // @ts-ignore
              "--tx": `${confetti.velocity.x * 30}px`,
            }}
          />
        ))}

        {/* Shockwave */}
        {shockwave && (
          <div
            className="fixed pointer-events-none z-30"
            style={{
              left: shockwave.x,
              top: shockwave.y,
            }}
          >
            <div className="absolute w-32 h-32 border-4 border-green-400 rounded-full animate-shockwave" />
          </div>
        )}

        {/* Camino vertical */}
        <div className="max-w-2xl mx-auto relative">
          {/* Riel central con sombra */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-gray-200 via-gray-300 to-gray-200 transform -translate-x-1/2 shadow-lg" />

          <div className="flex flex-col gap-0 relative">
            {nodes.map((node, index) => {
              const isLeft = index % 2 === 0;
              const isCurrent = node.state === "current";
              const isCompleted = node.state === "completed";
              const isLocked = node.state === "locked";
              const isReview = node.state === "review";

              return (
                <motion.div
                  key={node.id}
                  ref={(el) => {
                    if (el) nodeRefs.current.set(node.id, el);
                  }}
                  initial={{ opacity: 0, scale: 0.9, z: -20 }}
                  animate={{ opacity: 1, scale: 1, z: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="relative"
                >
                  {/* Conector animado */}
                  {index > 0 && (
                    <svg
                      className="mx-auto block"
                      width="4"
                      height="40"
                      style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))" }}
                    >
                      <line
                        x1="2"
                        y1="0"
                        x2="2"
                        y2="40"
                        stroke="#D1D5DB"
                        strokeWidth="4"
                        strokeDasharray="8 4"
                        style={{ animation: "dashFlow 1s linear infinite" }}
                      />
                    </svg>
                  )}

                  {/* Fila del nodo con avatar */}
                  <div
                    className={`flex items-center gap-4 ${
                      isLeft ? "justify-start" : "justify-end"
                    } relative`}
                  >
                    {/* Avatar (solo en nodo actual, lado izquierdo) */}
                    {isCurrent && isLeft && (
                      <div className="flex flex-col items-center gap-1 mr-4 animate-bob">
                        <div className="text-5xl">🦉</div>
                        <div className="flex gap-0.5">
                          {[0, 1, 2].map((i) => (
                            <span
                              key={i}
                              className={`text-lg ${
                                i < userStats.crowns ? "text-yellow-400" : "text-gray-300"
                              }`}
                              style={{ transform: `translateZ(${i}px)` }}
                            >
                              ★
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Contenedor del nodo */}
                    <div className="flex flex-col items-center relative">
                      {/* Etiqueta START */}
                      {isCurrent && (
                        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 z-10 animate-start-pulse">
                          <div className="bg-white border-2 border-green-500 text-green-600 px-3 py-1 rounded-full text-xs font-bold shadow-md">
                            START
                          </div>
                        </div>
                      )}

                      {/* Botón del nodo con tilt 3D */}
                      <NodeButton
                        node={node}
                        isCompleted={isCompleted}
                        isCurrent={isCurrent}
                        isLocked={isLocked}
                        isReview={isReview}
                        onClick={() => enterLevel(node, index)}
                      />

                      {/* Título del nodo */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: isLocked ? 0.5 : 1 }}
                        className="mt-10 text-center max-w-[120px]"
                      >
                        <div className="text-sm font-semibold text-gray-800">{node.title}</div>
                      </motion.div>
                    </div>

                    {/* Avatar (solo en nodo actual, lado derecho) */}
                    {isCurrent && !isLeft && (
                      <div className="flex flex-col items-center gap-1 ml-4 animate-bob">
                        <div className="text-5xl">🦉</div>
                        <div className="flex gap-0.5">
                          {[0, 1, 2].map((i) => (
                            <span
                              key={i}
                              className={`text-lg ${
                                i < userStats.crowns ? "text-yellow-400" : "text-gray-300"
                              }`}
                              style={{ transform: `translateZ(${i}px)` }}
                            >
                              ★
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mensaje de ayuda */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="max-w-2xl mx-auto mt-12 text-center text-sm text-gray-500"
        >
          <p>Completa cada lección para avanzar en tu camino de aprendizaje</p>
        </motion.div>
      </div>

      {/* Overlay del juego */}
      <AnimatePresence>
        {activeGame && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="game-title"
            onClick={() => setActiveGame(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header del overlay */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-blue-500 to-green-500 text-white">
                <div className="flex items-center gap-3">
                  <h2 id="game-title" className="text-xl font-bold">
                    {activeGame.game.title}
                  </h2>
                  <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
                    Nivel: {nodes.find((n) => n.id === activeGame.levelId)?.title}
                  </span>
                </div>
                <button
                  onClick={() => setActiveGame(null)}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                  aria-label="Cerrar juego"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Contenedor del juego */}
              <div className="flex-1 relative bg-gray-50">
                <iframe
                  ref={iframeRef}
                  src={activeGame.game.url}
                  className="w-full h-full"
                  title={`Juego: ${activeGame.game.title}`}
                  allow="fullscreen"
                  style={{ minHeight: "500px" }}
                />
              </div>

              {/* Botón de depuración (solo en desarrollo) */}
              {process.env.NODE_ENV !== "production" && (
                <div className="p-4 border-t border-gray-200 bg-gray-50">
                  <button
                    onClick={() => {
                      completeLevel(activeGame.levelId);
                      setActiveGame(null);
                    }}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm font-semibold"
                  >
                    🐛 Marcar como completado (Debug)
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Componente separado para nodo con tilt 3D
function NodeButton({
  node,
  isCompleted,
  isCurrent,
  isLocked,
  isReview,
  onClick,
}: {
  node: PathNode;
  isCompleted: boolean;
  isCurrent: boolean;
  isLocked: boolean;
  isReview: boolean;
  onClick: () => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isLocked || !buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const rx = -(y / rect.height) * 15;
    const ry = (x / rect.width) * 15;

    setTilt({ rx, ry });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.key === "Enter" || e.key === " ") && !isLocked) {
      e.preventDefault();
      onClick();
    }
  };

  const progressDeg = (node.progress / 100) * 360;

  return (
    <button
      ref={buttonRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onKeyDown={handleKeyDown}
      disabled={isLocked}
      className="relative group focus:outline-none"
      role="button"
      tabIndex={isLocked ? -1 : 0}
      aria-current={isCurrent ? "step" : undefined}
      aria-disabled={isLocked}
      aria-label={`${node.title} - ${
        isCompleted ? "Completado" : isCurrent ? "Lección actual" : isLocked ? "Bloqueado" : "Disponible"
      }`}
      title={
        isLocked
          ? "Completa la lección anterior para desbloquear"
          : isCompleted
          ? `${node.title} - Completado (+${node.xpReward} XP)`
          : `${node.title} - Haz clic para comenzar (+${node.xpReward} XP)`
      }
      style={{
        transform: `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(${
          isLocked ? 0 : 6
        }px)`,
        transition: "transform 0.2s ease-out",
      }}
    >
      {/* Anillo de progreso */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: `conic-gradient(
            ${isCompleted ? "#10B981" : isCurrent ? "#10B981" : "#3B82F6"} ${progressDeg}deg,
            transparent ${progressDeg}deg
          )`,
          padding: "3px",
          WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 3px), #fff calc(100% - 3px))",
          mask: "radial-gradient(farthest-side, transparent calc(100% - 3px), #fff calc(100% - 3px))",
        }}
      />

      {/* Nodo principal */}
      <div
        className={`
          relative
          w-16 h-16 md:w-20 md:h-20
          rounded-full
          flex items-center justify-center
          transition-all duration-200
          ${isCompleted ? "bg-green-500 text-white" : ""}
          ${isCurrent ? "bg-white border-4 border-green-500 text-green-600 ring-4 ring-green-200" : ""}
          ${node.state === "unlocked" ? "bg-white border-4 border-blue-400 text-blue-600" : ""}
          ${isLocked ? "bg-gray-200 text-gray-400 opacity-70 cursor-not-allowed" : "cursor-pointer"}
          ${isReview ? "bg-amber-400 text-amber-900" : ""}
        `}
        style={{
          boxShadow: isLocked
            ? "0 2px 8px rgba(0,0,0,0.1)"
            : "0 4px 12px rgba(0,0,0,0.15), inset 0 -2px 4px rgba(0,0,0,0.1)",
        }}
      >
        {/* Iconos */}
        {isCompleted && <Check className="w-8 h-8 md:w-10 md:h-10 stroke-[3]" />}
        {isCurrent && <span className="text-2xl md:text-3xl">⭐</span>}
        {node.state === "unlocked" && node.kind === "lesson" && <span className="text-2xl md:text-3xl">📚</span>}
        {isLocked && node.kind === "lesson" && <span className="text-2xl md:text-3xl opacity-50">📚</span>}
        {node.kind === "checkpoint" && <Gift className={`w-7 h-7 md:w-9 md:h-9 ${isLocked ? "opacity-50" : ""}`} />}
        {node.kind === "trophy" && <Trophy className={`w-7 h-7 md:w-9 md:h-9 ${isLocked ? "opacity-50" : ""}`} />}
        {isReview && <span className="text-2xl">🔁</span>}

        {/* Badge de XP */}
        <div
          className={`
            absolute -bottom-2 left-1/2 transform -translate-x-1/2
            px-2 py-0.5 rounded-full text-xs font-bold shadow-sm
            ${isCompleted ? "bg-white text-green-600 border border-green-500" : ""}
            ${isCurrent ? "bg-green-500 text-white" : ""}
            ${node.state === "unlocked" ? "bg-blue-500 text-white" : ""}
            ${isLocked ? "bg-gray-300 text-gray-500" : ""}
            ${isReview ? "bg-amber-500 text-white" : ""}
          `}
        >
          +{node.xpReward}
        </div>
      </div>

      {/* Ring de focus */}
      <div className="absolute inset-0 rounded-full ring-4 ring-green-300 opacity-0 group-focus-visible:opacity-100 transition-opacity" />
    </button>
  );
}

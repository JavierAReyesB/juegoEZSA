import { useState, useEffect } from "react";
import { DataProvider } from "@/data/context/DataContext";
import { PlayLesson } from "./PlayLesson";
import type { Lesson } from "@/domain/types";

/**
 * EmbedLesson component for iframe embedding
 * Receives lesson data via URL params and communicates completion via postMessage
 */
export function EmbedLesson() {
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const userId = "demo-user";

  useEffect(() => {
    console.log("[EmbedLesson] Component mounted");

    // Parse lesson data from URL params
    const params = new URLSearchParams(window.location.search);
    const lessonData = params.get("lesson");

    if (lessonData) {
      try {
        const parsed = JSON.parse(decodeURIComponent(lessonData));
        console.log("[EmbedLesson] Loaded lesson from URL params:", parsed);
        setLesson(parsed);
      } catch (error) {
        console.error("[EmbedLesson] Error parsing lesson data:", error);
      }
    }

    // Listen for lesson data from parent window (alternative method)
    const handleMessage = (event: MessageEvent) => {
      console.log("[EmbedLesson] Received message:", event.data);
      if (event.data?.type === "LOAD_LESSON" && event.data.lesson) {
        console.log("[EmbedLesson] Loading lesson from postMessage:", event.data.lesson);
        setLesson(event.data.lesson);
      }
    };

    window.addEventListener("message", handleMessage);

    // Notify parent that embed is ready
    console.log("[EmbedLesson] Sending EMBED_READY to parent");
    window.parent.postMessage({ type: "EMBED_READY" }, "*");

    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const handleExit = () => {
    // Send completion message to parent
    window.parent.postMessage(
      {
        type: "GAME_COMPLETED",
        timestamp: Date.now(),
      },
      "*"
    );
  };

  if (!lesson) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-green-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando juego...</p>
        </div>
      </div>
    );
  }

  return (
    <DataProvider>
      <div className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-green-50 p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <PlayLesson
            lesson={lesson}
            userId={userId}
            onExit={handleExit}
            isDailyLesson={false}
          />
        </div>
      </div>
    </DataProvider>
  );
}

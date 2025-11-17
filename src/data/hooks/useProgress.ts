import { useState, useEffect } from "react";
import { useData } from "@/data/context/DataContext";
import type { UserProgress } from "@/domain/types";

export function useProgress(userId: string) {
  const adapter = useData();
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProgress = async () => {
      try {
        setLoading(true);
        const userProgress = await adapter.loadUserProgress(userId);
        setProgress(userProgress);
      } catch (error) {
        console.error("Failed to load user progress:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProgress();
  }, [adapter, userId]);

  const updateProgress = async (newProgress: UserProgress) => {
    try {
      await adapter.saveUserProgress(newProgress);
      setProgress(newProgress);
    } catch (error) {
      console.error("Failed to save user progress:", error);
    }
  };

  const markQuestionMastered = async (questionId: string) => {
    try {
      await adapter.markQuestionMastered(userId, questionId);
      // Reload progress to get updated data
      const updatedProgress = await adapter.loadUserProgress(userId);
      setProgress(updatedProgress);
    } catch (error) {
      console.error("Failed to mark question as mastered:", error);
    }
  };

  return {
    progress,
    loading,
    updateProgress,
    markQuestionMastered
  };
}
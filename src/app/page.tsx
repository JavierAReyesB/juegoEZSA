"use client";

import { BackgroundDecor } from "@/components/layout/BackgroundDecor";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { HeroSection } from "@/components/layout/HeroSection";
import { DataProvider } from "@/data/context/DataContext";
import type { Lesson } from "@/domain/types";
import { AdminPanel } from "@/features/admin/AdminPanel";
import { Dashboard } from "@/features/dashboard/Dashboard";
import { PlayLesson } from "@/features/games/PlayLesson";
import { EmbedLesson } from "@/features/games/EmbedLesson";
import { Learn } from "@/features/learn/Learn";
import { LearningPath } from "@/features/learning-path/LearningPath";
import { useState, useEffect } from "react";

export default function App() {
  // Check if we're in embed mode
  const [isEmbedMode, setIsEmbedMode] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setIsEmbedMode(params.get("embed") === "true");
  }, []);

  // If embed mode, render only the game without layout
  if (isEmbedMode) {
    return <EmbedLesson />;
  }
  const [tab, setTab] = useState<"dashboard" | "learn" | "path" | "admin" | "playing">("dashboard");
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [isDailyMode, setIsDailyMode] = useState(false);
  const [dailyQuestionId, setDailyQuestionId] = useState<string | undefined>();
  const [hasPendingDaily, setHasPendingDaily] = useState(false);
  const userId = "demo-user"; // TODO: replace with real auth

  const startLesson = (lesson: Lesson) => { 
    setCurrentLesson(lesson); 
    setIsDailyMode(false);
    setDailyQuestionId(undefined);
    setTab("playing"); 
  };

  const startDailyLesson = (lesson: Lesson, questionId: string) => {
    setCurrentLesson(lesson);
    setIsDailyMode(true);
    setDailyQuestionId(questionId);
    setTab("playing");
  };
  
  const exitLesson = () => { 
    setCurrentLesson(null); 
    setIsDailyMode(false);
    setDailyQuestionId(undefined);
    setTab("dashboard"); 
  };

  return (
    <DataProvider>
      <div className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-green-50" style={{ scrollPaddingTop: '8rem' }}>
        <BackgroundDecor />
        
        {/* Header */}
        <Header currentTab={tab} onTabChange={setTab} hasPendingDaily={hasPendingDaily} />
        
        {/* Hero Section - solo para dashboard */}
        {tab === "dashboard" && <HeroSection />}
        
        {/* Main content */}
        <div className="pb-16">
          {tab === "dashboard" && <Dashboard userId={userId} onLessonStart={startDailyLesson} onPendingDailyChange={setHasPendingDaily} />}
          {tab === "learn" && (
            <main className="scroll-mt-32 py-8">
              <div className="max-w-[1120px] mx-auto w-full px-4 md:px-6">
                <Learn onPlay={startLesson} onNavigateToPath={() => setTab("path")} />
              </div>
            </main>
          )}
          {tab === "path" && (
            <main className="scroll-mt-32 py-8">
              <div className="max-w-[1120px] mx-auto w-full px-4 md:px-6">
                <LearningPath userId={userId} onLessonStart={startLesson} />
              </div>
            </main>
          )}
          {tab === "admin" && (
            <main className="scroll-mt-32 py-8">
              <div className="max-w-[1120px] mx-auto w-full px-4 md:px-6">
                <AdminPanel />
              </div>
            </main>
          )}
          {tab === "playing" && currentLesson && (
            <PlayLesson
              lesson={currentLesson}
              userId={userId}
              onExit={exitLesson}
              isDailyLesson={isDailyMode}
              dailyQuestionId={dailyQuestionId}
            />
          )}
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </DataProvider>
  );
}
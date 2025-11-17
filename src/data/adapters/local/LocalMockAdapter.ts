import type { DataAdapter } from "../DataAdapter";
import type { ContentPack, UserProgress, User, ActivityEvent } from "@/domain/types";
import { DEMO_PACK } from "@/domain/seed/demoPack";
import { DEMO_USER, DEMO_ACTIVITIES } from "@/domain/seed/demoUser";

export class LocalMockAdapter implements DataAdapter {
  private KEY_CONTENT = "training.contentpacks.v2"; // force fresh demo content after UI refresh
  private KEY_PROGRESS = (uid: string) => `training.progress.v1.${uid}`;
  private KEY_USER = (uid: string) => `training.user.v1.${uid}`;
  private KEY_ACTIVITY = (uid: string) => `training.activity.v1.${uid}`;

  async loadContentPacks(): Promise<ContentPack[]> {
    const raw = localStorage.getItem(this.KEY_CONTENT);
    if (!raw) {
      const seed: ContentPack[] = [DEMO_PACK];
      localStorage.setItem(this.KEY_CONTENT, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw);
  }

  async saveContentPacks(packs: ContentPack[]): Promise<void> {
    localStorage.setItem(this.KEY_CONTENT, JSON.stringify(packs));
  }

  async loadUserProgress(userId: string): Promise<UserProgress | null> {
    const raw = localStorage.getItem(this.KEY_PROGRESS(userId));
    if (!raw) {
      const init: UserProgress = { 
        userId, 
        xp: 0, 
        streakDays: 0, 
        masteredQuestions: new Set(),
        lastPlayedAt: undefined,
        lastDailyLessonDate: undefined,
        currentDailyLessonId: undefined,
        dailyLessonCompleted: false
      };
      localStorage.setItem(this.KEY_PROGRESS(userId), JSON.stringify({
        ...init,
        masteredQuestions: Array.from(init.masteredQuestions)
      }));
      return init;
    }
    const parsed = JSON.parse(raw);
    return {
      ...parsed,
      masteredQuestions: new Set(parsed.masteredQuestions || [])
    };
  }

  async saveUserProgress(progress: UserProgress): Promise<void> {
    const serializable = {
      ...progress,
      masteredQuestions: Array.from(progress.masteredQuestions)
    };
    localStorage.setItem(this.KEY_PROGRESS(progress.userId), JSON.stringify(serializable));
  }

  async markQuestionMastered(userId: string, questionId: string): Promise<void> {
    const progress = await this.loadUserProgress(userId);
    if (progress) {
      progress.masteredQuestions.add(questionId);
      progress.xp += 10; // reward for mastering question
      await this.saveUserProgress(progress);
    }
  }

  async getDailyLesson(userId: string): Promise<{lessonId: string, questionId: string} | null> {
    const progress = await this.loadUserProgress(userId);
    const today = new Date().toISOString().split('T')[0];
    
    if (!progress) return null;
    
    // Check if we need a new daily lesson
    if (progress.lastDailyLessonDate !== today) {
      // Generate new daily lesson
      const packs = await this.loadContentPacks();
      const allQuestions = packs.flatMap(pack => 
        pack.lessons.flatMap(lesson => 
          lesson.questions.map(q => ({lessonId: lesson.id, questionId: q.id}))
        )
      );
      
      if (allQuestions.length === 0) return null;
      
      // Use date as seed for reproducible randomness
      const dayNumber = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
      const randomIndex = dayNumber % allQuestions.length;
      const dailyQuestion = allQuestions[randomIndex];
      
      // Update progress
      progress.lastDailyLessonDate = today;
      progress.currentDailyLessonId = dailyQuestion.questionId;
      progress.dailyLessonCompleted = false;
      await this.saveUserProgress(progress);
      
      return dailyQuestion;
    }
    
    // Return current daily lesson
    if (progress.currentDailyLessonId) {
      const packs = await this.loadContentPacks();
      for (const pack of packs) {
        for (const lesson of pack.lessons) {
          if (lesson.questions.some(q => q.id === progress.currentDailyLessonId)) {
            return {lessonId: lesson.id, questionId: progress.currentDailyLessonId};
          }
        }
      }
    }
    
    return null;
  }

  async completeDailyLesson(userId: string): Promise<void> {
    const progress = await this.loadUserProgress(userId);
    const today = new Date().toISOString().split('T')[0];
    
    if (!progress) return;
    
    // Only if it's the same day and not already completed
    if (progress.lastDailyLessonDate === today && !progress.dailyLessonCompleted) {
      progress.dailyLessonCompleted = true;
      progress.streakDays += 1;
      progress.xp += 25; // Bonus for daily lesson
      await this.saveUserProgress(progress);
    }
  }

  async loadUser(userId: string): Promise<User | null> {
    const raw = localStorage.getItem(this.KEY_USER(userId));
    if (!raw) {
      localStorage.setItem(this.KEY_USER(userId), JSON.stringify(DEMO_USER));
      return DEMO_USER;
    }
    return JSON.parse(raw);
  }

  async loadRecentActivity(userId: string): Promise<ActivityEvent[]> {
    const raw = localStorage.getItem(this.KEY_ACTIVITY(userId));
    if (!raw) {
      localStorage.setItem(this.KEY_ACTIVITY(userId), JSON.stringify(DEMO_ACTIVITIES));
      return DEMO_ACTIVITIES;
    }
    return JSON.parse(raw);
  }

  async hasPendingDaily(userId: string): Promise<boolean> {
    const progress = await this.loadUserProgress(userId);
    const today = new Date().toISOString().split('T')[0];
    
    if (!progress) return false;
    
    // Check if today's daily lesson exists and is not completed
    return progress.lastDailyLessonDate === today && !progress.dailyLessonCompleted;
  }

  async resetDemo(): Promise<void> {
    localStorage.removeItem(this.KEY_CONTENT);
    // Clear all progress keys
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (key.startsWith('training.progress.v1.') || 
          key.startsWith('training.user.v1.') || 
          key.startsWith('training.activity.v1.')) {
        localStorage.removeItem(key);
      }
    });
  }
}
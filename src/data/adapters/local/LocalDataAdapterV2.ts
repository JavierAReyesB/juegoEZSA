import type { DataAdapterV2, AdapterConfig } from '../DataAdapterV2';
import type { ContentPack } from '@/domain/content';
import type { UserProgress, User, ActivityEvent } from '@/domain/types';
import { validateContentPack, safeValidateContentPack } from '@/domain/content';
import { DEMO_PACK } from '@/domain/seed/demoPack';
import { DEMO_USER, DEMO_ACTIVITIES } from '@/domain/seed/demoUser';

export class LocalDataAdapterV2 implements DataAdapterV2 {
  private KEY_CONTENT_V2 = "training.contentpacks.v3"; // new version to avoid conflicts
  private KEY_PROGRESS = (uid: string) => `training.progress.v1.${uid}`;
  private KEY_USER = (uid: string) => `training.user.v1.${uid}`;
  private KEY_ACTIVITY = (uid: string) => `training.activity.v1.${uid}`;
  
  constructor(private config?: AdapterConfig) {}

  // Content Management
  async loadContentPacks(): Promise<ContentPack[]> {
    const raw = localStorage.getItem(this.KEY_CONTENT_V2);
    if (!raw) {
      // Initialize with demo pack converted to new format
      const demoPackV2 = this.convertToContentPack(DEMO_PACK);
      const packs = [demoPackV2];
      localStorage.setItem(this.KEY_CONTENT_V2, JSON.stringify(packs));
      return packs;
    }
    
    try {
      const data = JSON.parse(raw);
      // Validate each pack
      return data.map((pack: unknown) => validateContentPack(pack));
    } catch (error) {
      console.error('Failed to load content packs:', error);
      // Return demo pack on error
      return [this.convertToContentPack(DEMO_PACK)];
    }
  }

  async saveContentPacks(packs: ContentPack[]): Promise<void> {
    // Validate all packs before saving
    const validatedPacks = packs.map(pack => validateContentPack(pack));
    localStorage.setItem(this.KEY_CONTENT_V2, JSON.stringify(validatedPacks));
  }

  async importContentPacks(packs: ContentPack[]): Promise<{ success: boolean; message: string }> {
    try {
      // Validate all packs
      const validatedPacks = packs.map(pack => {
        const result = safeValidateContentPack(pack);
        if (!result.success) {
          throw new Error(`Invalid pack ${pack.id}: ${result.error.message}`);
        }
        return result.data;
      });
      
      // Merge with existing packs (replace if same ID)
      const existingPacks = await this.loadContentPacks();
      const packMap = new Map(existingPacks.map(p => [p.id, p]));
      
      // Add/update imported packs
      validatedPacks.forEach(pack => {
        packMap.set(pack.id, {
          ...pack,
          updatedAt: new Date().toISOString(),
          updatedBy: 'import'
        });
      });
      
      await this.saveContentPacks(Array.from(packMap.values()));
      
      return { 
        success: true, 
        message: `Successfully imported ${validatedPacks.length} content pack(s)` 
      };
    } catch (error) {
      return { 
        success: false, 
        message: error instanceof Error ? error.message : 'Import failed' 
      };
    }
  }

  async exportContentPacks(): Promise<ContentPack[]> {
    return this.loadContentPacks();
  }

  // User Progress (existing implementations)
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
      progress.xp += 10;
      await this.saveUserProgress(progress);
    }
  }

  // Daily Lessons
  async getDailyLesson(userId: string): Promise<{lessonId: string, questionId: string} | null> {
    const progress = await this.loadUserProgress(userId);
    const today = new Date().toISOString().split('T')[0];
    
    if (!progress) return null;
    
    if (progress.lastDailyLessonDate !== today) {
      const packs = await this.loadContentPacks();
      const allQuestions = packs.flatMap(pack => 
        pack.lessons.flatMap(lesson => 
          lesson.questions.map(q => ({lessonId: lesson.id, questionId: q.id}))
        )
      );
      
      if (allQuestions.length === 0) return null;
      
      const dayNumber = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
      const randomIndex = dayNumber % allQuestions.length;
      const dailyQuestion = allQuestions[randomIndex];
      
      progress.lastDailyLessonDate = today;
      progress.currentDailyLessonId = dailyQuestion.questionId;
      progress.dailyLessonCompleted = false;
      await this.saveUserProgress(progress);
      
      return dailyQuestion;
    }
    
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
    
    if (progress.lastDailyLessonDate === today && !progress.dailyLessonCompleted) {
      progress.dailyLessonCompleted = true;
      progress.streakDays += 1;
      progress.xp += 25;
      await this.saveUserProgress(progress);
    }
  }

  async hasPendingDaily(userId: string): Promise<boolean> {
    const progress = await this.loadUserProgress(userId);
    const today = new Date().toISOString().split('T')[0];
    
    if (!progress) return false;
    
    return progress.lastDailyLessonDate === today && !progress.dailyLessonCompleted;
  }

  // User & Activity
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

  // Admin Operations
  async resetDemo(): Promise<void> {
    localStorage.removeItem(this.KEY_CONTENT_V2);
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (key.startsWith('training.')) {
        localStorage.removeItem(key);
      }
    });
    
    // Reinitialize with demo data
    await this.loadContentPacks();
    await this.loadUser('demo-user');
    await this.loadRecentActivity('demo-user');
  }

  async clearAllData(): Promise<void> {
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (key.startsWith('training.')) {
        localStorage.removeItem(key);
      }
    });
  }

  async getSystemStats(): Promise<{
    totalPacks: number;
    totalLessons: number;
    totalQuestions: number;
    totalUsers: number;
  }> {
    const packs = await this.loadContentPacks();
    const totalLessons = packs.reduce((acc, pack) => acc + pack.lessons.length, 0);
    const totalQuestions = packs.reduce(
      (acc, pack) => acc + pack.lessons.reduce(
        (lacc, lesson) => lacc + lesson.questions.length, 0
      ), 0
    );
    
    // Count users by scanning localStorage keys
    const userKeys = Object.keys(localStorage).filter(k => k.startsWith('training.user.'));
    
    return {
      totalPacks: packs.length,
      totalLessons,
      totalQuestions,
      totalUsers: userKeys.length
    };
  }

  // Helper to convert old format to new ContentPack
  private convertToContentPack(oldPack: any): ContentPack {
    return {
      id: oldPack.id,
      name: oldPack.name,
      description: oldPack.description,
      version: '1.0.0',
      lessons: oldPack.lessons.map((lesson: any) => ({
        id: lesson.id,
        title: lesson.title,
        description: lesson.description,
        order: 1,
        questions: lesson.questions.map((q: any) => ({
          id: q.id,
          type: q.type,
          prompt: q.prompt,
          answer: q.answer,
          options: q.options,
          explanation: q.explanation,
          difficulty: 'medium',
          tags: []
        })),
        tags: []
      })),
      status: 'PUBLISHED',
      category: oldPack.category,
      tags: [],
      updatedAt: new Date().toISOString(),
      createdAt: new Date().toISOString()
    };
  }
}
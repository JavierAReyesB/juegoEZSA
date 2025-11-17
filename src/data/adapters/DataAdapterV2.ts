import type { ContentPack } from '@/domain/content';
import type { UserProgress, User, ActivityEvent } from '@/domain/types';

// Extended DataAdapter interface with content management
export interface DataAdapterV2 {
  // Content Management
  loadContentPacks(): Promise<ContentPack[]>;
  saveContentPacks(packs: ContentPack[]): Promise<void>;
  importContentPacks(packs: ContentPack[]): Promise<{ success: boolean; message: string }>;
  exportContentPacks(): Promise<ContentPack[]>;
  
  // User Progress (existing)
  loadUserProgress(userId: string): Promise<UserProgress | null>;
  saveUserProgress(progress: UserProgress): Promise<void>;
  markQuestionMastered(userId: string, questionId: string): Promise<void>;
  
  // Daily Lessons (existing)
  getDailyLesson(userId: string): Promise<{lessonId: string, questionId: string} | null>;
  completeDailyLesson(userId: string): Promise<void>;
  hasPendingDaily(userId: string): Promise<boolean>;
  
  // User & Activity (existing)
  loadUser(userId: string): Promise<User | null>;
  loadRecentActivity(userId: string): Promise<ActivityEvent[]>;
  
  // Admin Operations
  resetDemo(): Promise<void>;
  clearAllData(): Promise<void>;
  getSystemStats(): Promise<{
    totalPacks: number;
    totalLessons: number;
    totalQuestions: number;
    totalUsers: number;
  }>;
}

// Adapter configuration
export interface AdapterConfig {
  apiUrl?: string;
  apiKey?: string;
  localStorage?: boolean;
  cacheEnabled?: boolean;
  cacheTTL?: number;
}
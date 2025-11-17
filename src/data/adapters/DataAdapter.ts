import type { ContentPack, UserProgress, User, ActivityEvent } from "@/domain/types";

export interface DataAdapter {
  loadContentPacks(): Promise<ContentPack[]>;
  saveContentPacks?(packs: ContentPack[]): Promise<void>;
  loadUserProgress(userId: string): Promise<UserProgress | null>;
  saveUserProgress(progress: UserProgress): Promise<void>;
  markQuestionMastered(userId: string, questionId: string): Promise<void>;
  getDailyLesson(userId: string): Promise<{lessonId: string, questionId: string} | null>;
  completeDailyLesson(userId: string): Promise<void>;
  hasPendingDaily(userId: string): Promise<boolean>;
  loadUser(userId: string): Promise<User | null>;
  loadRecentActivity(userId: string): Promise<ActivityEvent[]>;
  resetDemo?(): Promise<void>;
}
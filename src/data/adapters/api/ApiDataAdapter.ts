import type { DataAdapterV2, AdapterConfig } from '../DataAdapterV2';
import type { ContentPack } from '@/domain/content';
import type { UserProgress, User, ActivityEvent } from '@/domain/types';
import { validateContentPack } from '@/domain/content';

export class ApiDataAdapter implements DataAdapterV2 {
  private baseUrl: string;
  private apiKey?: string;
  private cache: Map<string, { data: any; timestamp: number }> = new Map();
  private readonly cacheTTL: number;

  constructor(config: AdapterConfig = {}) {
    this.baseUrl = config.apiUrl || '/api';
    this.apiKey = config.apiKey;
    this.cacheTTL = config.cacheTTL || 5 * 60 * 1000; // 5 minutes default
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (this.apiKey) {
      headers['Authorization'] = `Bearer ${this.apiKey}`;
    }

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`API Error ${response.status}: ${error}`);
    }

    return response.json();
  }

  private getCacheKey(endpoint: string, params?: any): string {
    return `${endpoint}${params ? `?${JSON.stringify(params)}` : ''}`;
  }

  private getFromCache<T>(key: string): T | null {
    const cached = this.cache.get(key);
    if (!cached) return null;
    
    if (Date.now() - cached.timestamp > this.cacheTTL) {
      this.cache.delete(key);
      return null;
    }
    
    return cached.data;
  }

  private setCache(key: string, data: any): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now()
    });
  }

  // Content Management
  async loadContentPacks(): Promise<ContentPack[]> {
    const cacheKey = this.getCacheKey('/content-packs');
    const cached = this.getFromCache<ContentPack[]>(cacheKey);
    if (cached) return cached;

    try {
      const data = await this.request<{ packs: ContentPack[] }>('/content-packs');
      const packs = data.packs.map(pack => validateContentPack(pack));
      this.setCache(cacheKey, packs);
      return packs;
    } catch (error) {
      console.error('Failed to load content packs from API:', error);
      // Fallback to empty array or could fallback to local storage
      return [];
    }
  }

  async saveContentPacks(packs: ContentPack[]): Promise<void> {
    // Validate before sending
    const validatedPacks = packs.map(pack => validateContentPack(pack));
    
    await this.request('/content-packs', {
      method: 'PUT',
      body: JSON.stringify({ packs: validatedPacks })
    });
    
    // Clear cache
    this.cache.clear();
  }

  async importContentPacks(packs: ContentPack[]): Promise<{ success: boolean; message: string }> {
    try {
      const validatedPacks = packs.map(pack => validateContentPack(pack));
      
      const result = await this.request<{ success: boolean; message: string; imported: number }>('/content-packs/import', {
        method: 'POST',
        body: JSON.stringify({ packs: validatedPacks })
      });
      
      // Clear cache on successful import
      if (result.success) {
        this.cache.clear();
      }
      
      return result;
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

  // User Progress
  async loadUserProgress(userId: string): Promise<UserProgress | null> {
    const cacheKey = this.getCacheKey(`/users/${userId}/progress`);
    const cached = this.getFromCache<UserProgress>(cacheKey);
    if (cached) return cached;

    try {
      const data = await this.request<{ progress: UserProgress | null }>(`/users/${userId}/progress`);
      if (data.progress) {
        // Convert masteredQuestions array back to Set
        const progress = {
          ...data.progress,
          masteredQuestions: new Set(data.progress.masteredQuestions || [])
        };
        this.setCache(cacheKey, progress);
        return progress;
      }
      return null;
    } catch (error) {
      console.error('Failed to load user progress:', error);
      return null;
    }
  }

  async saveUserProgress(progress: UserProgress): Promise<void> {
    // Convert Set to Array for JSON serialization
    const serializable = {
      ...progress,
      masteredQuestions: Array.from(progress.masteredQuestions)
    };

    await this.request(`/users/${progress.userId}/progress`, {
      method: 'PUT',
      body: JSON.stringify({ progress: serializable })
    });

    // Update cache
    const cacheKey = this.getCacheKey(`/users/${progress.userId}/progress`);
    this.setCache(cacheKey, progress);
  }

  async markQuestionMastered(userId: string, questionId: string): Promise<void> {
    await this.request(`/users/${userId}/progress/mastered`, {
      method: 'POST',
      body: JSON.stringify({ questionId })
    });

    // Clear user progress cache
    const cacheKey = this.getCacheKey(`/users/${userId}/progress`);
    this.cache.delete(cacheKey);
  }

  // Daily Lessons
  async getDailyLesson(userId: string): Promise<{lessonId: string, questionId: string} | null> {
    try {
      const data = await this.request<{ lesson: {lessonId: string, questionId: string} | null }>(`/users/${userId}/daily-lesson`);
      return data.lesson;
    } catch (error) {
      console.error('Failed to get daily lesson:', error);
      return null;
    }
  }

  async completeDailyLesson(userId: string): Promise<void> {
    await this.request(`/users/${userId}/daily-lesson/complete`, {
      method: 'POST'
    });

    // Clear related caches
    const progressKey = this.getCacheKey(`/users/${userId}/progress`);
    this.cache.delete(progressKey);
  }

  async hasPendingDaily(userId: string): Promise<boolean> {
    try {
      const data = await this.request<{ hasPending: boolean }>(`/users/${userId}/daily-lesson/pending`);
      return data.hasPending;
    } catch (error) {
      console.error('Failed to check pending daily lesson:', error);
      return false;
    }
  }

  // User & Activity
  async loadUser(userId: string): Promise<User | null> {
    const cacheKey = this.getCacheKey(`/users/${userId}`);
    const cached = this.getFromCache<User>(cacheKey);
    if (cached) return cached;

    try {
      const data = await this.request<{ user: User | null }>(`/users/${userId}`);
      if (data.user) {
        this.setCache(cacheKey, data.user);
      }
      return data.user;
    } catch (error) {
      console.error('Failed to load user:', error);
      return null;
    }
  }

  async loadRecentActivity(userId: string): Promise<ActivityEvent[]> {
    const cacheKey = this.getCacheKey(`/users/${userId}/activity`);
    const cached = this.getFromCache<ActivityEvent[]>(cacheKey);
    if (cached) return cached;

    try {
      const data = await this.request<{ activities: ActivityEvent[] }>(`/users/${userId}/activity`);
      this.setCache(cacheKey, data.activities);
      return data.activities;
    } catch (error) {
      console.error('Failed to load user activity:', error);
      return [];
    }
  }

  // Admin Operations
  async resetDemo(): Promise<void> {
    await this.request('/admin/reset-demo', {
      method: 'POST'
    });
    
    // Clear all caches
    this.cache.clear();
  }

  async clearAllData(): Promise<void> {
    await this.request('/admin/clear-all', {
      method: 'DELETE'
    });
    
    // Clear all caches
    this.cache.clear();
  }

  async getSystemStats(): Promise<{
    totalPacks: number;
    totalLessons: number;
    totalQuestions: number;
    totalUsers: number;
  }> {
    const cacheKey = this.getCacheKey('/admin/stats');
    const cached = this.getFromCache<any>(cacheKey);
    if (cached) return cached;

    try {
      const stats = await this.request<{
        totalPacks: number;
        totalLessons: number;
        totalQuestions: number;
        totalUsers: number;
      }>('/admin/stats');
      
      this.setCache(cacheKey, stats);
      return stats;
    } catch (error) {
      console.error('Failed to load system stats:', error);
      return {
        totalPacks: 0,
        totalLessons: 0,
        totalQuestions: 0,
        totalUsers: 0
      };
    }
  }
}
import type { DataAdapter } from "../DataAdapter";
import type { ContentPack, UserProgress } from "@/domain/types";

export class HttpAdapter implements DataAdapter {
  constructor(private baseUrl: string = "/api") {}

  async loadContentPacks(): Promise<ContentPack[]> {
    // TODO: implement GET /api/content-packs
    throw new Error("HttpAdapter.loadContentPacks not implemented");
  }

  async saveContentPacks(packs: ContentPack[]): Promise<void> {
    // TODO: implement POST /api/content-packs
    throw new Error("HttpAdapter.saveContentPacks not implemented");
  }

  async loadUserProgress(userId: string): Promise<UserProgress | null> {
    // TODO: implement GET /api/users/:userId/progress
    throw new Error("HttpAdapter.loadUserProgress not implemented");
  }

  async saveUserProgress(progress: UserProgress): Promise<void> {
    // TODO: implement PUT /api/users/:userId/progress
    throw new Error("HttpAdapter.saveUserProgress not implemented");
  }

  async markQuestionMastered(userId: string, questionId: string): Promise<void> {
    // TODO: implement POST /api/users/:userId/mastered/:questionId
    throw new Error("HttpAdapter.markQuestionMastered not implemented");
  }
}
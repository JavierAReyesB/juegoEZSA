import { z } from 'zod';

// Enums for content status
export const ContentStatus = z.enum(['DRAFT', 'PUBLISHED']);
export type ContentStatus = z.infer<typeof ContentStatus>;

// Fill Question Schema with strict validation
export const FillQuestionSchema = z.object({
  id: z.string().min(1),
  type: z.literal('fill'),
  prompt: z.string().min(1),
  slots: z.number().int().min(2).max(5),
  options: z.array(z.string()).min(2).max(5),
  answer: z.array(z.string()).min(2).max(5),
  difficultyStars: z.enum([2, 3, 4, 5]),
  explanation: z.string().optional(),
  tags: z.array(z.string()).default([]),
  difficulty: z.enum([1, 2, 3, 4, 5]).optional(), // Mantener para compatibilidad
}).refine((data) => {
  // Validar que slots === difficultyStars
  return data.slots === data.difficultyStars;
}, {
  message: "slots debe ser igual a difficultyStars",
  path: ["slots"]
}).refine((data) => {
  // Validar que options.length === slots
  return data.options.length === data.slots;
}, {
  message: "options.length debe ser igual a slots",
  path: ["options"]
}).refine((data) => {
  // Validar que answer.length === slots
  return data.answer.length === data.slots;
}, {
  message: "answer.length debe ser igual a slots", 
  path: ["answer"]
});

// Question schema with discriminated union for different types
export const QuestionSchema = z.object({
  id: z.string().min(1),
  type: z.enum(['mcq', 'truefalse', 'cards', 'order', 'match', 'fill']),
  prompt: z.string().min(1),
  answer: z.union([z.string(), z.array(z.string())]),
  options: z.array(z.string()).optional(),
  slots: z.number().optional(), // For fill questions
  difficultyStars: z.enum([2, 3, 4, 5]).optional(), // For fill questions
  explanation: z.string().optional(),
  difficulty: z.enum(['easy', 'medium', 'hard']).default('medium'),
  tags: z.array(z.string()).default([]),
  createdAt: z.string().datetime().optional(),
  updatedAt: z.string().datetime().optional()
});

export type Question = z.infer<typeof QuestionSchema>;

// Lesson schema
export const LessonSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().optional(),
  questions: z.array(QuestionSchema).min(1),
  order: z.number().int().positive().default(1),
  estimatedMinutes: z.number().int().positive().optional(),
  tags: z.array(z.string()).default([]),
  createdAt: z.string().datetime().optional(),
  updatedAt: z.string().datetime().optional()
});

export type Lesson = z.infer<typeof LessonSchema>;

// ContentPack schema
export const ContentPackSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  description: z.string().optional(),
  version: z.string().regex(/^\d+\.\d+\.\d+$/, 'Version must follow semantic versioning (e.g., 1.0.0)'),
  lessons: z.array(LessonSchema).min(1),
  status: ContentStatus.default('DRAFT'),
  category: z.string().optional(),
  tags: z.array(z.string()).default([]),
  metadata: z.record(z.unknown()).optional(),
  updatedBy: z.string().optional(),
  updatedAt: z.string().datetime().optional(),
  createdAt: z.string().datetime().optional(),
  publishedAt: z.string().datetime().optional()
});

export type ContentPack = z.infer<typeof ContentPackSchema>;

// Import/Export schemas with validation
export const ContentImportSchema = z.object({
  version: z.string().regex(/^\d+\.\d+\.\d+$/, 'Import format version required'),
  timestamp: z.string().datetime(),
  packs: z.array(ContentPackSchema),
  metadata: z.object({
    exportedBy: z.string().optional(),
    exportedFrom: z.string().optional(),
    notes: z.string().optional()
  }).optional()
});

export type ContentImport = z.infer<typeof ContentImportSchema>;

// Validation helpers
export function validateContentPack(data: unknown): ContentPack {
  return ContentPackSchema.parse(data);
}

export function validateContentImport(data: unknown): ContentImport {
  return ContentImportSchema.parse(data);
}

export function safeValidateContentPack(data: unknown): { success: true, data: ContentPack } | { success: false, error: z.ZodError } {
  const result = ContentPackSchema.safeParse(data);
  if (result.success) {
    return { success: true, data: result.data };
  }
  return { success: false, error: result.error };
}

export function safeValidateContentImport(data: unknown): { success: true, data: ContentImport } | { success: false, error: z.ZodError } {
  const result = ContentImportSchema.safeParse(data);
  if (result.success) {
    return { success: true, data: result.data };
  }
  return { success: false, error: result.error };
}

// Helper to create export format
export function createExportData(packs: ContentPack[]): ContentImport {
  return {
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    packs,
    metadata: {
      exportedFrom: 'EZSA Training Platform',
      exportedBy: 'admin' // Will be replaced with actual user
    }
  };
}
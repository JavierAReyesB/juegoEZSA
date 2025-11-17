export type SkillTag = "ventas" | "soporte" | "compliance" | "producto" | "general";

// Discriminated union for Question types with proper type safety
export type CardQuestion = {
  id: string;
  type: "cards";
  prompt: string;
  pairs: { a: string; b: string }[];
  explanation?: string;
  tags?: SkillTag[];
  difficulty?: 1 | 2 | 3 | 4 | 5;
};

export type MCQQuestion = {
  id: string;
  type: "mcq";
  prompt: string;
  options: string[];
  answer: string;
  explanation?: string;
  tags?: SkillTag[];
  difficulty?: 1 | 2 | 3 | 4 | 5;
};

export type TrueFalseQuestion = {
  id: string;
  type: "truefalse";
  prompt: string;
  answer: "true" | "false";
  explanation?: string;
  tags?: SkillTag[];
  difficulty?: 1 | 2 | 3 | 4 | 5;
};

export type OrderQuestion = {
  id: string;
  type: "order";
  prompt: string;
  options: string[];
  answer: string[];
  explanation?: string;
  tags?: SkillTag[];
  difficulty?: 1 | 2 | 3 | 4 | 5;
};

export type MatchQuestion = {
  id: string;
  type: "match";
  prompt: string;
  options: string[];
  answer: string[];
  explanation?: string;
  tags?: SkillTag[];
  difficulty?: 1 | 2 | 3 | 4 | 5;
};

export type FillQuestion = {
  id: string;
  type: "fill";
  prompt: string;
  slots: number;
  options: string[];
  answer: string[];
  difficultyStars: 2 | 3 | 4 | 5;
  explanation?: string;
  tags?: SkillTag[];
  difficulty?: 1 | 2 | 3 | 4 | 5; // Mantener para compatibilidad
};

export type Question = CardQuestion | MCQQuestion | TrueFalseQuestion | OrderQuestion | MatchQuestion | FillQuestion;

export type Lesson = {
  id: string;
  title: string;
  description?: string;
  questions: Question[];
  tags?: SkillTag[];
  estMinutes?: number;
  dynamicQuestions?: string; // Identificador para preguntas generadas dinámicamente
  caseStudy?: string; // Identificador para casos prácticos
};

export type ContentPack = {
  id: string;
  name: string;
  version: string;
  lessons: Lesson[];
  tags?: SkillTag[];
};

export type User = {
  id: string;
  name: string;
  email: string;
  role?: string;
  department?: string;
  location?: string;
  photoUrl?: string;
  createdAt?: string;
};

export type ActivityEvent = {
  id: string;
  type: 'lesson_completed' | 'badge_earned' | 'streak_milestone' | 'login';
  title: string;
  timestamp: string;
};

export type UserProgress = {
  userId: string;
  xp: number;
  streakDays: number;
  masteredQuestions: Set<string>;
  lastPlayedAt?: string;
  lastDailyLessonDate?: string;
  currentDailyLessonId?: string;
  dailyLessonCompleted?: boolean;
};
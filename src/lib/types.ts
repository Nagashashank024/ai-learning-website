export type Level = "Beginner" | "Intermediate" | "Advanced" | "Expert";

export type Category =
  | "Foundations"
  | "Web Development"
  | "Engineering"
  | "AI & ML"
  | "Applied AI"
  | "Career";

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: number; // index of correct option
  explanation: string;
}

export interface Lesson {
  title: string;
  body: string;
  keyPoints: string[];
}

export interface Project {
  title: string;
  brief: string;
  steps: string[];
}

export interface Topic {
  slug: string;
  title: string;
  order: number;
  level: Level;
  category: Category;
  icon: string;
  tagline: string;
  description: string;
  prerequisites: string[]; // slugs
  duration: string;
  lessons: Lesson[];
  examples: { title: string; code?: string; language?: string; note: string }[];
  practice: string[];
  quiz: QuizQuestion[];
  project: Project;
}

export type AITutorMode =
  | "explain-simple"
  | "explain-deep"
  | "examples"
  | "generate-code"
  | "debug-code"
  | "quiz"
  | "practice"
  | "summary"
  | "project-ideas"
  | "next";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  createdAt: number;
}

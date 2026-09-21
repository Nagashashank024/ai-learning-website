"use client";

import Dexie, { type Table } from "dexie";

export interface ProgressRecord {
  slug: string;
  completed: boolean;
  lessonsDone: number;
  quizScore: number | null; // percentage 0-100
  updatedAt: number;
}

export interface TaskRecord {
  id?: number;
  title: string;
  topicSlug: string | null;
  done: boolean;
  createdAt: number;
}

export interface NoteRecord {
  id?: number;
  title: string;
  body: string;
  topicSlug: string | null;
  updatedAt: number;
}

export interface ProjectRecord {
  id?: number;
  title: string;
  brief: string;
  topicSlug: string | null;
  status: "idea" | "building" | "shipped";
  steps: { text: string; done: boolean }[];
  createdAt: number;
}

export interface ChatRecord {
  id?: number;
  topicSlug: string | null;
  role: "user" | "assistant";
  content: string;
  createdAt: number;
}

export interface SettingRecord {
  key: string;
  value: string;
}

export class ApexDB extends Dexie {
  progress!: Table<ProgressRecord, string>;
  tasks!: Table<TaskRecord, number>;
  notes!: Table<NoteRecord, number>;
  projects!: Table<ProjectRecord, number>;
  chats!: Table<ChatRecord, number>;
  settings!: Table<SettingRecord, string>;

  constructor() {
    super("apex-learning");
    this.version(1).stores({
      progress: "slug, completed, updatedAt",
      tasks: "++id, done, topicSlug, createdAt",
      notes: "++id, topicSlug, updatedAt",
      projects: "++id, status, topicSlug, createdAt",
      chats: "++id, topicSlug, createdAt",
      settings: "key",
    });
  }
}

let _db: ApexDB | null = null;

export function getDB(): ApexDB {
  if (!_db) _db = new ApexDB();
  return _db;
}

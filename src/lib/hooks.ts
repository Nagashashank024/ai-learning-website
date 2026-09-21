"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { getDB, type ProgressRecord } from "./db";
import { roadmap } from "./roadmap";

export function useProgress() {
  const rows = useLiveQuery(() => getDB().progress.toArray(), [], [] as ProgressRecord[]);
  const map = new Map<string, ProgressRecord>();
  (rows ?? []).forEach((r) => map.get(r.slug) ?? map.set(r.slug, r));
  return map;
}

export function useProgressStats() {
  const map = useProgress();
  const total = roadmap.length;
  const completed = Array.from(map.values()).filter((r) => r.completed).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  const scores = Array.from(map.values())
    .map((r) => r.quizScore)
    .filter((s): s is number => s !== null && s !== undefined);
  const avgScore = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
  return { total, completed, percent, avgScore };
}

export async function setCompleted(slug: string, completed: boolean) {
  const db = getDB();
  const existing = await db.progress.get(slug);
  await db.progress.put({
    slug,
    completed,
    lessonsDone: existing?.lessonsDone ?? 0,
    quizScore: existing?.quizScore ?? null,
    updatedAt: Date.now(),
  });
}

export async function recordQuiz(slug: string, score: number) {
  const db = getDB();
  const existing = await db.progress.get(slug);
  await db.progress.put({
    slug,
    completed: existing?.completed ?? false,
    lessonsDone: existing?.lessonsDone ?? 0,
    quizScore: score,
    updatedAt: Date.now(),
  });
}

export async function markLessonProgress(slug: string, lessonsDone: number) {
  const db = getDB();
  const existing = await db.progress.get(slug);
  await db.progress.put({
    slug,
    completed: existing?.completed ?? false,
    lessonsDone: Math.max(lessonsDone, existing?.lessonsDone ?? 0),
    quizScore: existing?.quizScore ?? null,
    updatedAt: Date.now(),
  });
}

export function useTasks() {
  return useLiveQuery(() => getDB().tasks.orderBy("createdAt").reverse().toArray(), [], []);
}

export function useNotes() {
  return useLiveQuery(() => getDB().notes.orderBy("updatedAt").reverse().toArray(), [], []);
}

export function useProjects() {
  return useLiveQuery(() => getDB().projects.orderBy("createdAt").reverse().toArray(), [], []);
}

export function useSetting(key: string, fallback: string) {
  const value = useLiveQuery(() => getDB().settings.get(key), [key]);
  return value?.value ?? fallback;
}

export async function saveSetting(key: string, value: string) {
  await getDB().settings.put({ key, value });
}

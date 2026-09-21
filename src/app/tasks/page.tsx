"use client";

import { useState } from "react";
import { useTasks } from "@/lib/hooks";
import { getDB } from "@/lib/db";
import { getTopic, roadmap } from "@/lib/roadmap";
import { Reveal } from "@/components/Reveal";

export default function TasksPage() {
  const tasks = useTasks();
  const [title, setTitle] = useState("");
  const [topicSlug, setTopicSlug] = useState<string>("");

  async function add() {
    if (!title.trim()) return;
    await getDB().tasks.add({
      title: title.trim(),
      topicSlug: topicSlug || null,
      done: false,
      createdAt: Date.now(),
    });
    setTitle("");
  }

  const open = (tasks ?? []).filter((t) => !t.done);
  const done = (tasks ?? []).filter((t) => t.done);

  return (
    <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
      <Reveal>
        <p className="eyebrow text-[var(--color-accent)]">Stay on the line</p>
        <h1 className="headline mt-3 text-[clamp(2.4rem,6vw,4.5rem)]">Tasks</h1>
        <p className="mt-5 max-w-2xl text-lg text-[var(--color-muted)]">
          Plan your learning sprints. Add practice items or your own goals.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-10 card p-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && add()}
              placeholder="What do you want to accomplish?"
              className="flex-1 rounded-xl bg-[var(--color-paper-soft)] px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[var(--color-ink)]/10"
            />
            <select
              value={topicSlug}
              onChange={(e) => setTopicSlug(e.target.value)}
              className="rounded-xl bg-[var(--color-paper-soft)] px-4 py-3 text-sm outline-none"
            >
              <option value="">No topic</option>
              {roadmap.map((t) => (
                <option key={t.slug} value={t.slug}>{t.title}</option>
              ))}
            </select>
            <button onClick={add} className="rounded-xl bg-[var(--color-ink)] px-6 py-3 text-sm font-medium text-[var(--color-paper)]">
              Add
            </button>
          </div>
        </div>
      </Reveal>

      <div className="mt-10">
        <h2 className="text-sm font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
          Open · {open.length}
        </h2>
        <div className="mt-4 space-y-2">
          {open.length === 0 && <p className="text-sm text-[var(--color-muted)]">Nothing open. Add a task to begin.</p>}
          {open.map((t) => {
            const topic = t.topicSlug ? getTopic(t.topicSlug) : null;
            return (
              <div key={t.id} className="card flex items-center gap-3 p-4">
                <button
                  onClick={() => getDB().tasks.update(t.id!, { done: true })}
                  className="h-5 w-5 shrink-0 rounded-full border-2 border-[var(--color-line)] transition-colors hover:border-[var(--color-ink)]"
                  aria-label="Complete"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm">{t.title}</p>
                  {topic && <p className="text-[11px] text-[var(--color-accent)]">{topic.title}</p>}
                </div>
                <button onClick={() => getDB().tasks.delete(t.id!)} className="text-xs text-[var(--color-muted)] hover:text-red-500">
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {done.length > 0 && (
        <div className="mt-10">
          <h2 className="text-sm font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
            Completed · {done.length}
          </h2>
          <div className="mt-4 space-y-2">
            {done.map((t) => (
              <div key={t.id} className="flex items-center gap-3 rounded-xl bg-[var(--color-paper-soft)] p-4">
                <button
                  onClick={() => getDB().tasks.update(t.id!, { done: false })}
                  className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-500 text-[10px] text-white"
                >
                  ✓
                </button>
                <p className="flex-1 truncate text-sm text-[var(--color-muted)] line-through">{t.title}</p>
                <button onClick={() => getDB().tasks.delete(t.id!)} className="text-xs text-[var(--color-muted)] hover:text-red-500">
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

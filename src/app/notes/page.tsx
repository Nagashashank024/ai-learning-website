"use client";

import { useState } from "react";
import { useNotes } from "@/lib/hooks";
import { getDB } from "@/lib/db";
import { getTopic, roadmap } from "@/lib/roadmap";
import { Reveal } from "@/components/Reveal";

export default function NotesPage() {
  const notes = useNotes();
  const [editing, setEditing] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [topicSlug, setTopicSlug] = useState("");

  async function save() {
    if (!title.trim() && !body.trim()) return;
    if (editing) {
      await getDB().notes.update(editing, { title, body, topicSlug: topicSlug || null, updatedAt: Date.now() });
    } else {
      await getDB().notes.add({ title, body, topicSlug: topicSlug || null, updatedAt: Date.now() });
    }
    reset();
  }

  function reset() {
    setEditing(null);
    setTitle("");
    setBody("");
    setTopicSlug("");
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <Reveal>
        <p className="eyebrow text-[var(--color-accent)]">Capture the insight</p>
        <h1 className="headline mt-3 text-[clamp(2.4rem,6vw,4.5rem)]">Notes</h1>
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <div className="card p-6">
            <h2 className="font-semibold">{editing ? "Edit note" : "New note"}</h2>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title"
              className="mt-4 w-full rounded-xl bg-[var(--color-paper-soft)] px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[var(--color-ink)]/10"
            />
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write your thoughts…"
              rows={8}
              className="mt-3 w-full resize-none rounded-xl bg-[var(--color-paper-soft)] px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[var(--color-ink)]/10"
            />
            <select
              value={topicSlug}
              onChange={(e) => setTopicSlug(e.target.value)}
              className="mt-3 w-full rounded-xl bg-[var(--color-paper-soft)] px-4 py-3 text-sm outline-none"
            >
              <option value="">Link a topic (optional)</option>
              {roadmap.map((t) => (
                <option key={t.slug} value={t.slug}>{t.title}</option>
              ))}
            </select>
            <div className="mt-4 flex gap-2">
              <button onClick={save} className="flex-1 rounded-xl bg-[var(--color-ink)] px-6 py-3 text-sm font-medium text-[var(--color-paper)]">
                {editing ? "Update" : "Save note"}
              </button>
              {editing && (
                <button onClick={reset} className="rounded-xl px-4 py-3 text-sm ring-1 ring-[var(--color-line)]">
                  Cancel
                </button>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="grid gap-4 sm:grid-cols-2">
            {(notes ?? []).length === 0 && (
              <p className="text-sm text-[var(--color-muted)]">No notes yet.</p>
            )}
            {(notes ?? []).map((n) => {
              const topic = n.topicSlug ? getTopic(n.topicSlug) : null;
              return (
                <div key={n.id} className="card flex flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-medium">{n.title || "Untitled"}</h3>
                  </div>
                  {topic && <p className="mt-1 text-[11px] text-[var(--color-accent)]">{topic.title}</p>}
                  <p className="mt-2 flex-1 whitespace-pre-wrap text-sm text-[var(--color-muted)]">{n.body}</p>
                  <div className="mt-4 flex gap-3 text-xs">
                    <button
                      onClick={() => {
                        setEditing(n.id!);
                        setTitle(n.title);
                        setBody(n.body);
                        setTopicSlug(n.topicSlug ?? "");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="link-underline font-medium"
                    >
                      Edit
                    </button>
                    <button onClick={() => getDB().notes.delete(n.id!)} className="text-[var(--color-muted)] hover:text-red-500">
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useProjects } from "@/lib/hooks";
import { getDB, type ProjectRecord } from "@/lib/db";
import { getTopic, roadmap } from "@/lib/roadmap";
import { Reveal } from "@/components/Reveal";

const STATUS: ProjectRecord["status"][] = ["idea", "building", "shipped"];
const STATUS_LABEL: Record<ProjectRecord["status"], string> = {
  idea: "Idea",
  building: "Building",
  shipped: "Shipped",
};
const STATUS_STYLE: Record<ProjectRecord["status"], string> = {
  idea: "bg-sky-50 text-sky-700 ring-sky-100",
  building: "bg-amber-50 text-amber-700 ring-amber-100",
  shipped: "bg-emerald-50 text-emerald-700 ring-emerald-100",
};

export default function ProjectsPage() {
  const projects = useProjects();
  const [title, setTitle] = useState("");
  const [brief, setBrief] = useState("");
  const [topicSlug, setTopicSlug] = useState("");

  async function add() {
    if (!title.trim()) return;
    await getDB().projects.add({
      title: title.trim(),
      brief: brief.trim(),
      topicSlug: topicSlug || null,
      status: "idea",
      steps: [],
      createdAt: Date.now(),
    });
    setTitle("");
    setBrief("");
    setTopicSlug("");
  }

  async function cycleStatus(p: ProjectRecord) {
    const idx = STATUS.indexOf(p.status);
    await getDB().projects.update(p.id!, { status: STATUS[(idx + 1) % STATUS.length] });
  }

  async function toggleStep(p: ProjectRecord, i: number) {
    const steps = p.steps.map((s, si) => (si === i ? { ...s, done: !s.done } : s));
    await getDB().projects.update(p.id!, { steps });
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <Reveal>
        <p className="eyebrow text-[var(--color-accent)]">Build the portfolio</p>
        <h1 className="headline mt-3 text-[clamp(2.4rem,6vw,4.5rem)]">Projects</h1>
        <p className="mt-5 max-w-2xl text-lg text-[var(--color-muted)]">
          Turn topics into shipped work. Add projects from any topic, then track them to done.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-10 card p-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Project title"
              className="flex-1 rounded-xl bg-[var(--color-paper-soft)] px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[var(--color-ink)]/10"
            />
            <input
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              placeholder="Short brief"
              className="flex-1 rounded-xl bg-[var(--color-paper-soft)] px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[var(--color-ink)]/10"
            />
            <select value={topicSlug} onChange={(e) => setTopicSlug(e.target.value)} className="rounded-xl bg-[var(--color-paper-soft)] px-4 py-3 text-sm outline-none">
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

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {(projects ?? []).length === 0 && (
          <p className="text-sm text-[var(--color-muted)]">
            No projects yet. Open a topic and click &ldquo;Add to my projects&rdquo;.
          </p>
        )}
        {(projects ?? []).map((p) => {
          const topic = p.topicSlug ? getTopic(p.topicSlug) : null;
          const doneSteps = p.steps.filter((s) => s.done).length;
          return (
            <div key={p.id} className="card flex flex-col p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em]">{p.title}</h3>
                  {topic && <p className="mt-0.5 text-[11px] text-[var(--color-accent)]">{topic.title}</p>}
                </div>
                <button
                  onClick={() => cycleStatus(p)}
                  className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-medium ring-1 ${STATUS_STYLE[p.status]}`}
                >
                  {STATUS_LABEL[p.status]}
                </button>
              </div>
              {p.brief && <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">{p.brief}</p>}

              {p.steps.length > 0 && (
                <div className="mt-4 space-y-2">
                  {p.steps.map((s, i) => (
                    <button key={i} onClick={() => toggleStep(p, i)} className="flex w-full items-start gap-2.5 text-left">
                      <span className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded border ${s.done ? "border-emerald-500 bg-emerald-500 text-[9px] text-white" : "border-[var(--color-line)]"}`}>
                        {s.done && "✓"}
                      </span>
                      <span className={`text-sm ${s.done ? "text-[var(--color-muted)] line-through" : ""}`}>{s.text}</span>
                    </button>
                  ))}
                  <p className="pt-1 text-[11px] text-[var(--color-muted)]">{doneSteps}/{p.steps.length} steps</p>
                </div>
              )}

              <button onClick={() => getDB().projects.delete(p.id!)} className="mt-4 self-start text-xs text-[var(--color-muted)] hover:text-red-500">
                Delete
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

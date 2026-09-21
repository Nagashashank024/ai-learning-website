"use client";

import Link from "next/link";
import { roadmap } from "@/lib/roadmap";
import { useProgress, useProgressStats, useTasks, useNotes } from "@/lib/hooks";
import { Reveal } from "@/components/Reveal";
import { Badge, levelColor, ProgressBar, ButtonLink } from "@/components/ui";
import { TopicCard } from "@/components/TopicCard";

export default function DashboardPage() {
  const progress = useProgress();
  const stats = useProgressStats();
  const tasks = useTasks();
  const notes = useNotes();

  // recommend the first not-completed topic whose prerequisites are done
  const completedSet = new Set(
    Array.from(progress.values()).filter((r) => r.completed).map((r) => r.slug),
  );
  const nextUp =
    roadmap.find(
      (t) => !completedSet.has(t.slug) && t.prerequisites.every((p) => completedSet.has(p)),
    ) ?? roadmap.find((t) => !completedSet.has(t.slug)) ?? roadmap[0];

  const inProgress = roadmap.filter((t) => {
    const r = progress.get(t.slug);
    return r && !r.completed && (r.lessonsDone > 0 || r.quizScore !== null);
  });

  const openTasks = (tasks ?? []).filter((t) => !t.done);

  return (
    <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <Reveal>
        <p className="eyebrow text-[var(--color-accent)]">Your cockpit</p>
        <h1 className="headline mt-3 text-[clamp(2.4rem,6vw,4.5rem)]">Dashboard</h1>
      </Reveal>

      {/* Stat tiles */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { k: `${stats.percent}%`, v: "Roadmap complete" },
          { k: `${stats.completed}/${stats.total}`, v: "Topics done" },
          { k: stats.avgScore !== null ? `${stats.avgScore}%` : "—", v: "Avg quiz score" },
          { k: `${openTasks.length}`, v: "Open tasks" },
        ].map((s, i) => (
          <Reveal key={s.v} delay={i * 0.05}>
            <div className="card p-6">
              <div className="text-3xl font-semibold tabular-nums tracking-[-0.03em]">{s.k}</div>
              <div className="mt-2 text-xs uppercase tracking-[0.14em] text-[var(--color-muted)]">{s.v}</div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-6">
        <Reveal>
          <div className="card p-6">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">Overall progress</span>
              <span className="tabular-nums text-[var(--color-muted)]">{stats.percent}%</span>
            </div>
            <div className="mt-3"><ProgressBar value={stats.percent} /></div>
          </div>
        </Reveal>
      </div>

      {/* Next up */}
      <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <div className="card relative overflow-hidden p-8">
            <div className="absolute inset-0 grid-lines opacity-40" />
            <div className="relative">
              <p className="eyebrow text-[var(--color-accent)]">Recommended next</p>
              <div className="mt-4 flex items-center gap-3">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[var(--color-ink)] text-2xl text-[var(--color-paper)]">
                  {nextUp.icon}
                </span>
                <div>
                  <h2 className="text-2xl font-semibold tracking-[-0.02em]">{nextUp.title}</h2>
                  <div className="mt-1.5 flex items-center gap-2">
                    <Badge className={levelColor(nextUp.level)}>{nextUp.level}</Badge>
                    <span className="text-xs text-[var(--color-muted)]">{nextUp.duration}</span>
                  </div>
                </div>
              </div>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-[var(--color-muted)]">
                {nextUp.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href={`/topic/${nextUp.slug}`}>Start topic →</ButtonLink>
                <ButtonLink href={`/tutor?topic=${nextUp.slug}`} variant="outline">Ask the AI Tutor</ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="card flex h-full flex-col p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Open tasks</h3>
              <Link href="/tasks" className="link-underline text-xs font-medium">All tasks</Link>
            </div>
            <div className="mt-4 flex-1 space-y-2">
              {openTasks.length === 0 && (
                <p className="text-sm text-[var(--color-muted)]">No open tasks. Add one to plan your week.</p>
              )}
              {openTasks.slice(0, 5).map((t) => (
                <div key={t.id} className="flex items-center gap-3 rounded-lg bg-[var(--color-paper-soft)] px-3 py-2.5">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--color-accent)]" />
                  <span className="truncate text-sm">{t.title}</span>
                </div>
              ))}
            </div>
            <ButtonLink href="/tasks" variant="ghost" className="mt-4 justify-center">Manage tasks</ButtonLink>
          </div>
        </Reveal>
      </div>

      {/* Continue */}
      {inProgress.length > 0 && (
        <div className="mt-14">
          <Reveal>
            <h2 className="text-xl font-semibold tracking-[-0.02em]">Continue learning</h2>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {inProgress.slice(0, 4).map((t, i) => (
              <TopicCard key={t.slug} topic={t} index={i} />
            ))}
          </div>
        </div>
      )}

      {/* Recent notes */}
      <div className="mt-14">
        <Reveal>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold tracking-[-0.02em]">Recent notes</h2>
            <Link href="/notes" className="link-underline text-xs font-medium">All notes</Link>
          </div>
        </Reveal>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(notes ?? []).length === 0 && (
            <p className="text-sm text-[var(--color-muted)]">No notes yet. Capture ideas as you learn.</p>
          )}
          {(notes ?? []).slice(0, 3).map((n) => (
            <div key={n.id} className="card p-5">
              <h3 className="font-medium">{n.title || "Untitled"}</h3>
              <p className="mt-2 line-clamp-3 text-sm text-[var(--color-muted)]">{n.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

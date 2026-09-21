"use client";

import Link from "next/link";
import { roadmap, categories } from "@/lib/roadmap";
import { useProgress, useProgressStats } from "@/lib/hooks";
import { Reveal } from "@/components/Reveal";
import { ProgressBar, Badge, levelColor } from "@/components/ui";

export default function ProgressPage() {
  const progress = useProgress();
  const stats = useProgressStats();

  const byCategory = categories.map((c) => {
    const topics = roadmap.filter((t) => t.category === c.name);
    const done = topics.filter((t) => progress.get(t.slug)?.completed).length;
    return { name: c.name, total: topics.length, done, pct: Math.round((done / topics.length) * 100) };
  });

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <Reveal>
        <p className="eyebrow text-[var(--color-accent)]">Your telemetry</p>
        <h1 className="headline mt-3 text-[clamp(2.4rem,6vw,4.5rem)]">Progress</h1>
      </Reveal>

      {/* Hero ring */}
      <Reveal delay={0.1}>
        <div className="mt-10 grid gap-6 md:grid-cols-[auto_1fr]">
          <div className="card grid place-items-center p-8">
            <div className="relative grid h-44 w-44 place-items-center">
              <svg className="absolute inset-0 -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="44" fill="none" stroke="var(--color-paper-soft)" strokeWidth="8" />
                <circle
                  cx="50" cy="50" r="44" fill="none"
                  stroke="var(--color-accent)" strokeWidth="8" strokeLinecap="round"
                  strokeDasharray={`${(stats.percent / 100) * 276.46} 276.46`}
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="text-center">
                <div className="text-4xl font-semibold tabular-nums">{stats.percent}%</div>
                <div className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">complete</div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { k: `${stats.completed}/${stats.total}`, v: "Topics completed" },
              { k: stats.avgScore !== null ? `${stats.avgScore}%` : "—", v: "Average quiz score" },
              { k: `${roadmap.length - stats.completed}`, v: "Topics remaining" },
            ].map((s) => (
              <div key={s.v} className="card flex flex-col justify-center p-6">
                <div className="text-3xl font-semibold tabular-nums">{s.k}</div>
                <div className="mt-2 text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* By category */}
      <div className="mt-12">
        <Reveal>
          <h2 className="text-xl font-semibold tracking-[-0.02em]">By discipline</h2>
        </Reveal>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {byCategory.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.04}>
              <div className="card p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">{c.name}</h3>
                  <span className="text-xs tabular-nums text-[var(--color-muted)]">{c.done}/{c.total}</span>
                </div>
                <div className="mt-3"><ProgressBar value={c.pct} /></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Full list */}
      <div className="mt-12">
        <Reveal>
          <h2 className="text-xl font-semibold tracking-[-0.02em]">All topics</h2>
        </Reveal>
        <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--color-line)] bg-white">
          {roadmap.map((t, i) => {
            const r = progress.get(t.slug);
            return (
              <Link
                key={t.slug}
                href={`/topic/${t.slug}`}
                className={`flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-[var(--color-paper-soft)] ${i !== 0 ? "border-t border-[var(--color-line)]" : ""}`}
              >
                <span className="w-6 text-xs tabular-nums text-[var(--color-muted)]">{String(t.order).padStart(2, "0")}</span>
                <span className="text-lg">{t.icon}</span>
                <span className="flex-1 truncate text-sm font-medium">{t.title}</span>
                <Badge className={`${levelColor(t.level)} hidden sm:inline-flex`}>{t.level}</Badge>
                {r?.quizScore != null && (
                  <span className="hidden text-xs tabular-nums text-[var(--color-muted)] sm:inline">Quiz {r.quizScore}%</span>
                )}
                <span className={`grid h-6 w-6 place-items-center rounded-full text-[10px] ${r?.completed ? "bg-emerald-500 text-white" : "bg-[var(--color-paper-soft)] text-[var(--color-muted)]"}`}>
                  {r?.completed ? "✓" : "·"}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { roadmap, categories } from "@/lib/roadmap";
import { useProgress, useProgressStats } from "@/lib/hooks";
import { Badge, levelColor, ProgressBar } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export default function RoadmapPage() {
  const [filter, setFilter] = useState<string>("All");
  const progress = useProgress();
  const stats = useProgressStats();

  const filtered = filter === "All" ? roadmap : roadmap.filter((t) => t.category === filter);

  return (
    <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <Reveal>
        <p className="eyebrow text-[var(--color-accent)]">The Learning Line</p>
        <h1 className="headline mt-3 text-[clamp(2.4rem,6vw,4.5rem)]">Complete roadmap</h1>
        <p className="mt-5 max-w-2xl text-lg text-[var(--color-muted)]">
          26 topics on one continuous line. Click any topic to open its lessons, examples,
          practice, quiz, project and AI Tutor.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-3 rounded-full bg-white px-5 py-2.5 ring-1 ring-[var(--color-line)]">
            <span className="text-sm font-medium tabular-nums">{stats.completed}/{stats.total}</span>
            <span className="text-xs text-[var(--color-muted)]">completed</span>
            <div className="h-4 w-px bg-[var(--color-line)]" />
            <span className="text-sm font-medium tabular-nums text-[var(--color-accent)]">{stats.percent}%</span>
          </div>
        </div>
      </Reveal>

      {/* Filter */}
      <div className="mt-8 flex flex-wrap gap-2">
        {["All", ...categories.map((c) => c.name)].map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`rounded-full px-4 py-2 text-[13px] font-medium transition-all ${
              filter === c
                ? "bg-[var(--color-ink)] text-[var(--color-paper)]"
                : "bg-white text-[var(--color-muted)] ring-1 ring-[var(--color-line)] hover:text-[var(--color-ink)]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Timeline */}
      <div className="relative mt-14">
        <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-[var(--color-accent)] via-[var(--color-line)] to-transparent sm:left-[23px]" />
        <div className="space-y-4">
          {filtered.map((topic, i) => {
            const record = progress.get(topic.slug);
            const done = record?.completed;
            const lessonPct = record ? Math.round((record.lessonsDone / topic.lessons.length) * 100) : 0;
            return (
              <motion.div
                key={topic.slug}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: (i % 6) * 0.04 }}
                className="relative pl-14 sm:pl-16"
              >
                <div
                  className={`absolute left-0 top-5 grid h-10 w-10 place-items-center rounded-full text-sm font-semibold sm:h-12 sm:w-12 ${
                    done
                      ? "bg-emerald-500 text-white"
                      : "bg-white text-[var(--color-ink)] ring-1 ring-[var(--color-line)]"
                  }`}
                >
                  {done ? "✓" : String(topic.order).padStart(2, "0")}
                </div>
                <Link href={`/topic/${topic.slug}`} className="group block">
                  <div className="card card-hover p-5 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5">
                          <span className="text-lg">{topic.icon}</span>
                          <h3 className="text-lg font-semibold tracking-[-0.02em]">{topic.title}</h3>
                        </div>
                        <p className="mt-1.5 text-sm text-[var(--color-muted)]">{topic.tagline}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge className={levelColor(topic.level)}>{topic.level}</Badge>
                        <span className="text-[11px] text-[var(--color-muted)]">{topic.duration}</span>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-4">
                      <div className="flex-1"><ProgressBar value={done ? 100 : lessonPct} /></div>
                      <span className="text-xs font-medium text-[var(--color-muted)] opacity-0 transition-opacity group-hover:opacity-100">
                        Open →
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

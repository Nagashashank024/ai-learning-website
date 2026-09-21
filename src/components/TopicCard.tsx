"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Topic } from "@/lib/types";
import { Badge, levelColor, ProgressBar } from "./ui";
import { useProgress } from "@/lib/hooks";

export function TopicCard({ topic, index = 0 }: { topic: Topic; index?: number }) {
  const progress = useProgress();
  const record = progress.get(topic.slug);
  const done = record?.completed;
  const lessonPct = record ? Math.round((record.lessonsDone / topic.lessons.length) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link href={`/topic/${topic.slug}`} className="group block h-full">
        <div className="card card-hover flex h-full flex-col p-6">
          <div className="flex items-start justify-between">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--color-paper-soft)] text-lg">
              {topic.icon}
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-medium tabular-nums text-[var(--color-muted)]">
                {String(topic.order).padStart(2, "0")}
              </span>
              {done && (
                <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-500 text-[10px] text-white">
                  ✓
                </span>
              )}
            </div>
          </div>

          <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em]">{topic.title}</h3>
          <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[var(--color-muted)]">
            {topic.tagline}
          </p>

          <div className="mt-5 flex items-center gap-2">
            <Badge className={levelColor(topic.level)}>{topic.level}</Badge>
            <span className="text-[11px] text-[var(--color-muted)]">{topic.duration}</span>
          </div>

          {record && (record.lessonsDone > 0 || done) && (
            <div className="mt-4">
              <ProgressBar value={done ? 100 : lessonPct} />
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}

"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AITutor } from "@/components/AITutor";
import { roadmap, getTopic } from "@/lib/roadmap";
import { Reveal } from "@/components/Reveal";

function TutorInner() {
  const params = useSearchParams();
  const initial = params.get("topic");
  const [topicSlug, setTopicSlug] = useState<string | null>(
    initial && getTopic(initial) ? initial : null,
  );

  return (
    <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <Reveal>
        <p className="eyebrow text-[var(--color-accent)]">Your co-pilot</p>
        <h1 className="headline mt-3 text-[clamp(2.4rem,6vw,4.5rem)]">AI Tutor</h1>
        <p className="mt-5 max-w-2xl text-lg text-[var(--color-muted)]">
          A mentor that adapts to your topic and level. Explain, generate code, debug, quiz,
          and plan what to learn next. Keys stay safely on the backend.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-[280px_1fr]">
        <Reveal>
          <div className="card p-4">
            <p className="px-2 pb-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
              Context topic
            </p>
            <button
              onClick={() => setTopicSlug(null)}
              className={`mb-1 w-full rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                topicSlug === null ? "bg-[var(--color-ink)] text-[var(--color-paper)]" : "hover:bg-[var(--color-paper-soft)]"
              }`}
            >
              General (whole roadmap)
            </button>
            <div className="max-h-[520px] space-y-1 overflow-y-auto">
              {roadmap.map((t) => (
                <button
                  key={t.slug}
                  onClick={() => setTopicSlug(t.slug)}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                    topicSlug === t.slug ? "bg-[var(--color-ink)] text-[var(--color-paper)]" : "hover:bg-[var(--color-paper-soft)]"
                  }`}
                >
                  <span className="text-[11px] tabular-nums opacity-60">{String(t.order).padStart(2, "0")}</span>
                  <span className="truncate">{t.title}</span>
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="h-[70vh] min-h-[560px]">
            <AITutor topicSlug={topicSlug} />
          </div>
        </Reveal>
      </div>
    </div>
  );
}

export default function TutorPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">Loading…</div>}>
      <TutorInner />
    </Suspense>
  );
}

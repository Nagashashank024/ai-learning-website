"use client";

import { useState } from "react";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { getTopic, nextTopic, prevTopic, topicsBySlug } from "@/lib/roadmap";
import { useProgress, setCompleted, markLessonProgress } from "@/lib/hooks";
import { getDB } from "@/lib/db";
import { Badge, levelColor } from "@/components/ui";
import { Quiz } from "@/components/Quiz";
import { AITutor } from "@/components/AITutor";

const TABS = ["Overview", "Lessons", "Examples", "Practice", "Quiz", "Project", "AI Tutor"] as const;
type Tab = (typeof TABS)[number];

export default function TopicPage() {
  const params = useParams<{ slug: string }>();
  const topic = getTopic(params.slug);
  const [tab, setTab] = useState<Tab>("Overview");
  const [openLesson, setOpenLesson] = useState<number | null>(0);
  const [toast, setToast] = useState<string | null>(null);
  const progress = useProgress();

  if (!topic) return notFound();

  const record = progress.get(topic.slug);
  const done = record?.completed;
  const prev = prevTopic(topic.slug);
  const next = nextTopic(topic.slug);

  function flash(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  }

  async function addProject() {
    if (!topic) return;
    await getDB().projects.add({
      title: topic.project.title,
      brief: topic.project.brief,
      topicSlug: topic.slug,
      status: "idea",
      steps: topic.project.steps.map((s) => ({ text: s, done: false })),
      createdAt: Date.now(),
    });
    flash("Project added to your workspace.");
  }

  async function addPractice(text: string) {
    if (!topic) return;
    await getDB().tasks.add({ title: text, topicSlug: topic.slug, done: false, createdAt: Date.now() });
    flash("Added to tasks.");
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-[var(--color-muted)]">
        <Link href="/roadmap" className="link-underline">Roadmap</Link>
        <span>/</span>
        <span>{topic.category}</span>
      </div>

      {/* Header */}
      <div className="mt-6 flex flex-wrap items-start justify-between gap-6">
        <div>
          <div className="flex items-center gap-4">
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-[var(--color-ink)] text-3xl text-[var(--color-paper)]">
              {topic.icon}
            </span>
            <div>
              <p className="text-xs font-medium tabular-nums text-[var(--color-muted)]">
                TOPIC {String(topic.order).padStart(2, "0")} / 26
              </p>
              <h1 className="headline mt-1 text-[clamp(2rem,5vw,3.5rem)]">{topic.title}</h1>
            </div>
          </div>
          <p className="mt-4 max-w-2xl text-lg text-[var(--color-charcoal)]">{topic.tagline}</p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Badge className={levelColor(topic.level)}>{topic.level}</Badge>
            <Badge className="bg-[var(--color-paper-soft)] text-[var(--color-charcoal)] ring-[var(--color-line)]">
              {topic.category}
            </Badge>
            <span className="text-xs text-[var(--color-muted)]">⏱ {topic.duration}</span>
          </div>
        </div>

        <button
          onClick={() => {
            setCompleted(topic.slug, !done);
            flash(!done ? "Marked complete! 🎉" : "Marked incomplete.");
          }}
          className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all ${
            done
              ? "bg-emerald-500 text-white hover:bg-emerald-600"
              : "bg-[var(--color-ink)] text-[var(--color-paper)] hover:bg-[var(--color-charcoal)]"
          }`}
        >
          {done ? "✓ Completed" : "Mark complete"}
        </button>
      </div>

      {/* Prerequisites */}
      {topic.prerequisites.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center gap-2 rounded-xl bg-[var(--color-paper-soft)] px-4 py-3">
          <span className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">Prerequisites</span>
          {topic.prerequisites.map((p) => {
            const pre = topicsBySlug[p];
            const preDone = progress.get(p)?.completed;
            return (
              <Link
                key={p}
                href={`/topic/${p}`}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ring-1 transition-colors ${
                  preDone ? "bg-emerald-50 text-emerald-700 ring-emerald-100" : "bg-white ring-[var(--color-line)] hover:ring-[var(--color-charcoal)]"
                }`}
              >
                {preDone && "✓"} {pre?.title ?? p}
              </Link>
            );
          })}
        </div>
      )}

      {/* Tabs */}
      <div className="sticky top-[65px] z-30 -mx-5 mt-8 border-b border-[var(--color-line)] bg-[var(--color-paper)]/90 px-5 backdrop-blur sm:mx-0 sm:px-0">
        <div className="flex gap-1 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`relative shrink-0 px-4 py-3 text-sm font-medium transition-colors ${
                tab === t ? "text-[var(--color-ink)]" : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
              }`}
            >
              {t}
              {tab === t && (
                <motion.span layoutId="topic-tab" className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-[var(--color-accent)]" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="mt-8 min-h-[40vh]">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            {tab === "Overview" && (
              <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
                <div className="card p-8">
                  <h2 className="text-xl font-semibold">About this topic</h2>
                  <p className="mt-4 leading-relaxed text-[var(--color-charcoal)]">{topic.description}</p>
                  <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {[
                      { k: topic.lessons.length, v: "Lessons" },
                      { k: topic.examples.length, v: "Examples" },
                      { k: topic.practice.length, v: "Practice" },
                      { k: topic.quiz.length, v: "Quiz Qs" },
                    ].map((s) => (
                      <div key={s.v} className="rounded-xl bg-[var(--color-paper-soft)] p-4 text-center">
                        <div className="text-2xl font-semibold tabular-nums">{s.k}</div>
                        <div className="mt-1 text-[11px] uppercase tracking-[0.1em] text-[var(--color-muted)]">{s.v}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="card flex flex-col p-8">
                  <h2 className="text-xl font-semibold">What you&apos;ll build</h2>
                  <p className="mt-3 font-medium text-[var(--color-accent)]">{topic.project.title}</p>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-muted)]">{topic.project.brief}</p>
                  <button onClick={() => setTab("AI Tutor")} className="mt-6 rounded-full bg-[var(--color-ink)] px-5 py-2.5 text-sm font-medium text-[var(--color-paper)]">
                    Ask the AI Tutor →
                  </button>
                </div>
              </div>
            )}

            {tab === "Lessons" && (
              <div className="space-y-3">
                {topic.lessons.map((lesson, i) => (
                  <div key={i} className="card overflow-hidden">
                    <button
                      onClick={() => {
                        setOpenLesson(openLesson === i ? null : i);
                        markLessonProgress(topic.slug, i + 1);
                      }}
                      className="flex w-full items-center justify-between px-6 py-5 text-left"
                    >
                      <span className="flex items-center gap-4">
                        <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--color-paper-soft)] text-sm font-semibold">
                          {i + 1}
                        </span>
                        <span className="font-medium">{lesson.title}</span>
                      </span>
                      <span className={`text-[var(--color-muted)] transition-transform ${openLesson === i ? "rotate-180" : ""}`}>⌄</span>
                    </button>
                    <AnimatePresence>
                      {openLesson === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6">
                            <p className="leading-relaxed text-[var(--color-charcoal)]">{lesson.body}</p>
                            <div className="mt-4 flex flex-wrap gap-2">
                              {lesson.keyPoints.map((kp) => (
                                <span key={kp} className="rounded-full bg-[var(--color-paper-soft)] px-3 py-1.5 text-xs font-medium text-[var(--color-charcoal)]">
                                  {kp}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            )}

            {tab === "Examples" && (
              <div className="space-y-4">
                {topic.examples.map((ex, i) => (
                  <div key={i} className="card overflow-hidden p-6">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold">{ex.title}</h3>
                      {ex.language && (
                        <span className="rounded-full bg-[var(--color-paper-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--color-muted)]">
                          {ex.language}
                        </span>
                      )}
                    </div>
                    {ex.code && (
                      <pre className="mt-4 overflow-x-auto rounded-xl bg-[var(--color-ink)] p-4 text-[13px] leading-relaxed text-[#f2f1ec]">
                        <code>{ex.code}</code>
                      </pre>
                    )}
                    <p className="mt-3 text-sm text-[var(--color-muted)]">{ex.note}</p>
                  </div>
                ))}
              </div>
            )}

            {tab === "Practice" && (
              <div className="space-y-3">
                {topic.practice.map((p, i) => (
                  <div key={i} className="card flex items-center justify-between gap-4 p-5">
                    <span className="flex items-start gap-3 text-sm">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--color-paper-soft)] text-[11px] font-semibold">{i + 1}</span>
                      {p}
                    </span>
                    <button onClick={() => addPractice(p)} className="shrink-0 rounded-full px-4 py-2 text-xs font-medium ring-1 ring-[var(--color-line)] transition-colors hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)]">
                      + Task
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => setTab("AI Tutor")}
                  className="mt-2 rounded-full bg-[var(--color-paper-soft)] px-5 py-2.5 text-sm font-medium hover:bg-[var(--color-line)]"
                >
                  Need more? Ask the AI Tutor for practice →
                </button>
              </div>
            )}

            {tab === "Quiz" && <Quiz slug={topic.slug} questions={topic.quiz} />}

            {tab === "Project" && (
              <div className="card p-8">
                <p className="eyebrow text-[var(--color-accent)]">Capstone project</p>
                <h2 className="mt-3 text-2xl font-semibold">{topic.project.title}</h2>
                <p className="mt-3 max-w-2xl leading-relaxed text-[var(--color-charcoal)]">{topic.project.brief}</p>
                <ol className="mt-6 space-y-3">
                  {topic.project.steps.map((s, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--color-ink)] text-[11px] font-semibold text-[var(--color-paper)]">{i + 1}</span>
                      <span className="text-sm leading-relaxed">{s}</span>
                    </li>
                  ))}
                </ol>
                <button onClick={addProject} className="mt-8 rounded-full bg-[var(--color-ink)] px-6 py-3 text-sm font-medium text-[var(--color-paper)]">
                  + Add to my projects
                </button>
              </div>
            )}

            {tab === "AI Tutor" && (
              <div className="h-[72vh] min-h-[560px]">
                <AITutor topicSlug={topic.slug} />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Prev / Next */}
      <div className="mt-12 grid gap-4 border-t border-[var(--color-line)] pt-8 sm:grid-cols-2">
        {prev ? (
          <Link href={`/topic/${prev.slug}`} className="card card-hover p-5">
            <span className="text-xs text-[var(--color-muted)]">← Previous</span>
            <p className="mt-1 font-medium">{prev.icon} {prev.title}</p>
          </Link>
        ) : <div />}
        {next ? (
          <Link href={`/topic/${next.slug}`} className="card card-hover p-5 text-right">
            <span className="text-xs text-[var(--color-muted)]">Next →</span>
            <p className="mt-1 font-medium">{next.title} {next.icon}</p>
          </Link>
        ) : <div />}
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[var(--color-ink)] px-5 py-3 text-sm font-medium text-[var(--color-paper)] shadow-lg"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

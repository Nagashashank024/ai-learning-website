"use client";

import { motion } from "framer-motion";
import { Hero3D } from "@/components/three/Hero3D";
import { Reveal } from "@/components/Reveal";
import { ButtonLink } from "@/components/ui";
import { TopicCard } from "@/components/TopicCard";
import { roadmap, categories } from "@/lib/roadmap";
import { useProgressStats } from "@/lib/hooks";
import Link from "next/link";

export default function HomePage() {
  const stats = useProgressStats();
  const featured = roadmap.slice(0, 4);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-lines opacity-60" />
        <Hero3D />
        <div className="relative mx-auto max-w-7xl px-5 pb-24 pt-20 sm:px-8 sm:pt-28">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow text-[var(--color-accent)]"
          >
            The AI-Powered Learning Line
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="headline mt-5 max-w-4xl text-[clamp(2.6rem,8vw,6.5rem)]"
          >
            Master AI.
            <br />
            <span className="text-[var(--color-muted)]">From first line</span>
            <br />
            to full throttle.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-[var(--color-charcoal)]"
          >
            One precise racing line through 26 topics — computer basics to production AI.
            Lessons, quizzes, projects and an integrated AI Tutor that adapts to your level.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <ButtonLink href="/roadmap">Explore the roadmap →</ButtonLink>
            <ButtonLink href="/tutor" variant="outline">Meet the AI Tutor</ButtonLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-16 flex flex-wrap gap-x-12 gap-y-6"
          >
            {[
              { k: "26", v: "Topics" },
              { k: "6", v: "Disciplines" },
              { k: `${stats.percent}%`, v: "Your progress" },
              { k: "100%", v: "Local-first" },
            ].map((s) => (
              <div key={s.v}>
                <div className="text-3xl font-semibold tracking-[-0.03em] tabular-nums">{s.k}</div>
                <div className="mt-1 text-xs uppercase tracking-[0.15em] text-[var(--color-muted)]">{s.v}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="border-y border-[var(--color-line)] bg-white py-5">
        <div className="flex overflow-hidden">
          <div className="marquee flex shrink-0 items-center gap-8 whitespace-nowrap pr-8">
            {[...roadmap, ...roadmap].map((t, i) => (
              <span key={i} className="flex items-center gap-8 text-sm font-medium text-[var(--color-muted)]">
                <span className="text-[var(--color-accent)]">{t.icon}</span>
                {t.title}
                <span className="text-[var(--color-line)]">/</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Reveal>
          <p className="eyebrow text-[var(--color-muted)]">Built for momentum</p>
          <h2 className="headline mt-3 max-w-3xl text-[clamp(2rem,5vw,3.5rem)]">
            Everything you need on a single, elegant track.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[
            {
              t: "Structured mastery",
              d: "Every topic ships with a description, prerequisites, lessons, worked examples, practice, a quiz and a real project.",
              i: "◧",
            },
            {
              t: "An AI Tutor that adapts",
              d: "Explain simply or deeply, generate & debug code, quiz you, suggest projects, and tell you exactly what to learn next.",
              i: "✦",
            },
            {
              t: "Local-first & private",
              d: "Progress, notes, tasks and projects live on your device via IndexedDB. Your AI keys stay on the backend.",
              i: "⛨",
            },
          ].map((f, i) => (
            <Reveal key={f.t} delay={i * 0.08}>
              <div className="card card-hover h-full p-8">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[var(--color-ink)] text-lg text-[var(--color-paper)]">
                  {f.i}
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em]">{f.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">{f.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="border-t border-[var(--color-line)] bg-[var(--color-paper-soft)]">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-[var(--color-muted)]">Six disciplines</p>
                <h2 className="headline mt-3 text-[clamp(2rem,5vw,3.5rem)]">The full curriculum.</h2>
              </div>
              <Link href="/roadmap" className="link-underline text-sm font-medium">
                View complete roadmap →
              </Link>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c, i) => {
              const count = roadmap.filter((t) => t.category === c.name).length;
              return (
                <Reveal key={c.name} delay={i * 0.05}>
                  <div className="card h-full p-7">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold tracking-[-0.02em]">{c.name}</h3>
                      <span className="text-xs tabular-nums text-[var(--color-muted)]">{count} topics</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">{c.blurb}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED TOPICS */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Reveal>
          <p className="eyebrow text-[var(--color-muted)]">Start here</p>
          <h2 className="headline mt-3 text-[clamp(2rem,5vw,3.5rem)]">Your first four turns.</h2>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((t, i) => (
            <TopicCard key={t.slug} topic={t} index={i} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-[var(--color-ink)] px-8 py-16 text-[var(--color-paper)] sm:px-16 sm:py-24">
            <div className="absolute inset-0 grid-lines opacity-10" />
            <div className="relative">
              <h2 className="headline max-w-3xl text-[clamp(2rem,6vw,4rem)]">
                Take the first turn today.
              </h2>
              <p className="mt-5 max-w-xl text-base text-[var(--color-line)]">
                Open your dashboard, pick a topic, and let the AI Tutor set your pace.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--color-paper)] px-6 py-3 text-sm font-medium text-[var(--color-ink)] transition-transform hover:-translate-y-0.5"
                >
                  Open dashboard →
                </Link>
                <Link
                  href="/roadmap"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-[var(--color-paper)] ring-1 ring-white/25 transition-colors hover:bg-white/10"
                >
                  Browse roadmap
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

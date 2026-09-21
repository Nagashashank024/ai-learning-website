"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { QuizQuestion } from "@/lib/types";
import { recordQuiz } from "@/lib/hooks";

export function Quiz({ slug, questions }: { slug: string; questions: QuizQuestion[] }) {
  const [answers, setAnswers] = useState<(number | null)[]>(questions.map(() => null));
  const [submitted, setSubmitted] = useState(false);

  const score = answers.reduce<number>(
    (acc, a, i) => (a === questions[i].answer ? acc + 1 : acc),
    0,
  );
  const percent = Math.round((score / questions.length) * 100);

  function submit() {
    setSubmitted(true);
    recordQuiz(slug, percent);
  }

  function reset() {
    setAnswers(questions.map(() => null));
    setSubmitted(false);
  }

  return (
    <div className="space-y-6">
      {questions.map((q, qi) => (
        <div key={qi} className="card p-6">
          <p className="font-medium">
            <span className="mr-2 text-[var(--color-muted)]">{qi + 1}.</span>
            {q.question}
          </p>
          <div className="mt-4 grid gap-2">
            {q.options.map((opt, oi) => {
              const selected = answers[qi] === oi;
              const isCorrect = q.answer === oi;
              let cls =
                "flex items-center gap-3 rounded-xl border px-4 py-3 text-sm text-left transition-all ";
              if (submitted) {
                if (isCorrect) cls += "border-emerald-300 bg-emerald-50";
                else if (selected) cls += "border-red-300 bg-red-50";
                else cls += "border-[var(--color-line)]";
              } else {
                cls += selected
                  ? "border-[var(--color-ink)] bg-[var(--color-paper-soft)]"
                  : "border-[var(--color-line)] hover:border-[var(--color-charcoal)]";
              }
              return (
                <button
                  key={oi}
                  disabled={submitted}
                  onClick={() => {
                    const next = [...answers];
                    next[qi] = oi;
                    setAnswers(next);
                  }}
                  className={cls}
                >
                  <span
                    className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-semibold ${
                      selected ? "bg-[var(--color-ink)] text-[var(--color-paper)]" : "bg-[var(--color-paper-soft)]"
                    }`}
                  >
                    {String.fromCharCode(65 + oi)}
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>
          {submitted && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-3 text-sm text-[var(--color-muted)]"
            >
              <span className="font-medium text-[var(--color-ink)]">Why: </span>
              {q.explanation}
            </motion.p>
          )}
        </div>
      ))}

      {!submitted ? (
        <button
          onClick={submit}
          disabled={answers.some((a) => a === null)}
          className="rounded-full bg-[var(--color-ink)] px-6 py-3 text-sm font-medium text-[var(--color-paper)] transition-opacity disabled:opacity-40"
        >
          Submit answers
        </button>
      ) : (
        <div className="flex items-center gap-4 rounded-2xl bg-[var(--color-ink)] px-6 py-5 text-[var(--color-paper)]">
          <div className="text-3xl font-semibold tabular-nums">{percent}%</div>
          <div className="text-sm">
            <p className="font-medium">You scored {score} / {questions.length}</p>
            <p className="text-[var(--color-line)]">
              {percent >= 80 ? "Excellent — topic mastered." : percent >= 50 ? "Good start — review the misses." : "Revisit the lessons and try again."}
            </p>
          </div>
          <button onClick={reset} className="ml-auto rounded-full bg-white/15 px-4 py-2 text-xs font-medium hover:bg-white/25">
            Retry
          </button>
        </div>
      )}
    </div>
  );
}

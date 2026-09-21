"use client";

import { useEffect, useRef, useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { getDB } from "@/lib/db";
import { getTopic } from "@/lib/roadmap";
import { MODE_LABELS } from "@/lib/prompts";
import type { AITutorMode } from "@/lib/types";
import { Markdown } from "./Markdown";

const MODES: AITutorMode[] = [
  "explain-simple",
  "explain-deep",
  "examples",
  "generate-code",
  "debug-code",
  "quiz",
  "practice",
  "summary",
  "project-ideas",
  "next",
];

const MODE_PROMPTS: Record<AITutorMode, string> = {
  "explain-simple": "Explain this topic simply.",
  "explain-deep": "Explain this topic deeply, with the underlying mechanics.",
  examples: "Show me some clear examples for this topic.",
  "generate-code": "Generate example code for this topic.",
  "debug-code": "Here is my code — please help me debug it:\n\n```\n\n```",
  quiz: "Quiz me on this topic.",
  practice: "Give me practice problems for this topic.",
  summary: "Summarize this topic into key points.",
  "project-ideas": "Suggest project ideas for this topic.",
  next: "What should I learn next after this topic?",
};

export function AITutor({ topicSlug }: { topicSlug?: string | null }) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [provider, setProvider] = useState("demo");
  const scrollRef = useRef<HTMLDivElement>(null);
  const topic = topicSlug ? getTopic(topicSlug) : undefined;

  const level = useLiveQuery(() => getDB().settings.get("level"), [])?.value ?? "Beginner";
  const preferredProvider = useLiveQuery(() => getDB().settings.get("provider"), [])?.value ?? "auto";

  const messages = useLiveQuery(
    () =>
      getDB()
        .chats.where("topicSlug")
        .equals(topicSlug ?? "__global__")
        .sortBy("createdAt"),
    [topicSlug],
    [],
  );

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function send(text: string, mode?: AITutorMode) {
    const content = text.trim();
    if (!content || loading) return;
    const db = getDB();
    const key = topicSlug ?? "__global__";
    await db.chats.add({ topicSlug: key, role: "user", content, createdAt: Date.now() });
    setInput("");
    setLoading(true);

    const history = await db.chats.where("topicSlug").equals(key).sortBy("createdAt");
    const payload = {
      messages: history.slice(-12).map((m) => ({ role: m.role, content: m.content })),
      topicSlug: topicSlug ?? null,
      level,
      mode: mode ?? null,
      provider: preferredProvider === "auto" ? null : preferredProvider,
    };

    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      setProvider(data.provider ?? "demo");
      await db.chats.add({
        topicSlug: key,
        role: "assistant",
        content: data.reply ?? "Sorry, no response.",
        createdAt: Date.now(),
      });
    } catch {
      await db.chats.add({
        topicSlug: key,
        role: "assistant",
        content: "> Network error reaching the tutor. Please try again.",
        createdAt: Date.now(),
      });
    } finally {
      setLoading(false);
    }
  }

  async function clearChat() {
    const db = getDB();
    const key = topicSlug ?? "__global__";
    const ids = await db.chats.where("topicSlug").equals(key).primaryKeys();
    await db.chats.bulkDelete(ids);
  }

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--color-line)] bg-white">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[var(--color-line)] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--color-ink)] text-sm text-[var(--color-paper)]">✦</span>
          <div>
            <p className="text-sm font-semibold leading-tight">APEX Tutor</p>
            <p className="text-[11px] text-[var(--color-muted)]">
              {topic ? topic.title : "General"} · {level} · {provider}
            </p>
          </div>
        </div>
        <button onClick={clearChat} className="text-[11px] font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)]">
          Clear
        </button>
      </div>

      {/* Mode chips */}
      <div className="flex gap-1.5 overflow-x-auto border-b border-[var(--color-line)] px-4 py-2.5">
        {MODES.map((m) => (
          <button
            key={m}
            disabled={loading}
            onClick={() => send(MODE_PROMPTS[m], m)}
            className="shrink-0 rounded-full bg-[var(--color-paper-soft)] px-3 py-1.5 text-[12px] font-medium text-[var(--color-charcoal)] transition-colors hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)] disabled:opacity-50"
          >
            {MODE_LABELS[m]}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
        {(messages ?? []).length === 0 && (
          <div className="grid h-full place-items-center text-center">
            <div className="max-w-sm">
              <span className="text-3xl">✦</span>
              <p className="mt-3 text-sm font-medium">Ask me anything about {topic ? topic.title : "your roadmap"}.</p>
              <p className="mt-1.5 text-xs text-[var(--color-muted)]">
                Use a quick action above, or type a question below.
              </p>
            </div>
          </div>
        )}
        {(messages ?? []).map((m) => (
          <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                m.role === "user"
                  ? "bg-[var(--color-ink)] text-[var(--color-paper)]"
                  : "bg-[var(--color-paper-soft)]"
              }`}
            >
              {m.role === "user" ? (
                <p className="whitespace-pre-wrap text-sm">{m.content}</p>
              ) : (
                <Markdown content={m.content} />
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="flex items-center gap-1.5 rounded-2xl bg-[var(--color-paper-soft)] px-4 py-3">
              <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--color-muted)] [animation-delay:-0.2s]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--color-muted)] [animation-delay:-0.1s]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--color-muted)]" />
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="border-t border-[var(--color-line)] p-3">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-end gap-2"
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(input);
              }
            }}
            rows={1}
            placeholder="Ask a question…"
            className="max-h-32 flex-1 resize-none rounded-xl bg-[var(--color-paper-soft)] px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[var(--color-ink)]/10"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--color-ink)] text-[var(--color-paper)] transition-opacity disabled:opacity-40"
            aria-label="Send"
          >
            ↑
          </button>
        </form>
      </div>
    </div>
  );
}

"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { getDB } from "@/lib/db";
import { saveSetting } from "@/lib/hooks";
import { useReducedMotion } from "@/components/MotionProvider";
import { Reveal } from "@/components/Reveal";
import { useState } from "react";

const LEVELS = ["Beginner", "Intermediate", "Advanced", "Expert"];
const PROVIDERS = [
  { id: "auto", label: "Auto (first configured)" },
  { id: "openai", label: "OpenAI" },
  { id: "anthropic", label: "Anthropic (Claude)" },
  { id: "gemini", label: "Google (Gemini)" },
];

export default function SettingsPage() {
  const { reduced, setReduced } = useReducedMotion();
  const level = useLiveQuery(() => getDB().settings.get("level"), [])?.value ?? "Beginner";
  const provider = useLiveQuery(() => getDB().settings.get("provider"), [])?.value ?? "auto";
  const [msg, setMsg] = useState<string | null>(null);

  function flash(m: string) {
    setMsg(m);
    setTimeout(() => setMsg(null), 2200);
  }

  async function exportData() {
    const db = getDB();
    const data = {
      progress: await db.progress.toArray(),
      tasks: await db.tasks.toArray(),
      notes: await db.notes.toArray(),
      projects: await db.projects.toArray(),
      settings: await db.settings.toArray(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `apex-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    flash("Data exported.");
  }

  async function importData(file: File) {
    const db = getDB();
    const data = JSON.parse(await file.text());
    await db.transaction("rw", db.progress, db.tasks, db.notes, db.projects, db.settings, async () => {
      if (data.progress) await db.progress.bulkPut(data.progress);
      if (data.tasks) await db.tasks.bulkPut(data.tasks);
      if (data.notes) await db.notes.bulkPut(data.notes);
      if (data.projects) await db.projects.bulkPut(data.projects);
      if (data.settings) await db.settings.bulkPut(data.settings);
    });
    flash("Data imported.");
  }

  async function resetAll() {
    if (!confirm("Erase all local progress, tasks, notes, projects and chats? This cannot be undone.")) return;
    const db = getDB();
    await Promise.all([
      db.progress.clear(),
      db.tasks.clear(),
      db.notes.clear(),
      db.projects.clear(),
      db.chats.clear(),
    ]);
    flash("All local data erased.");
  }

  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <Reveal>
        <p className="eyebrow text-[var(--color-accent)]">Tune your ride</p>
        <h1 className="headline mt-3 text-[clamp(2.4rem,6vw,4.5rem)]">Settings & Privacy</h1>
      </Reveal>

      {/* Learning level */}
      <Reveal delay={0.05}>
        <section className="mt-10 card p-6">
          <h2 className="font-semibold">Learning level</h2>
          <p className="mt-1 text-sm text-[var(--color-muted)]">The AI Tutor calibrates depth to this level.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {LEVELS.map((l) => (
              <button
                key={l}
                onClick={() => saveSetting("level", l)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  level === l ? "bg-[var(--color-ink)] text-[var(--color-paper)]" : "bg-[var(--color-paper-soft)] hover:bg-[var(--color-line)]"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </section>
      </Reveal>

      {/* AI provider */}
      <Reveal delay={0.1}>
        <section className="mt-6 card p-6">
          <h2 className="font-semibold">AI provider preference</h2>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            Keys live only in the backend <code className="rounded bg-[var(--color-paper-soft)] px-1.5 py-0.5">.env</code> file — never in the browser.
          </p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {PROVIDERS.map((p) => (
              <button
                key={p.id}
                onClick={() => saveSetting("provider", p.id)}
                className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all ${
                  provider === p.id ? "border-[var(--color-ink)] bg-[var(--color-paper-soft)]" : "border-[var(--color-line)] hover:border-[var(--color-charcoal)]"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Motion */}
      <Reveal delay={0.15}>
        <section className="mt-6 card flex items-center justify-between p-6">
          <div>
            <h2 className="font-semibold">Reduced motion</h2>
            <p className="mt-1 text-sm text-[var(--color-muted)]">Disable 3D animation and transitions.</p>
          </div>
          <button
            onClick={() => setReduced(!reduced)}
            className={`relative h-7 w-12 rounded-full transition-colors ${reduced ? "bg-[var(--color-accent)]" : "bg-[var(--color-line)]"}`}
            aria-pressed={reduced}
          >
            <span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-transform ${reduced ? "translate-x-6" : "translate-x-1"}`} />
          </button>
        </section>
      </Reveal>

      {/* Data */}
      <Reveal delay={0.2}>
        <section className="mt-6 card p-6">
          <h2 className="font-semibold">Your data</h2>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            Everything is stored locally in your browser (IndexedDB). Export a backup, import it on another device, or erase it entirely.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button onClick={exportData} className="rounded-full bg-[var(--color-ink)] px-5 py-2.5 text-sm font-medium text-[var(--color-paper)]">
              Export backup
            </button>
            <label className="cursor-pointer rounded-full px-5 py-2.5 text-sm font-medium ring-1 ring-[var(--color-line)] hover:bg-white">
              Import backup
              <input
                type="file"
                accept="application/json"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && importData(e.target.files[0])}
              />
            </label>
            <button onClick={resetAll} className="rounded-full px-5 py-2.5 text-sm font-medium text-red-600 ring-1 ring-red-200 hover:bg-red-50">
              Erase all data
            </button>
          </div>
        </section>
      </Reveal>

      {/* Privacy */}
      <Reveal delay={0.25}>
        <section className="mt-6 card p-6">
          <h2 className="font-semibold">Privacy</h2>
          <ul className="mt-3 space-y-2 text-sm text-[var(--color-muted)]">
            <li>• Your progress, notes, tasks, projects and chats never leave your device.</li>
            <li>• AI requests are proxied through the backend so API keys stay secret.</li>
            <li>• No accounts, no tracking, no cloud database required.</li>
          </ul>
        </section>
      </Reveal>

      {msg && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[var(--color-ink)] px-5 py-3 text-sm font-medium text-[var(--color-paper)] shadow-lg">
          {msg}
        </div>
      )}
    </div>
  );
}

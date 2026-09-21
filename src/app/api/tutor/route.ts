import { buildSystemPrompt } from "@/lib/prompts";
import { roadmap } from "@/lib/roadmap";
import type { AITutorMode } from "@/lib/types";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

interface IncomingMessage {
  role: "user" | "assistant";
  content: string;
}

interface TutorRequest {
  messages: IncomingMessage[];
  topicSlug?: string | null;
  level?: string | null;
  mode?: AITutorMode | null;
  provider?: string | null;
}

const roadmapContext = roadmap.map((t) => `${t.order}. ${t.title}`).join(", ");

function pickProvider(requested?: string | null): "openai" | "anthropic" | "gemini" | "demo" {
  if (requested === "openai" && process.env.OPENAI_API_KEY) return "openai";
  if (requested === "anthropic" && process.env.ANTHROPIC_API_KEY) return "anthropic";
  if (requested === "gemini" && (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY)) return "gemini";
  if (process.env.OPENAI_API_KEY) return "openai";
  if (process.env.ANTHROPIC_API_KEY) return "anthropic";
  if (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY) return "gemini";
  return "demo";
}

function demoReply(body: TutorRequest, topicTitle?: string): string {
  const last = body.messages[body.messages.length - 1]?.content ?? "";
  const topic = topicTitle ? ` on **${topicTitle}**` : "";
  return [
    `> **Demo mode** — no AI provider key is configured yet.`,
    ``,
    `Here's how I'd respond${topic} once a key is added:`,
    ``,
    `You asked: _"${last.slice(0, 160)}"_`,
    ``,
    `**To enable the live AI Tutor:**`,
    `1. Copy \`.env.example\` to \`.env\``,
    `2. Add one of: \`OPENAI_API_KEY\`, \`ANTHROPIC_API_KEY\`, or \`GEMINI_API_KEY\``,
    `3. Restart the server`,
    ``,
    `I support explaining simply or deeply, generating & debugging code, quizzes, practice, summaries, project ideas, and "what to learn next" — all grounded in your current topic and level.`,
  ].join("\n");
}

async function callOpenAI(system: string, messages: IncomingMessage[]): Promise<string> {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages: [{ role: "system", content: system }, ...messages],
      temperature: 0.6,
    }),
  });
  if (!res.ok) throw new Error(`OpenAI ${res.status}: ${await res.text()}`);
  const json = await res.json();
  return json.choices?.[0]?.message?.content ?? "";
}

async function callAnthropic(system: string, messages: IncomingMessage[]): Promise<string> {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY as string,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: process.env.ANTHROPIC_MODEL || "claude-3-5-sonnet-latest",
      max_tokens: 1500,
      system,
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
    }),
  });
  if (!res.ok) throw new Error(`Anthropic ${res.status}: ${await res.text()}`);
  const json = await res.json();
  return json.content?.[0]?.text ?? "";
}

async function callGemini(system: string, messages: IncomingMessage[]): Promise<string> {
  const key = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  const model = process.env.GEMINI_MODEL || "gemini-1.5-flash";
  const contents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents,
        generationConfig: { temperature: 0.6 },
      }),
    },
  );
  if (!res.ok) throw new Error(`Gemini ${res.status}: ${await res.text()}`);
  const json = await res.json();
  return json.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text).join("") ?? "";
}

export async function POST(request: Request) {
  let body: TutorRequest;
  try {
    body = (await request.json()) as TutorRequest;
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  if (!Array.isArray(body.messages) || body.messages.length === 0) {
    return Response.json({ ok: false, error: "messages required" }, { status: 400 });
  }

  const topic = body.topicSlug ? roadmap.find((t) => t.slug === body.topicSlug) : undefined;
  const system = buildSystemPrompt({
    topicTitle: topic?.title,
    topicDescription: topic?.description,
    level: body.level,
    mode: body.mode ?? null,
    roadmapContext,
  });

  const provider = pickProvider(body.provider);

  if (provider === "demo") {
    return Response.json({ ok: true, provider: "demo", reply: demoReply(body, topic?.title) });
  }

  try {
    let reply = "";
    if (provider === "openai") reply = await callOpenAI(system, body.messages);
    else if (provider === "anthropic") reply = await callAnthropic(system, body.messages);
    else if (provider === "gemini") reply = await callGemini(system, body.messages);
    return Response.json({ ok: true, provider, reply });
  } catch (err) {
    console.error("Tutor error:", err);
    return Response.json(
      {
        ok: true,
        provider: "demo",
        reply:
          "> **The AI provider returned an error.** Check that your API key is valid and has credits, then try again.\n\n" +
          demoReply(body, topic?.title),
      },
      { status: 200 },
    );
  }
}

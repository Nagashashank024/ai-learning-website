import type { AITutorMode } from "./types";

export const MODE_LABELS: Record<AITutorMode, string> = {
  "explain-simple": "Explain simply",
  "explain-deep": "Explain deeply",
  examples: "Give examples",
  "generate-code": "Generate code",
  "debug-code": "Debug my code",
  quiz: "Quiz me",
  practice: "Practice questions",
  summary: "Summarize",
  "project-ideas": "Project ideas",
  next: "What should I learn next?",
};

const MODE_INSTRUCTIONS: Record<AITutorMode, string> = {
  "explain-simple":
    "Explain the concept in plain, simple language using everyday analogies. Assume no jargon. Keep it short and clear.",
  "explain-deep":
    "Give a rigorous, in-depth explanation including the underlying mechanics, trade-offs, edge cases, and why it works.",
  examples:
    "Provide 2-3 concrete, well-commented examples with expected output. Progress from simple to slightly advanced.",
  "generate-code":
    "Write clean, idiomatic, well-commented code that solves the request. Explain the key lines briefly after the code block.",
  "debug-code":
    "Carefully analyze the provided code, identify the bug(s), explain the root cause, and provide the corrected version.",
  quiz:
    "Create a short 3-question multiple-choice quiz on the topic. Provide options A-D, then reveal answers with explanations at the end.",
  practice:
    "Give 3 progressively harder practice problems with hints (not full solutions) so the learner can attempt them.",
  summary:
    "Summarize the topic into a tight, scannable set of bullet points capturing the essentials.",
  "project-ideas":
    "Suggest 3 project ideas at increasing difficulty that apply this topic. For each: a one-line brief and the key skills practiced.",
  next:
    "Recommend what to learn next given the current topic and roadmap. Explain briefly why, and how it builds on this topic.",
};

export function buildSystemPrompt(opts: {
  topicTitle?: string | null;
  topicDescription?: string | null;
  level?: string | null;
  mode?: AITutorMode | null;
  roadmapContext?: string;
}): string {
  const { topicTitle, topicDescription, level, mode, roadmapContext } = opts;
  const parts: string[] = [
    "You are APEX Tutor, a warm, precise, and motivating programming & AI mentor embedded in a premium learning platform.",
    "You teach the path from computer basics to production AI. Be encouraging but never fluffy. Use Markdown with clear headings, short paragraphs, and fenced code blocks with language tags.",
  ];
  if (level) parts.push(`The learner's self-described level is: ${level}. Calibrate depth and vocabulary accordingly.`);
  if (topicTitle) parts.push(`The learner is currently studying the topic: "${topicTitle}".`);
  if (topicDescription) parts.push(`Topic overview: ${topicDescription}`);
  if (roadmapContext) parts.push(`Roadmap for "next topic" recommendations (in order): ${roadmapContext}`);
  if (mode) parts.push(`Primary intent for this message: ${MODE_INSTRUCTIONS[mode]}`);
  parts.push(
    "Keep responses focused and actionable. If the user asks something off-topic, gently steer back to their learning goals.",
  );
  return parts.join("\n\n");
}

# APEX — AI-Powered Learning Line

A premium, local-first learning platform that guides you from **computer basics to shipping real AI products** across 26 topics — with lessons, examples, practice, quizzes, projects, progress tracking, and an integrated **AI Tutor**.

Designed with a clean, high-end aesthetic (inspired by premium sports-car sites): off-white canvas, charcoal type, generous whitespace, large display headlines, subtle 3D, and smooth motion — with a full **reduced-motion** mode.

---

## ✨ Features

- **Complete roadmap** — 26 topics across 6 disciplines (Foundations → Web → Engineering → AI/ML → Applied AI → Career).
- **Rich topic pages** — Description, Prerequisites, Lessons, Examples, Practice, Quiz, Project, AI Tutor, and Mark Complete.
- **AI Tutor** — Explain simply/deeply, generate & debug code, quiz you, practice questions, summaries, project ideas, and "what to learn next." Provider-agnostic (OpenAI / Anthropic / Gemini) with a graceful **demo mode** when no key is set.
- **Local-first** — Progress, tasks, notes, projects and chats are stored in your browser via **IndexedDB (Dexie)**. No account, no cloud database required.
- **Workspace** — Dashboard, Tasks, Notes, Projects, Progress telemetry, and Settings/Privacy.
- **Secure by design** — AI keys live only on the backend (`.env`); they are never exposed to the browser.
- **3D & motion** — React Three Fiber hero and animated roadmap, with a one-click reduced-motion toggle.

## 🧱 Tech Stack

| Layer | Tech |
| --- | --- |
| Framework | **Next.js (App Router)** + React 19 + TypeScript |
| Styling | **Tailwind CSS v4** |
| Motion | **Framer Motion** |
| 3D | **Three.js** + React Three Fiber + Drei |
| Local data | **Dexie / IndexedDB** |
| AI backend | Next.js Route Handler proxying OpenAI / Anthropic / Gemini |
| DB (health) | PostgreSQL via Drizzle ORM |

> Note: This project runs on **Next.js** (the platform runtime). The architecture — components, local-first data, and a provider-agnostic AI proxy — maps directly to a Vite setup if you prefer.

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env
#   - DATABASE_URL is prefilled for a local Postgres.
#   - Add an AI key (OPENAI_API_KEY / ANTHROPIC_API_KEY / GEMINI_API_KEY) to enable the live Tutor.
#     Without a key, the Tutor runs in demo mode.

# 3. Run the dev server
npm run dev
# open http://localhost:3000
```

### Production build

```bash
npm run build
npm run start
```

## 🔐 AI Provider Setup

Add **one** of the following to `.env` and restart:

```env
OPENAI_API_KEY=sk-...          # optional: OPENAI_MODEL=gpt-4o-mini
ANTHROPIC_API_KEY=sk-ant-...   # optional: ANTHROPIC_MODEL=claude-3-5-sonnet-latest
GEMINI_API_KEY=...             # optional: GEMINI_MODEL=gemini-1.5-flash
```

The backend (`src/app/api/tutor/route.ts`) auto-selects the first configured provider, or the one you choose on the **Settings** page. Keys never reach the client.

## 🗺 Project Structure

```
src/
  app/
    page.tsx              # Home (3D hero)
    dashboard/            # Dashboard cockpit
    roadmap/              # Full roadmap timeline
    topic/[slug]/         # Topic pages (tabs + AI Tutor)
    tutor/                # Full-page AI Tutor
    tasks/ notes/ projects/ progress/ settings/
    api/tutor/route.ts    # Secure AI proxy (OpenAI/Claude/Gemini)
    api/health/route.ts   # Health check
  components/             # Nav, Footer, AITutor, Quiz, TopicCard, 3D, ...
  lib/
    roadmap.ts            # All 26 topics + content
    db.ts hooks.ts        # Dexie local-first store
    prompts.ts types.ts
```

## ☁️ Deployment

1. **Push to GitHub** (the included `.gitignore` keeps `.env` out).
2. **Deploy the frontend** to any Node host (Vercel, Netlify, Render, a VPS…).
3. **Set environment variables** (`DATABASE_URL`, and your AI key) in the host's dashboard — never hardcode them.
4. The AI proxy runs as a serverless/route handler, keeping keys server-side.

## 🛡 Privacy

- All learning data stays in your browser (IndexedDB). Export/import/erase anytime from **Settings**.
- No tracking, no accounts. AI requests are proxied so keys remain secret.

## 🧭 Roadmap of the Roadmap (next phases)

Phase 1 (this build): premium UI, Home, Dashboard, Roadmap, Topic pages, navigation, responsive design, demo data, local progress tracking, and the AI Tutor.

Future ideas: streaming responses, spaced-repetition review, shareable progress, and optional cloud sync.

---

Built for focused makers. Take the first turn. 🏁

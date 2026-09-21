import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-line)] bg-[var(--color-paper-soft)]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-md bg-[var(--color-ink)] text-[13px] font-bold text-[var(--color-paper)]">
                A
              </span>
              <span className="text-[15px] font-semibold tracking-[-0.02em]">APEX</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--color-muted)]">
              A premium, AI-powered learning line from computer basics to shipping real AI products.
              Local-first. Yours to keep.
            </p>
          </div>
          <div>
            <p className="eyebrow text-[var(--color-muted)]">Learn</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/roadmap" className="link-underline">Roadmap</Link></li>
              <li><Link href="/tutor" className="link-underline">AI Tutor</Link></li>
              <li><Link href="/progress" className="link-underline">Progress</Link></li>
              <li><Link href="/projects" className="link-underline">Projects</Link></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-[var(--color-muted)]">Workspace</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/dashboard" className="link-underline">Dashboard</Link></li>
              <li><Link href="/tasks" className="link-underline">Tasks</Link></li>
              <li><Link href="/notes" className="link-underline">Notes</Link></li>
              <li><Link href="/settings" className="link-underline">Settings & Privacy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[var(--color-line)] pt-6 text-xs text-[var(--color-muted)] sm:flex-row">
          <p>© {new Date().getFullYear()} APEX Learning Line. Built for focused makers.</p>
          <p>Local-first · Reduced-motion ready · Bring your own AI key</p>
        </div>
      </div>
    </footer>
  );
}

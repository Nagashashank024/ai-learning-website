import Link from "next/link";
import type { Level } from "@/lib/types";

export function levelColor(level: Level): string {
  switch (level) {
    case "Beginner":
      return "text-emerald-700 bg-emerald-50 ring-emerald-100";
    case "Intermediate":
      return "text-sky-700 bg-sky-50 ring-sky-100";
    case "Advanced":
      return "text-amber-700 bg-amber-50 ring-amber-100";
    case "Expert":
      return "text-[var(--color-accent)] bg-[#fbeae6] ring-[#f6d5cd]";
  }
}

export function Badge({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium ring-1 ${className}`}>
      {children}
    </span>
  );
}

export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-paper-soft)]">
      <div
        className="h-full rounded-full bg-[var(--color-ink)] transition-all duration-700"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "outline";
  className?: string;
}) {
  const styles =
    variant === "primary"
      ? "bg-[var(--color-ink)] text-[var(--color-paper)] hover:bg-[var(--color-charcoal)]"
      : variant === "outline"
        ? "ring-1 ring-[var(--color-ink)] text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)]"
        : "text-[var(--color-ink)] hover:bg-white ring-1 ring-transparent hover:ring-[var(--color-line)]";
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 ${styles} ${className}`}
    >
      {children}
    </Link>
  );
}

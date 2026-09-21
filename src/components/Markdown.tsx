"use client";

import { useMemo } from "react";

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function inline(s: string): string {
  return s
    .replace(/`([^`]+)`/g, '<code class="rounded bg-[var(--color-paper-soft)] px-1.5 py-0.5 text-[0.85em]">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a class="link-underline text-[var(--color-accent)]" href="$2" target="_blank" rel="noreferrer">$1</a>');
}

function render(md: string): string {
  const lines = md.split("\n");
  const out: string[] = [];
  let inCode = false;
  let codeLang = "";
  let codeBuf: string[] = [];
  let listBuf: string[] = [];
  let olBuf: string[] = [];

  const flushList = () => {
    if (listBuf.length) {
      out.push(`<ul class="my-3 ml-5 list-disc space-y-1.5">${listBuf.join("")}</ul>`);
      listBuf = [];
    }
    if (olBuf.length) {
      out.push(`<ol class="my-3 ml-5 list-decimal space-y-1.5">${olBuf.join("")}</ol>`);
      olBuf = [];
    }
  };

  for (const raw of lines) {
    const line = raw;
    if (line.trim().startsWith("```")) {
      if (inCode) {
        out.push(
          `<pre class="my-3 overflow-x-auto rounded-xl bg-[var(--color-ink)] p-4 text-[13px] leading-relaxed text-[#f2f1ec]"><code>${escapeHtml(codeBuf.join("\n"))}</code></pre>`,
        );
        inCode = false;
        codeBuf = [];
        codeLang = "";
      } else {
        flushList();
        inCode = true;
        codeLang = line.trim().slice(3);
      }
      continue;
    }
    if (inCode) {
      codeBuf.push(line);
      continue;
    }

    if (/^#{1,3}\s/.test(line)) {
      flushList();
      const level = line.match(/^#+/)![0].length;
      const text = inline(escapeHtml(line.replace(/^#+\s/, "")));
      const size = level === 1 ? "text-xl" : level === 2 ? "text-lg" : "text-base";
      out.push(`<h${level} class="mt-4 mb-2 ${size} font-semibold tracking-[-0.01em]">${text}</h${level}>`);
      continue;
    }
    if (/^>\s?/.test(line)) {
      flushList();
      out.push(
        `<blockquote class="my-3 border-l-2 border-[var(--color-accent)] pl-4 text-sm text-[var(--color-muted)]">${inline(escapeHtml(line.replace(/^>\s?/, "")))}</blockquote>`,
      );
      continue;
    }
    if (/^\s*[-*]\s+/.test(line)) {
      listBuf.push(`<li>${inline(escapeHtml(line.replace(/^\s*[-*]\s+/, "")))}</li>`);
      continue;
    }
    if (/^\s*\d+\.\s+/.test(line)) {
      olBuf.push(`<li>${inline(escapeHtml(line.replace(/^\s*\d+\.\s+/, "")))}</li>`);
      continue;
    }
    if (line.trim() === "") {
      flushList();
      continue;
    }
    flushList();
    out.push(`<p class="my-2 leading-relaxed">${inline(escapeHtml(line))}</p>`);
  }
  flushList();
  if (inCode && codeBuf.length) {
    out.push(
      `<pre class="my-3 overflow-x-auto rounded-xl bg-[var(--color-ink)] p-4 text-[13px] text-[#f2f1ec]"><code>${escapeHtml(codeBuf.join("\n"))}</code></pre>`,
    );
  }
  void codeLang;
  return out.join("");
}

export function Markdown({ content }: { content: string }) {
  const html = useMemo(() => render(content), [content]);
  return <div className="text-sm text-[var(--color-ink)]" dangerouslySetInnerHTML={{ __html: html }} />;
}

"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/site";

interface CodeBlockProps {
  code: string;
  highlightedHtml: string;
  language?: string;
  title?: string;
}

export function CodeBlock({
  code,
  highlightedHtml,
  language,
  title,
}: CodeBlockProps) {
  const { lang } = useLanguage();
  const copyText = UI_COPY[lang].article;
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  }

  const headerLabel = title || (language && language !== "text" ? language : null);

  return (
    <div className="mdx-wide my-7 overflow-hidden rounded-[12px] border border-line bg-code-bg">
      <div className="flex items-center justify-between gap-4 border-b border-line/80 bg-surface/75 px-4 py-2">
        <span className="truncate font-mono text-[12px] font-medium text-ink-muted">
          {headerLabel ?? "code"}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-live="polite"
          className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium transition-colors ${
            copied
              ? "border-teal-dark/30 bg-seafoam text-teal-dark"
              : "border-line bg-paper text-ink-soft hover:border-ink hover:text-ink"
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copyText.copiedCode}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copyText.copyCode}</span>
            </>
          )}
        </button>
      </div>
      <div
        className="code-surface overflow-x-auto px-4 py-4 font-mono text-[13.5px] leading-[1.65]"
        dangerouslySetInnerHTML={{ __html: highlightedHtml }}
      />
    </div>
  );
}

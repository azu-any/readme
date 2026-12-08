"use client";

import { useEffect, useState } from "react";
import type { TocHeading } from "@/lib/posts";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/site";

interface TableOfContentsProps {
  headings: TocHeading[];
}

export function TableOfContents({ headings }: TableOfContentsProps) {
  const { lang } = useLanguage();
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");

  useEffect(() => {
    if (!headings.length) return;
    setActiveId(headings[0].id);

    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-14% 0px -72% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  if (!headings.length) return null;

  return (
    <nav aria-label={UI_COPY[lang].article.onThisPage}>
      <p className="text-[12px] font-semibold text-ink">
        {UI_COPY[lang].article.onThisPage}
      </p>
      <ul className="mt-3 space-y-1.5 border-l border-line pl-3.5">
        {headings.map((heading) => {
          const isActive = activeId === heading.id;
          return (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                className={`block py-0.5 text-[13px] leading-[1.45] transition-colors ${
                  heading.level === 3 ? "pl-3" : ""
                } ${
                  isActive
                    ? "font-medium text-teal-dark"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

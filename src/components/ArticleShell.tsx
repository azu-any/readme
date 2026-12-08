"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Globe } from "lucide-react";
import type { Language } from "@/data/site";
import { translateTopic, UI_COPY } from "@/data/site";
import type { PostFormat, TocHeading } from "@/lib/posts";
import { useLanguage } from "@/context/LanguageContext";
import { NotebookShell } from "@/components/NotebookShell";
import { ReadingProgress } from "@/components/ReadingProgress";
import { TableOfContents } from "@/components/TableOfContents";

interface RenderedLocale {
  title: string;
  summary: string;
  readingMinutes: number;
  headings: TocHeading[];
  body: ReactNode;
}

interface AdjacentPostLink {
  slug: string;
  titles: Partial<Record<Language, string>>;
}

interface ArticleShellProps {
  date: string;
  type: PostFormat;
  tags: string[];
  projectUrl?: string;
  projectLabel?: string;
  availableLanguages: Language[];
  en?: RenderedLocale;
  es?: RenderedLocale;
  previous?: AdjacentPostLink | null;
  next?: AdjacentPostLink | null;
}

export function ArticleShell({
  date,
  type,
  tags,
  projectUrl,
  projectLabel,
  availableLanguages,
  en,
  es,
  previous,
  next,
}: ArticleShellProps) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].article;

  const activeLocale = (lang === "es" ? es : en) ?? en ?? es!;
  const resolvedLang: Language = lang === "es" && es ? "es" : en ? "en" : "es";
  const isFallbackLanguage = resolvedLang !== lang;

  const getAdjacentTitle = (item: AdjacentPostLink) =>
    item.titles[lang] ?? item.titles.en ?? item.titles.es ?? item.slug;

  const sidebarContent = (
    <div className="space-y-7">
      <Link
        href="/"
        className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-1.5 text-[13px] font-medium text-ink transition-colors hover:border-ink hover:bg-seafoam"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{copy.backToWriting}</span>
      </Link>

      <TableOfContents headings={activeLocale.headings} />
    </div>
  );

  return (
    <NotebookShell sidebarContent={sidebarContent}>
      <ReadingProgress />
      <main
        id="main-content"
        className="px-5 pb-20 pt-10 sm:px-8 sm:pt-12 lg:px-14 lg:pt-16 xl:px-20"
      >
        <div className="mb-8 lg:hidden">
          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center gap-2 text-[13.5px] font-medium text-ink-soft transition-colors hover:text-teal-dark"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{copy.backToWriting}</span>
          </Link>
        </div>

        <article className="mx-auto w-full max-w-measure">
          <header className="border-b border-line pb-8">
            <h1 className="font-editorial text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.1] tracking-[-0.025em] text-ink [text-wrap:balance]">
              {activeLocale.title}
            </h1>

            <p className="mt-4 text-[17px] leading-[1.68] text-ink-soft">
              {activeLocale.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-ink-muted">
              <time
                dateTime={date}
                className="font-mono tabular-nums text-ink-soft"
              >
                {date}
              </time>
              <span aria-hidden="true">·</span>
              <span>{type === "note" ? copy.note : copy.buildLog}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {activeLocale.readingMinutes} {copy.minRead}
              </span>
              {availableLanguages.length === 2 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="rounded-full bg-lilac-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink">
                    EN · ES
                  </span>
                </>
              )}
              {projectUrl && (
                <>
                  <span aria-hidden="true">·</span>
                  <a
                    href={projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-teal-dark underline decoration-teal-dark/35 underline-offset-4 transition-colors hover:decoration-teal-dark"
                  >
                    <span>{projectLabel ?? copy.viewProject}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </>
              )}
            </div>

            {tags.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-lilac-soft/75 px-2.5 py-1 font-mono text-[11.5px] text-ink-soft"
                  >
                    {translateTopic(tag, lang)}
                  </span>
                ))}
              </div>
            )}

            {isFallbackLanguage && (
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[12.5px] text-ink-soft">
                <Globe className="h-3.5 w-3.5 text-teal-dark" aria-hidden="true" />
                <span>
                  {resolvedLang === "en" ? copy.onlyInEn : copy.onlyInEs}
                </span>
              </div>
            )}
          </header>

          <div className="mt-9">{activeLocale.body}</div>

          {(previous || next) && (
            <nav
              aria-label="Adjacent entries"
              className="mt-16 grid grid-cols-1 gap-4 border-t border-line pt-8 sm:grid-cols-2"
            >
              {previous ? (
                <Link
                  href={`/posts/${previous.slug}`}
                  className="group rounded-[12px] border border-line bg-surface p-4 transition-colors hover:border-ink"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-ink-muted">
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.previous}</span>
                  </span>
                  <p className="mt-2 font-editorial text-[19px] leading-[1.3] text-ink transition-colors group-hover:text-teal-dark">
                    {getAdjacentTitle(previous)}
                  </p>
                </Link>
              ) : (
                <div />
              )}

              {next && (
                <Link
                  href={`/posts/${next.slug}`}
                  className="group rounded-[12px] border border-line bg-surface p-4 text-left transition-colors hover:border-ink sm:text-right"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-ink-muted sm:justify-end">
                    <span>{copy.next}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <p className="mt-2 font-editorial text-[19px] leading-[1.3] text-ink transition-colors group-hover:text-teal-dark">
                    {getAdjacentTitle(next)}
                  </p>
                </Link>
              )}
            </nav>
          )}
        </article>
      </main>
    </NotebookShell>
  );
}

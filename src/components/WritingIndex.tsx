"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PostFormat, PostSummary } from "@/lib/posts";
import { translateTopic, UI_COPY } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";
import { NotebookShell } from "@/components/NotebookShell";

interface WritingIndexProps {
  posts: PostSummary[];
  topics: string[];
}

function formatLanguageBadge(langs: ("en" | "es")[]): string {
  if (langs.length === 2) return "EN · ES";
  return langs[0]?.toUpperCase() ?? "EN";
}

export function WritingIndex({ posts, topics }: WritingIndexProps) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang];
  const [selectedFormat, setSelectedFormat] = useState<"all" | PostFormat>(
    "all",
  );
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const counts = useMemo(() => {
    const buildLogs = posts.filter((p) => p.type === "build-log").length;
    const notes = posts.filter((p) => p.type === "note").length;
    return { all: posts.length, "build-log": buildLogs, note: notes };
  }, [posts]);

  const scopedPosts = useMemo(() => {
    return posts.filter((post) => {
      if (selectedFormat !== "all" && post.type !== selectedFormat) {
        return false;
      }
      if (selectedTopic && !post.tags.includes(selectedTopic)) return false;
      return true;
    });
  }, [posts, selectedFormat, selectedTopic]);

  const showFeatured = selectedFormat === "all" && selectedTopic === null;
  const featuredPost = showFeatured
    ? scopedPosts.find((p) => p.featured) ?? null
    : null;
  const listPosts = featuredPost
    ? scopedPosts.filter((p) => p.slug !== featuredPost.slug)
    : scopedPosts;

  const pickLocale = (post: PostSummary) =>
    post.locales[lang] ?? post.locales.en ?? post.locales.es!;

  const sidebarContent = (
    <div className="space-y-7">
      {/* Format navigation */}
      <div>
        <p className="text-[12px] font-semibold text-ink">
          {copy.sidebar.formatHeading}
        </p>
        <div
          role="group"
          aria-label={copy.home.filterFormatLabel}
          className="mt-2.5 flex flex-col gap-1"
        >
          {(["all", "build-log", "note"] as const).map((fmt) => {
            const active = selectedFormat === fmt;
            return (
              <button
                key={fmt}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedFormat(fmt)}
                className={`flex min-h-[38px] w-full items-center justify-between rounded-[10px] px-3 py-1.5 text-left text-[13.5px] transition-colors ${
                  active
                    ? "bg-ink font-medium text-surface"
                    : "text-ink-soft hover:bg-lilac-soft/75 hover:text-ink"
                }`}
              >
                <span>{copy.home.formats[fmt]}</span>
                <span
                  className={`font-mono text-[11.5px] tabular-nums ${
                    active ? "text-surface/75" : "text-ink-muted"
                  }`}
                >
                  {counts[fmt]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Topic filters */}
      {topics.length > 0 && (
        <div>
          <p className="text-[12px] font-semibold text-ink">
            {copy.sidebar.topicsHeading}
          </p>
          <div
            role="group"
            aria-label={copy.home.filterTopicLabel}
            className="mt-2.5 flex flex-wrap gap-1.5"
          >
            <button
              type="button"
              aria-pressed={selectedTopic === null}
              onClick={() => setSelectedTopic(null)}
              className={`min-h-[34px] rounded-full border px-3 py-1 text-[12px] font-medium transition-colors ${
                selectedTopic === null
                  ? "border-teal-dark/30 bg-seafoam text-teal-dark"
                  : "border-line bg-paper text-ink-soft hover:border-ink hover:text-ink"
              }`}
            >
              {copy.home.allTopics}
            </button>
            {topics.map((topic) => {
              const active = selectedTopic === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedTopic(active ? null : topic)}
                  className={`min-h-[34px] rounded-full border px-3 py-1 text-[12px] font-medium transition-colors ${
                    active
                      ? "border-teal-dark/30 bg-seafoam text-teal-dark"
                      : "border-line bg-paper text-ink-soft hover:border-ink hover:text-ink"
                  }`}
                >
                  {translateTopic(topic, lang)}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <NotebookShell sidebarContent={sidebarContent}>
      <main id="main-content" className="editorial-intro pb-20">
        {/* Compact Editorial Intro */}
        <section className="px-5 pb-10 pt-12 sm:px-8 sm:pt-14 lg:px-14 lg:pb-12 lg:pt-16 xl:px-20">
          <div className="mx-auto max-w-[64rem]">
            <h1 className="max-w-[18ch] font-editorial text-[clamp(2.25rem,4vw,3.45rem)] font-medium leading-[1.07] tracking-[-0.025em] text-ink [text-wrap:balance]">
              {copy.home.title}
            </h1>
            <p className="mt-4 max-w-[54ch] text-[16.5px] leading-[1.7] text-ink-soft">
              {copy.home.subtitle}
            </p>
          </div>
        </section>

        <div className="px-5 pt-2 sm:px-8 lg:px-14 xl:px-20">
          <div className="mx-auto max-w-[64rem]">
            {/* Mobile-only inline filter bar (<1024px) */}
            <section
              aria-label={copy.home.filterFormatLabel}
              className="mb-8 flex flex-col gap-3 border-b border-line pb-5 lg:hidden"
            >
              <div
                role="group"
                aria-label={copy.home.filterFormatLabel}
                className="flex flex-wrap items-center gap-1.5"
              >
                {(["all", "build-log", "note"] as const).map((fmt) => {
                  const active = selectedFormat === fmt;
                  return (
                    <button
                      key={fmt}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedFormat(fmt)}
                      className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                        active
                          ? "border-ink bg-ink text-surface"
                          : "border-line bg-surface text-ink-soft"
                      }`}
                    >
                      {copy.home.formats[fmt]}
                    </button>
                  );
                })}
              </div>

              {topics.length > 0 && (
                <div
                  role="group"
                  aria-label={copy.home.filterTopicLabel}
                  className="flex flex-wrap items-center gap-1.5"
                >
                  <button
                    type="button"
                    aria-pressed={selectedTopic === null}
                    onClick={() => setSelectedTopic(null)}
                    className={`min-h-[34px] rounded-full border px-3 py-1 text-[12px] font-medium transition-colors ${
                      selectedTopic === null
                        ? "border-teal-dark/30 bg-seafoam text-teal-dark"
                        : "border-transparent bg-transparent text-ink-muted"
                    }`}
                  >
                    {copy.home.allTopics}
                  </button>
                  {topics.map((topic) => {
                    const active = selectedTopic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedTopic(active ? null : topic)}
                        className={`min-h-[34px] rounded-full border px-3 py-1 text-[12px] font-medium transition-colors ${
                          active
                            ? "border-teal-dark/30 bg-seafoam text-teal-dark"
                            : "border-transparent bg-transparent text-ink-muted"
                        }`}
                      >
                        {translateTopic(topic, lang)}
                      </button>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Featured Build Log */}
            {featuredPost &&
              (() => {
                const loc = pickLocale(featuredPost);
                return (
                  <section aria-label={copy.home.featuredLabel} className="mb-12">
                    <Link
                      href={`/posts/${featuredPost.slug}`}
                      className="group block rounded-[16px] border border-line bg-surface p-6 transition-colors hover:border-ink sm:p-8"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 text-[12.5px] text-ink-muted">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono tabular-nums">
                            {featuredPost.date}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-teal-dark">
                            {copy.home.featuredLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {loc.readingMinutes} {copy.article.minRead}
                          </span>
                        </div>
                        <span className="rounded-full bg-lilac-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink">
                          {formatLanguageBadge(featuredPost.availableLanguages)}
                        </span>
                      </div>

                      <h2 className="mt-4 max-w-[30ch] font-editorial text-[clamp(1.65rem,2.6vw,2.2rem)] font-medium leading-[1.16] tracking-[-0.02em] text-ink transition-colors group-hover:text-teal-dark">
                        {loc.title}
                      </h2>

                      <p className="mt-3 max-w-[60ch] text-[15.5px] leading-[1.7] text-ink-soft">
                        {loc.summary}
                      </p>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-2">
                          {featuredPost.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md bg-paper px-2.5 py-1 font-mono text-[11.5px] text-ink-muted"
                            >
                              {translateTopic(tag, lang)}
                            </span>
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-teal-dark">
                          <span>{copy.home.readMore}</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </Link>
                  </section>
                );
              })()}

            {/* Result count bar */}
            <div className="flex items-center justify-between border-b border-line pb-3">
              <h2 className="font-editorial text-[20px] font-medium text-ink">
                {copy.home.formats[selectedFormat]}
                {selectedTopic ? ` · ${translateTopic(selectedTopic, lang)}` : ""}
              </h2>
              <p
                aria-live="polite"
                className="font-mono text-[12px] tabular-nums text-ink-muted"
              >
                {scopedPosts.length}{" "}
                {scopedPosts.length === 1
                  ? copy.home.countSingular
                  : copy.home.countPlural}
              </p>
            </div>

            {/* Unified Chronological List (Build Logs + Notes) */}
            {scopedPosts.length === 0 ? (
              <div className="mt-6 rounded-[16px] border border-line bg-surface px-6 py-12 text-center">
                <p className="font-editorial text-[22px] text-ink">
                  {copy.home.emptyTitle}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFormat("all");
                    setSelectedTopic(null);
                  }}
                  className="mt-5 inline-flex min-h-[44px] items-center rounded-full border border-ink bg-ink px-5 py-2 text-[13px] font-medium text-surface transition-colors hover:border-teal-dark hover:bg-teal-dark"
                >
                  {copy.home.emptyAction}
                </button>
              </div>
            ) : (
              <section aria-label={copy.home.indexHeading}>
                <ol className="divide-y divide-line border-b border-line">
                  {listPosts.map((post) => {
                    const loc = pickLocale(post);
                    return (
                      <li key={post.slug}>
                        <Link
                          href={`/posts/${post.slug}`}
                          className="group grid grid-cols-1 gap-3 py-6 transition-colors sm:py-7 md:grid-cols-[120px_1fr_auto] md:items-baseline md:gap-7"
                        >
                          <div className="flex items-center gap-3 md:block">
                            <time
                              dateTime={post.date}
                              className="font-mono text-[12.5px] tabular-nums text-ink-muted"
                            >
                              {post.date}
                            </time>
                            <span
                              className={`font-mono text-[11px] md:mt-1 md:block ${
                                post.type === "note"
                                  ? "text-teal-dark"
                                  : "text-ink-muted"
                              }`}
                            >
                              {post.type === "note"
                                ? copy.article.note
                                : copy.article.buildLog}
                            </span>
                          </div>

                          <div className="min-w-0">
                            <h3 className="font-editorial text-[21px] font-medium leading-[1.25] tracking-[-0.015em] text-ink transition-colors group-hover:text-teal-dark sm:text-[23px]">
                              {loc.title}
                            </h3>
                            <p className="mt-2 max-w-[58ch] text-[15px] leading-[1.65] text-ink-soft">
                              {loc.summary}
                            </p>
                            <div className="mt-3 flex flex-wrap items-center gap-2">
                              {post.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-md bg-lilac-soft/75 px-2 py-0.5 font-mono text-[11px] text-ink-soft"
                                >
                                  {translateTopic(tag, lang)}
                                </span>
                              ))}
                              <span className="font-mono text-[11.5px] tabular-nums text-ink-muted">
                                · {loc.readingMinutes} {copy.article.minRead}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 self-start md:pt-1">
                            <span className="rounded-full bg-lilac-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink">
                              {formatLanguageBadge(post.availableLanguages)}
                            </span>
                            <ArrowRight
                              className="h-4 w-4 text-ink-muted transition-all duration-200 group-hover:translate-x-1 group-hover:text-teal-dark"
                              aria-hidden="true"
                            />
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </section>
            )}
          </div>
        </div>
      </main>
    </NotebookShell>
  );
}

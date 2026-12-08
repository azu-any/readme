import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Language } from "@/data/site";

export type PostFormat = "build-log" | "note";

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface PostLocaleData {
  lang: Language;
  title: string;
  summary: string;
  content: string;
  readingMinutes: number;
  headings: TocHeading[];
}

export interface PostRecord {
  slug: string;
  date: string;
  type: PostFormat;
  tags: string[];
  featured: boolean;
  draft: boolean;
  projectUrl?: string;
  projectLabel?: string;
  template?: boolean;
  availableLanguages: Language[];
  locales: Partial<Record<Language, PostLocaleData>>;
}

export interface PostSummary {
  slug: string;
  date: string;
  type: PostFormat;
  tags: string[];
  featured: boolean;
  projectUrl?: string;
  projectLabel?: string;
  template?: boolean;
  availableLanguages: Language[];
  locales: Partial<
    Record<
      Language,
      {
        title: string;
        summary: string;
        readingMinutes: number;
      }
    >
  >;
}

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function extractHeadings(markdown: string): TocHeading[] {
  const lines = markdown.split("\n");
  const headings: TocHeading[] = [];
  let inFence = false;

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const match = /^(#{2,3})\s+(.+)$/.exec(line.trim());
    if (match) {
      const level = match[1].length as 2 | 3;
      const rawText = match[2]
        .replace(/`([^`]+)`/g, "$1")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/[*_~]/g, "")
        .trim();
      headings.push({
        id: slugifyHeading(rawText),
        text: rawText,
        level,
      });
    }
  }

  return headings;
}

function estimateReadingMinutes(markdown: string): number {
  const plain = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_`[\]()-]/g, " ");
  const words = plain.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 210));
}

function readLocaleFile(
  slug: string,
  lang: Language,
): { data: Record<string, unknown>; locale: PostLocaleData } | null {
  const filePath = path.join(POSTS_DIR, slug, `${lang}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);

  return {
    data,
    locale: {
      lang,
      title: String(data.title ?? slug),
      summary: String(data.summary ?? ""),
      content,
      readingMinutes: estimateReadingMinutes(content),
      headings: extractHeadings(content),
    },
  };
}

export function getAllPosts(): PostRecord[] {
  if (!fs.existsSync(POSTS_DIR)) return [];

  const entries = fs
    .readdirSync(POSTS_DIR, { withFileTypes: true })
    .filter((dirent) => dirent.isDirectory());

  const posts: PostRecord[] = [];

  for (const dirent of entries) {
    const slug = dirent.name;
    const en = readLocaleFile(slug, "en");
    const es = readLocaleFile(slug, "es");
    const primary = en ?? es;
    if (!primary) continue;

    const meta = primary.data;
    const draft = Boolean(meta.draft);
    if (draft && process.env.NODE_ENV === "production") continue;

    const availableLanguages: Language[] = [];
    const locales: Partial<Record<Language, PostLocaleData>> = {};

    if (en) {
      availableLanguages.push("en");
      locales.en = en.locale;
    }
    if (es) {
      availableLanguages.push("es");
      locales.es = es.locale;
    }

    posts.push({
      slug,
      date: String(meta.date ?? "2026-01-01"),
      type: meta.type === "note" ? "note" : "build-log",
      tags: Array.isArray(meta.tags) ? meta.tags.map(String) : [],
      featured: Boolean(meta.featured),
      draft,
      projectUrl: meta.projectUrl ? String(meta.projectUrl) : undefined,
      projectLabel: meta.projectLabel ? String(meta.projectLabel) : undefined,
      template: Boolean(meta.template),
      availableLanguages,
      locales,
    });
  }

  return posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getAllPostSummaries(): PostSummary[] {
  return getAllPosts().map((post) => ({
    slug: post.slug,
    date: post.date,
    type: post.type,
    tags: post.tags,
    featured: post.featured,
    projectUrl: post.projectUrl,
    projectLabel: post.projectLabel,
    template: post.template,
    availableLanguages: post.availableLanguages,
    locales: {
      ...(post.locales.en
        ? {
            en: {
              title: post.locales.en.title,
              summary: post.locales.en.summary,
              readingMinutes: post.locales.en.readingMinutes,
            },
          }
        : {}),
      ...(post.locales.es
        ? {
            es: {
              title: post.locales.es.title,
              summary: post.locales.es.summary,
              readingMinutes: post.locales.es.readingMinutes,
            },
          }
        : {}),
    },
  }));
}

export function getPostBySlug(slug: string): PostRecord | null {
  return getAllPosts().find((post) => post.slug === slug) ?? null;
}

export function getAllTopics(posts: PostSummary[]): string[] {
  const set = new Set<string>();
  for (const post of posts) {
    for (const tag of post.tags) {
      set.add(tag);
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

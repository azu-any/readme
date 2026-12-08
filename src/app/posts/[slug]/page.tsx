import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { MdxContent } from "@/components/mdx/MdxContent";
import { ArticleShell } from "@/components/ArticleShell";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const primary = post.locales.en ?? post.locales.es!;
  return {
    title: primary.title,
    description: primary.summary,
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const allPosts = getAllPosts();
  const index = allPosts.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const post = allPosts[index];
  const newer = index > 0 ? allPosts[index - 1] : null;
  const older = index < allPosts.length - 1 ? allPosts[index + 1] : null;

  const toAdjacent = (item: (typeof allPosts)[number] | null) =>
    item
      ? {
          slug: item.slug,
          titles: {
            ...(item.locales.en ? { en: item.locales.en.title } : {}),
            ...(item.locales.es ? { es: item.locales.es.title } : {}),
          },
        }
      : null;

  return (
    <ArticleShell
      date={post.date}
      type={post.type}
      tags={post.tags}
      projectUrl={post.projectUrl}
      projectLabel={post.projectLabel}
      availableLanguages={post.availableLanguages}
      en={
        post.locales.en
          ? {
              title: post.locales.en.title,
              summary: post.locales.en.summary,
              readingMinutes: post.locales.en.readingMinutes,
              headings: post.locales.en.headings,
              body: <MdxContent source={post.locales.en.content} />,
            }
          : undefined
      }
      es={
        post.locales.es
          ? {
              title: post.locales.es.title,
              summary: post.locales.es.summary,
              readingMinutes: post.locales.es.readingMinutes,
              headings: post.locales.es.headings,
              body: <MdxContent source={post.locales.es.content} />,
            }
          : undefined
      }
      previous={toAdjacent(older)}
      next={toAdjacent(newer)}
    />
  );
}

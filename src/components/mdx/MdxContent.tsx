import type { ComponentPropsWithoutRef, ReactElement } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { highlightCode } from "@/lib/highlight";
import { CodeBlock } from "@/components/mdx/CodeBlock";
import { Callout } from "@/components/mdx/Callout";
import { DiagramFrame, PipelineDiagram } from "@/components/mdx/DiagramFrame";
import { AbacoFsmDiagram } from "@/components/mdx/AbacoFsmDiagram";
import { PhotoGallery } from "@/components/mdx/PhotoGallery";

interface PreChildProps {
  children?: string;
  className?: string;
  metastring?: string;
  title?: string;
}

async function MdxPre(props: ComponentPropsWithoutRef<"pre">) {
  const child = props.children as ReactElement<PreChildProps> | undefined;
  const code = typeof child?.props?.children === "string" ? child.props.children : "";
  const className = child?.props?.className ?? "";
  const langMatch = /language-([\w-]+)/.exec(className);
  const language = langMatch ? langMatch[1] : "text";
  const rawMeta = child?.props?.metastring ?? "";
  const titleMatch = /title="([^"]+)"/.exec(rawMeta);
  const title = child?.props?.title ?? titleMatch?.[1];

  const highlightedHtml = await highlightCode(code, language);

  return (
    <CodeBlock
      code={code.trimEnd()}
      highlightedHtml={highlightedHtml}
      language={language}
      title={title}
    />
  );
}

const mdxComponents = {
  pre: MdxPre,
  Callout,
  DiagramFrame,
  PipelineDiagram,
  AbacoFsmDiagram,
  PhotoGallery,
};

export function MdxContent({ source }: { source: string }) {
  return (
    <div className="prose-editorial">
      <MDXRemote
        source={source}
        components={mdxComponents}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm],
            rehypePlugins: [rehypeSlug],
          },
        }}
      />
    </div>
  );
}

import type { ReactNode } from "react";

interface DiagramFrameProps {
  title?: string;
  caption?: string;
  children: ReactNode;
}

export function DiagramFrame({ title, caption, children }: DiagramFrameProps) {
  return (
    <figure className="mdx-wide my-8 rounded-[16px] border border-line bg-surface p-4 sm:p-6">
      {title && (
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="font-mono text-[12px] font-medium text-ink-muted">
            {title}
          </span>
        </div>
      )}
      <div className="overflow-x-auto rounded-[12px] border border-line/70 bg-paper p-4 sm:p-6">
        {children}
      </div>
      {caption && (
        <figcaption className="mt-3 text-[13.5px] leading-[1.6] text-ink-soft">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function PipelineDiagram() {
  return (
    <svg
      viewBox="0 0 720 190"
      role="img"
      aria-label="Diagram showing local MDX folders compiling through Next.js static export and Shiki syntax highlighting into static HTML pages and RSS for Cloudflare Pages."
      className="mx-auto block h-auto w-full max-w-[680px]"
    >
      {/* Connectors */}
      <line
        x1="196"
        y1="92"
        x2="254"
        y2="92"
        stroke="var(--teal-dark)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <polygon points="256,92 248,87.5 248,96.5" fill="var(--teal-dark)" />

      <line
        x1="464"
        y1="92"
        x2="522"
        y2="92"
        stroke="var(--teal-dark)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <polygon points="524,92 516,87.5 516,96.5" fill="var(--teal-dark)" />

      {/* Node 1: MDX Content */}
      <rect
        x="16"
        y="34"
        width="180"
        height="116"
        rx="12"
        fill="var(--surface)"
        stroke="var(--line)"
        strokeWidth="1.5"
      />
      <text
        x="34"
        y="64"
        fill="var(--teal-dark)"
        fontSize="11"
        fontFamily="var(--font-mono), monospace"
        fontWeight="500"
      >
        content/posts/
      </text>
      <text
        x="34"
        y="92"
        fill="var(--ink)"
        fontSize="15"
        fontFamily="var(--font-editorial), Georgia, serif"
        fontWeight="500"
      >
        Bilingual MDX
      </text>
      <text
        x="34"
        y="116"
        fill="var(--ink-muted)"
        fontSize="12"
        fontFamily="var(--font-sans), sans-serif"
      >
        en.mdx · es.mdx
      </text>
      <text
        x="34"
        y="134"
        fill="var(--ink-muted)"
        fontSize="12"
        fontFamily="var(--font-sans), sans-serif"
      >
        + diagrams &amp; photos
      </text>

      {/* Node 2: Build pipeline */}
      <rect
        x="260"
        y="34"
        width="204"
        height="116"
        rx="12"
        fill="var(--seafoam)"
        fillOpacity="0.8"
        stroke="var(--teal-dark)"
        strokeWidth="1.5"
      />
      <text
        x="278"
        y="64"
        fill="var(--teal-dark)"
        fontSize="11"
        fontFamily="var(--font-mono), monospace"
        fontWeight="500"
      >
        next build (export)
      </text>
      <text
        x="278"
        y="92"
        fill="var(--ink)"
        fontSize="15"
        fontFamily="var(--font-editorial), Georgia, serif"
        fontWeight="500"
      >
        Static Compiler
      </text>
      <text
        x="278"
        y="116"
        fill="var(--ink-soft)"
        fontSize="12"
        fontFamily="var(--font-sans), sans-serif"
      >
        Shiki tokens · TOC
      </text>
      <text
        x="278"
        y="134"
        fill="var(--ink-soft)"
        fontSize="12"
        fontFamily="var(--font-sans), sans-serif"
      >
        reading time · rss.xml
      </text>

      {/* Node 3: Cloudflare Pages */}
      <rect
        x="528"
        y="34"
        width="176"
        height="116"
        rx="12"
        fill="var(--lilac-soft)"
        fillOpacity="0.85"
        stroke="var(--line)"
        strokeWidth="1.5"
      />
      <text
        x="546"
        y="64"
        fill="var(--ink-muted)"
        fontSize="11"
        fontFamily="var(--font-mono), monospace"
        fontWeight="500"
      >
        Cloudflare Pages
      </text>
      <text
        x="546"
        y="92"
        fill="var(--ink)"
        fontSize="15"
        fontFamily="var(--font-editorial), Georgia, serif"
        fontWeight="500"
      >
        readme.azuanymila
      </text>
      <text
        x="546"
        y="116"
        fill="var(--ink-soft)"
        fontSize="12"
        fontFamily="var(--font-sans), sans-serif"
      >
        Static HTML + CSS
      </text>
      <text
        x="546"
        y="134"
        fill="var(--ink-soft)"
        fontSize="12"
        fontFamily="var(--font-sans), sans-serif"
      >
        instant page loads
      </text>
    </svg>
  );
}

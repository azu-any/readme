"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SITE_META, UI_COPY } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";
import { NotebookShell } from "@/components/NotebookShell";

export default function NotFound() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].notFound;

  return (
    <NotebookShell>
      <main
        id="main-content"
        className="flex min-h-[65vh] flex-col justify-center px-5 py-20 sm:px-8 lg:px-14 xl:px-20"
      >
        <div className="max-w-[38rem]">
          <h1 className="font-editorial text-[clamp(2.2rem,4vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.025em] text-ink">
            {copy.title}
          </h1>
          <p className="mt-4 text-[16.5px] leading-[1.7] text-ink-soft">
            {copy.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13.5px] font-medium text-surface transition-colors hover:bg-teal-dark"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{copy.backHome}</span>
            </Link>
            <a
              href={SITE_META.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-[13.5px] font-medium text-ink transition-colors hover:border-ink hover:bg-seafoam"
            >
              <span>{copy.visitPortfolio}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </main>
    </NotebookShell>
  );
}

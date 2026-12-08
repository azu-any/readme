"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight, Mail, Rss } from "lucide-react";
import { SITE_META, UI_COPY } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";

export function BlogFooter() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].footer;
  const [piecesJoined, setPiecesJoined] = useState(false);

  return (
    <footer aria-labelledby="blog-footer-heading" className="blog-footer">
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        <div
          data-joined={piecesJoined}
          className="blog-footer-top mx-auto grid max-w-[64rem] grid-cols-1 items-center gap-10 md:grid-cols-[1.2fr_0.8fr]"
        >
          <div>
            <h2
              id="blog-footer-heading"
              className="font-editorial text-[clamp(2.1rem,3.8vw,3.3rem)] font-medium leading-[1.05] tracking-[-0.025em] text-white"
            >
              {copy.heading}
              <span className="text-[#3cc7ba]">.</span>
            </h2>
            <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.7] text-[#c8c3da]">
              {copy.subtitle}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <a
                href={SITE_META.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border-b border-white/50 pb-1.5 text-[13px] font-medium text-white transition-colors hover:border-teal hover:text-lilac"
              >
                <span>{copy.portfolioCta}</span>
                <ArrowUpRight className="h-4 w-4 text-[#3cc7ba]" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${SITE_META.email}`}
                className="inline-flex items-center gap-2 border-b border-white/25 pb-1.5 font-mono text-[12px] text-[#c8c3da] transition-colors hover:border-teal hover:text-white"
              >
                <span>{SITE_META.email}</span>
              </a>
            </div>

            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={SITE_META.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.githubLabel}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition-all hover:-translate-y-0.5 hover:border-lilac hover:bg-lilac hover:text-[#28243a]"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE_META.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.linkedinLabel}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition-all hover:-translate-y-0.5 hover:border-lilac hover:bg-lilac hover:text-[#28243a]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE_META.rssPath}
                aria-label={copy.rssLabel}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition-all hover:-translate-y-0.5 hover:border-lilac hover:bg-lilac hover:text-[#28243a]"
              >
                <Rss className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${SITE_META.email}`}
                aria-label={copy.emailLabel}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition-all hover:-translate-y-0.5 hover:border-lilac hover:bg-lilac hover:text-[#28243a]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <button
            type="button"
            aria-pressed={piecesJoined}
            aria-label={piecesJoined ? copy.puzzleJoined : copy.puzzleOpen}
            onClick={() => setPiecesJoined((prev) => !prev)}
            className="relative flex h-[140px] cursor-pointer items-center justify-start border-0 bg-transparent p-0 md:justify-end"
          >
            <svg
              viewBox="0 0 340 220"
              aria-hidden="true"
              className="h-[130px] w-[205px] overflow-visible lg:h-[155px] lg:w-[245px]"
            >
              <path
                d="M 34 34 L 84 34 C 84 34 78 10 102 10 C 126 10 120 34 120 34 L 170 34 L 170 90 C 170 90 198 84 198 110 C 198 136 170 130 170 130 L 170 186 L 120 186 C 120 186 126 162 102 162 C 78 162 84 186 84 186 L 34 186 L 34 130 C 34 130 58 136 58 110 C 58 84 34 90 34 90 Z"
                fill="rgba(21, 150, 139, 0.08)"
                stroke="#15968b"
                strokeWidth="1.75"
                strokeLinejoin="round"
                className="footer-puzzle-a"
              />
              <path
                d="M 170 34 L 220 34 C 220 34 214 58 238 58 C 262 58 256 34 256 34 L 306 34 L 306 90 C 306 90 330 84 330 110 C 330 136 306 130 306 130 L 306 186 L 256 186 C 256 186 262 210 238 210 C 214 210 220 186 220 186 L 170 186 L 170 130 C 170 130 198 136 198 110 C 198 84 170 90 170 90 Z"
                fill="rgba(201, 185, 234, 0.08)"
                stroke="rgba(201, 185, 234, 0.85)"
                strokeWidth="1.75"
                strokeLinejoin="round"
                className="footer-puzzle-b"
              />
            </svg>
          </button>
        </div>

        <div className="mx-auto mt-12 max-w-[64rem]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-5 text-[11px] font-medium text-white/65">
            <span className="font-mono tabular-nums">© 2026</span>
            <span>{copy.credit}</span>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-white/80 transition-colors hover:text-lilac"
            >
              <span>{copy.backToTop}</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none mt-1 w-full select-none overflow-hidden text-center"
      >
        <p className="font-editorial whitespace-nowrap text-[clamp(3rem,10vw,9.5rem)] font-medium italic leading-[0.84] tracking-[-0.04em] text-white/[0.06]">
          readme.azuanymila
        </p>
      </div>
    </footer>
  );
}

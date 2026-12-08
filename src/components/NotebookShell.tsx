"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, Menu, Moon, Rss, Sun, X } from "lucide-react";
import { SITE_META, UI_COPY } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { BrandLogo } from "@/components/BrandLogo";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { BlogFooter } from "@/components/BlogFooter";

interface NotebookShellProps {
  sidebarContent?: ReactNode;
  children: ReactNode;
}

export function NotebookShell({
  sidebarContent,
  children,
}: NotebookShellProps) {
  const { lang, setLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const copy = UI_COPY[lang].sidebar;
  const footerCopy = UI_COPY[lang].footer;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const ThemeToggle = (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? copy.switchToLight : copy.switchToDark}
      title={theme === "dark" ? copy.switchToLight : copy.switchToDark}
      className="inline-flex h-[36px] w-[36px] items-center justify-center rounded-full border border-line bg-paper text-ink-soft transition-colors hover:border-ink hover:bg-seafoam hover:text-ink"
    >
      {theme === "dark" ? (
        <Sun className="h-4 w-4 text-teal-dark" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-ink-soft" aria-hidden="true" />
      )}
    </button>
  );

  const LanguageToggle = (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex items-center rounded-full border border-line bg-paper p-0.5 text-[11px] font-semibold"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`min-h-[30px] cursor-pointer rounded-full border-0 px-2.5 py-1 transition-colors ${
          lang === "en"
            ? "bg-ink text-surface"
            : "bg-transparent text-ink-soft hover:text-ink"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("es")}
        aria-pressed={lang === "es"}
        className={`min-h-[30px] cursor-pointer rounded-full border-0 px-2.5 py-1 transition-colors ${
          lang === "es"
            ? "bg-ink text-surface"
            : "bg-transparent text-ink-soft hover:text-ink"
        }`}
      >
        ES
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-paper lg:flex">
      {/* Mobile / Tablet slim sticky header (<1024px) */}
      <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur-md lg:hidden">
        <div className="flex h-[60px] items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            aria-label={copy.homeLabel}
            className="inline-flex items-center gap-2.5"
          >
            <BrandLogo className="h-6 w-6 shrink-0 text-ink" />
            <span className="font-editorial text-[21px] font-medium italic tracking-[-0.02em] text-ink">
              readme<span className="not-italic text-teal">.</span>
            </span>
          </Link>

          <div className="flex items-center gap-2">
            {ThemeToggle}
            {LanguageToggle}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? copy.menuClose : copy.menuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-ink"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label={copy.primaryLabel}
            className="border-t border-line bg-surface px-5 py-5 sm:px-8"
          >
            <p className="max-w-[44ch] text-[13.5px] leading-[1.6] text-ink-soft">
              {copy.colophon}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex min-h-[40px] items-center rounded-full bg-ink px-4 py-1.5 text-[13px] font-medium text-surface"
              >
                {copy.writing}
              </Link>
              <a
                href={SITE_META.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-line bg-paper px-4 py-1.5 text-[13px] font-medium text-ink"
              >
                <span>{copy.portfolio}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-teal-dark" aria-hidden="true" />
              </a>
              <a
                href={SITE_META.rssPath}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-line bg-paper px-4 py-1.5 text-[13px] font-medium text-ink"
              >
                <Rss className="h-3.5 w-3.5 text-teal-dark" aria-hidden="true" />
                <span>{copy.rss}</span>
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* Desktop 25% Editorial Left Menu (>=1024px) */}
      <aside
        aria-label={copy.primaryLabel}
        className="hidden lg:block lg:w-[25%] lg:min-w-[270px] lg:max-w-[380px] lg:shrink-0 lg:border-r lg:border-line lg:bg-surface"
      >
        <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between">
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-7 pb-6 pt-9 xl:px-8">
            {/* Masthead */}
            <div>
              <Link
                href="/"
                aria-label={copy.homeLabel}
                className="inline-flex items-center gap-2.5"
              >
                <BrandLogo className="h-6 w-6 shrink-0 text-ink" />
                <span className="font-editorial text-[24px] font-medium italic tracking-[-0.02em] text-ink">
                  readme<span className="not-italic text-teal">.</span>
                </span>
              </Link>
              <p className="mt-3.5 text-[13.5px] leading-[1.65] text-ink-soft">
                {copy.colophon}
              </p>
            </div>

            {/* Contextual Sidebar Body (Filters on Home, TOC on Article) */}
            {sidebarContent && (
              <div className="mt-8 border-t border-line pt-7">
                {sidebarContent}
              </div>
            )}
          </div>

          {/* Bottom Utility Anchor */}
          <div className="border-t border-line bg-surface px-7 py-5 xl:px-8">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {LanguageToggle}
                {ThemeToggle}
              </div>
              <a
                href={SITE_META.rssPath}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-line bg-paper px-3 py-1 font-mono text-[11.5px] font-medium text-ink-soft transition-colors hover:border-ink hover:bg-seafoam hover:text-ink"
              >
                <Rss className="h-3.5 w-3.5 text-teal-dark" aria-hidden="true" />
                <span>{copy.rss}</span>
              </a>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2">
              <a
                href={SITE_META.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[13px] font-medium text-teal-dark underline decoration-teal-dark/30 underline-offset-4 transition-colors hover:decoration-teal-dark"
              >
                <span>azuanymila.me</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <div className="flex items-center gap-1.5">
                <a
                  href={SITE_META.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={footerCopy.githubLabel}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-lilac-soft hover:text-ink"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={SITE_META.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={footerCopy.linkedinLabel}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-lilac-soft hover:text-ink"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${SITE_META.email}`}
                  aria-label={footerCopy.emailLabel}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-lilac-soft hover:text-ink"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Right Reading Canvas (~75% width on desktop) */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex-1">{children}</div>
        <BlogFooter />
      </div>
    </div>
  );
}

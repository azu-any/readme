"use client";

import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/site";

export function SkipLink() {
  const { lang } = useLanguage();
  return (
    <a href="#main-content" className="skip-link">
      {UI_COPY[lang].skipLink}
    </a>
  );
}

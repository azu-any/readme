import { createHighlighter, type Highlighter, type ThemeRegistration } from "shiki";

const EDITORIAL_LIGHT_THEME: ThemeRegistration = {
  name: "readme-editorial-light",
  type: "light",
  colors: {
    "editor.background": "#f4f1f8",
    "editor.foreground": "#28243a",
  },
  tokenColors: [
    {
      scope: ["comment", "punctuation.definition.comment"],
      settings: { foreground: "#635c7d", fontStyle: "italic" },
    },
    {
      scope: ["keyword", "storage.type", "storage.modifier", "keyword.operator"],
      settings: { foreground: "#0d736c", fontStyle: "medium" },
    },
    {
      scope: ["string", "string.quoted", "string.template"],
      settings: { foreground: "#5e3d9e" },
    },
    {
      scope: ["entity.name.function", "support.function", "meta.function-call"],
      settings: { foreground: "#28243a", fontStyle: "semibold" },
    },
    {
      scope: [
        "entity.name.type",
        "support.type",
        "entity.name.class",
        "entity.name.tag",
      ],
      settings: { foreground: "#0a6860" },
    },
    {
      scope: ["constant.numeric", "constant.language", "constant.character"],
      settings: { foreground: "#7a3b69" },
    },
    {
      scope: ["variable.parameter", "entity.other.attribute-name"],
      settings: { foreground: "#484260" },
    },
    {
      scope: ["punctuation", "meta.brace"],
      settings: { foreground: "#5d5678" },
    },
  ],
};

const EDITORIAL_DARK_THEME: ThemeRegistration = {
  name: "readme-editorial-dark",
  type: "dark",
  colors: {
    "editor.background": "#14111d",
    "editor.foreground": "#f3f0f9",
  },
  tokenColors: [
    {
      scope: ["comment", "punctuation.definition.comment"],
      settings: { foreground: "#9a90b0", fontStyle: "italic" },
    },
    {
      scope: ["keyword", "storage.type", "storage.modifier", "keyword.operator"],
      settings: { foreground: "#4cd4c6", fontStyle: "medium" },
    },
    {
      scope: ["string", "string.quoted", "string.template"],
      settings: { foreground: "#d3c3f5" },
    },
    {
      scope: ["entity.name.function", "support.function", "meta.function-call"],
      settings: { foreground: "#ffffff", fontStyle: "semibold" },
    },
    {
      scope: [
        "entity.name.type",
        "support.type",
        "entity.name.class",
        "entity.name.tag",
      ],
      settings: { foreground: "#7be3d7" },
    },
    {
      scope: ["constant.numeric", "constant.language", "constant.character"],
      settings: { foreground: "#e6a8d2" },
    },
    {
      scope: ["variable.parameter", "entity.other.attribute-name"],
      settings: { foreground: "#cbc4dc" },
    },
    {
      scope: ["punctuation", "meta.brace"],
      settings: { foreground: "#a49bb8" },
    },
  ],
};

let highlighterPromise: Promise<Highlighter> | null = null;

async function getHighlighter(): Promise<Highlighter> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: [EDITORIAL_LIGHT_THEME, EDITORIAL_DARK_THEME],
      langs: [
        "typescript",
        "tsx",
        "javascript",
        "swift",
        "python",
        "c",
        "cpp",
        "bash",
        "json",
        "css",
        "html",
        "markdown",
      ],
    });
  }
  return highlighterPromise;
}

export async function highlightCode(code: string, lang = "text"): Promise<string> {
  const normalized = lang.toLowerCase().trim();
  const highlighter = await getHighlighter();
  const loaded = highlighter.getLoadedLanguages();
  const targetLang = loaded.includes(normalized) ? normalized : "text";

  return highlighter.codeToHtml(code.trimEnd(), {
    lang: targetLang,
    themes: {
      light: "readme-editorial-light",
      dark: "readme-editorial-dark",
    },
  });
}

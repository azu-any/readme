export type Language = "en" | "es";

const TOPIC_LABELS_ES: Record<string, string> = {
  Accessibility: "Accesibilidad",
  "AI & ML": "IA y ML",
  Hardware: "Hardware",
  "iOS & visionOS": "iOS y visionOS",
  Systems: "Sistemas",
  Education: "Educación",
  Research: "Investigación",
  "Developer Tools": "Herramientas",
  Design: "Diseño",
  Community: "Comunidad",
};

export function translateTopic(topic: string, lang: Language): string {
  if (lang === "es") {
    return TOPIC_LABELS_ES[topic] ?? topic;
  }
  return topic;
}

export const SITE_META = {
  brand: "README.",
  author: "Azuany Mila",
  title: "readme. — Azuany Mila",
  description:
    "Project build logs, architecture notes, and accessibility write-ups by Azuany Mila.",
  url: "https://readme.azuanymila.me",
  portfolioUrl: "https://azuanymila.me",
  email: "azuany.mila@gmail.com",
  github: "https://github.com/azu-any",
  linkedin: "https://www.linkedin.com/in/azuany-mila/",
  rssPath: "/rss.xml",
} as const;

export const UI_COPY = {
  en: {
    skipLink: "Skip to content",
    sidebar: {
      primaryLabel: "Notebook navigation",
      homeLabel: "readme. home",
      colophon:
        "Project build logs, architectural trade-offs, and short engineering notes by Azuany Mila.",
      writing: "All writing",
      portfolio: "Portfolio",
      rss: "RSS",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      formatHeading: "Format",
      topicsHeading: "Topics",
      switchToDark: "Switch to dark theme",
      switchToLight: "Switch to light theme",
    },
    home: {
      title: "Notes on how the pieces fit together.",
      subtitle:
        "Project build logs, architectural trade-offs, and short engineering notes — the companion notebook to my portfolio.",
      filterFormatLabel: "Filter by format",
      filterTopicLabel: "Filter by topic",
      formats: {
        all: "All writing",
        "build-log": "Build Logs",
        note: "Notes",
      },
      allTopics: "All topics",
      featuredLabel: "Featured build log",
      indexHeading: "Writing & Notes",
      readMore: "Read entry",
      emptyTitle: "No entries match those filters yet.",
      emptyAction: "Reset filters",
      countSingular: "entry",
      countPlural: "entries",
    },
    article: {
      backToWriting: "All writing",
      onThisPage: "On this page",
      minRead: "min read",
      buildLog: "Build Log",
      note: "Note",
      viewProject: "Related project",
      onlyInEn: "Currently written in English",
      onlyInEs: "Actualmente escrito en español",
      previous: "Previous",
      next: "Next",
      copyCode: "Copy",
      copiedCode: "Copied",
      prevSlide: "Previous figure",
      nextSlide: "Next figure",
    },
    footer: {
      heading: "Keep reading, or say hello",
      subtitle:
        "Writing from Puebla and beyond on accessibility, native systems, and building software with care.",
      portfolioCta: "Visit azuanymila.me",
      linkedinLabel: "LinkedIn",
      githubLabel: "GitHub",
      rssLabel: "RSS feed",
      emailLabel: "Send an email",
      puzzleOpen: "Join the two puzzle pieces",
      puzzleJoined: "Separate the two puzzle pieces",
      credit: "Built by Azuany Mila",
      backToTop: "Back to top",
    },
    notFound: {
      title: "This page isn’t in the notebook.",
      subtitle:
        "The entry may have moved or hasn’t been written yet. Head back to the index or visit the main portfolio.",
      backHome: "Back to writing",
      visitPortfolio: "Visit portfolio",
    },
  },
  es: {
    skipLink: "Ir al contenido",
    sidebar: {
      primaryLabel: "Navegación del cuaderno",
      homeLabel: "Inicio de readme.",
      colophon:
        "Bitácoras de proyectos, decisiones de arquitectura y notas breves de ingeniería por Azuany Mila.",
      writing: "Todos los escritos",
      portfolio: "Portafolio",
      rss: "RSS",
      menuOpen: "Abrir menú",
      menuClose: "Cerrar menú",
      formatHeading: "Formato",
      topicsHeading: "Temas",
      switchToDark: "Cambiar a tema oscuro",
      switchToLight: "Cambiar a tema claro",
    },
    home: {
      title: "Notas sobre cómo encajan las piezas.",
      subtitle:
        "Bitácoras de proyectos, decisiones de arquitectura y notas breves de ingeniería — el cuaderno que acompaña a mi portafolio.",
      filterFormatLabel: "Filtrar por formato",
      filterTopicLabel: "Filtrar por tema",
      formats: {
        all: "Todos los escritos",
        "build-log": "Bitácoras",
        note: "Notas",
      },
      allTopics: "Todos los temas",
      featuredLabel: "Bitácora destacada",
      indexHeading: "Escritos y notas",
      readMore: "Leer entrada",
      emptyTitle: "Aún no hay entradas con esos filtros.",
      emptyAction: "Restablecer filtros",
      countSingular: "entrada",
      countPlural: "entradas",
    },
    article: {
      backToWriting: "Todos los escritos",
      onThisPage: "En esta página",
      minRead: "min de lectura",
      buildLog: "Bitácora",
      note: "Nota",
      viewProject: "Proyecto relacionado",
      onlyInEn: "Disponible por ahora en inglés",
      onlyInEs: "Disponible solo en español",
      previous: "Anterior",
      next: "Siguiente",
      copyCode: "Copiar",
      copiedCode: "Copiado",
      prevSlide: "Figura anterior",
      nextSlide: "Figura siguiente",
    },
    footer: {
      heading: "Sigue leyendo, o escríbeme",
      subtitle:
        "Escribiendo desde Puebla sobre accesibilidad, sistemas nativos y cómo construir software con intención.",
      portfolioCta: "Visitar azuanymila.me",
      linkedinLabel: "LinkedIn",
      githubLabel: "GitHub",
      rssLabel: "Feed RSS",
      emailLabel: "Enviar un correo",
      puzzleOpen: "Unir las dos piezas del rompecabezas",
      puzzleJoined: "Separar las dos piezas del rompecabezas",
      credit: "Hecho por Azuany Mila",
      backToTop: "Volver arriba",
    },
    notFound: {
      title: "Esta página no está en el cuaderno.",
      subtitle:
        "Puede que la entrada se haya movido o aún no exista. Regresa al índice o visita el portafolio principal.",
      backHome: "Volver a escritos",
      visitPortfolio: "Visitar portafolio",
    },
  },
} as const;

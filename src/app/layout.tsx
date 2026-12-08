import type { Metadata, Viewport } from "next";
import {
  JetBrains_Mono,
  Newsreader,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { SITE_META } from "@/data/site";
import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { SkipLink } from "@/components/SkipLink";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-editorial",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_META.url),
  title: {
    default: SITE_META.title,
    template: "%s — readme.azuanymila.me",
  },
  description: SITE_META.description,
  authors: [{ name: SITE_META.author, url: SITE_META.portfolioUrl }],
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": SITE_META.rssPath,
    },
  },
  openGraph: {
    type: "website",
    siteName: SITE_META.title,
    title: SITE_META.title,
    description: SITE_META.description,
    url: SITE_META.url,
  },
  twitter: {
    card: "summary",
    title: SITE_META.title,
    description: SITE_META.description,
  },
  icons: {
    icon: "/logo.svg",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF9F6" },
    { media: "(prefers-color-scheme: dark)", color: "#191625" },
  ],
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('azuany-readme-theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      id="top"
      suppressHydrationWarning
      className={`${newsreader.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="bg-paper font-sans text-ink antialiased">
        <ThemeProvider>
          <LanguageProvider>
            <SkipLink />
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

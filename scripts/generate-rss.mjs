import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const SITE_URL = "https://readme.azuanymila.me";
const POSTS_DIR = path.join(process.cwd(), "content", "posts");
const OUTPUT_PATH = path.join(process.cwd(), "public", "rss.xml");
const SITEMAP_PATH = path.join(process.cwd(), "public", "sitemap.xml");

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function collectPosts() {
  if (!fs.existsSync(POSTS_DIR)) return [];

  const dirs = fs
    .readdirSync(POSTS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory());

  const items = [];

  for (const dir of dirs) {
    const enPath = path.join(POSTS_DIR, dir.name, "en.mdx");
    const esPath = path.join(POSTS_DIR, dir.name, "es.mdx");
    const filePath = fs.existsSync(enPath) ? enPath : fs.existsSync(esPath) ? esPath : null;
    if (!filePath) continue;

    const { data } = matter(fs.readFileSync(filePath, "utf8"));
    if (data.draft) continue;

    items.push({
      slug: dir.name,
      title: String(data.title ?? dir.name),
      summary: String(data.summary ?? ""),
      date: String(data.date ?? "2026-01-01"),
    });
  }

  return items.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

const items = collectPosts();

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>readme. — Azuany Mila</title>
    <link>${SITE_URL}</link>
    <description>Project build logs, architecture notes, and accessibility write-ups by Azuany Mila.</description>
    <language>en</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${items
  .map(
    (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${SITE_URL}/posts/${item.slug}</link>
      <guid isPermaLink="true">${SITE_URL}/posts/${item.slug}</guid>
      <pubDate>${new Date(`${item.date}T12:00:00Z`).toUTCString()}</pubDate>
      <description>${escapeXml(item.summary)}</description>
    </item>`,
  )
  .join("\n")}
  </channel>
</rss>
`;

fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
fs.writeFileSync(OUTPUT_PATH, xml, "utf8");
console.log(`Generated ${OUTPUT_PATH} (${items.length} entries)`);

const latestDate = items[0]?.date ?? new Date().toISOString().slice(0, 10);
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${latestDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
${items
  .map(
    (item) => `  <url>
    <loc>${SITE_URL}/posts/${item.slug}</loc>
    <lastmod>${item.date}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;

fs.writeFileSync(SITEMAP_PATH, sitemapXml, "utf8");
console.log(`Generated ${SITEMAP_PATH} (${items.length + 1} URLs)`);

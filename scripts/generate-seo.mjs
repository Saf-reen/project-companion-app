// Regenerates public/robots.txt and public/sitemap.xml before every build.
// Run automatically by `npm run build` (see package.json).
//
// There is no domain yet, so SITE_URL falls back to a clearly-fake
// placeholder. Once a domain is bought, set SITE_URL (and VITE_SITE_URL,
// used by the app itself — see src/config/config.ts) in the deploy
// environment and these files will pick up the real domain automatically.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = resolve(__dirname, "../public");

const siteUrl = (process.env.SITE_URL || process.env.VITE_SITE_URL || "https://example.com").replace(
  /\/+$/,
  "",
);

if (siteUrl === "https://example.com") {
  console.warn(
    "[generate-seo] No SITE_URL set — writing robots.txt/sitemap.xml with the https://example.com placeholder. " +
      "Set SITE_URL once a real domain exists.",
  );
}

// Keep in sync with the routes in src/routes/ (excluding __root).
const ROUTES = ["/", "/advertise", "/contact", "/privacy", "/terms"];

const today = new Date().toISOString().slice(0, 10);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(
  (path) => `  <url>
    <loc>${siteUrl}${path}</loc>
    <lastmod>${today}</lastmod>
  </url>`,
).join("\n")}
</urlset>
`;

const robots = `User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Twitterbot
Allow: /

User-agent: facebookexternalhit
Allow: /

User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

writeFileSync(resolve(publicDir, "sitemap.xml"), sitemap);
writeFileSync(resolve(publicDir, "robots.txt"), robots);

console.log(`[generate-seo] Wrote public/sitemap.xml and public/robots.txt for ${siteUrl}`);

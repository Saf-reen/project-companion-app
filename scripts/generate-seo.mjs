// Regenerates public/robots.txt and public/sitemap.xml before every build.
// Run automatically by `npm run build` (see package.json).
//
// SITE_URL falls back to https://www.qrlpro.com (the canonical domain —
// qrlpro.com without www redirects to it). To use another domain (for
// example on a staging site), set SITE_URL (and VITE_SITE_URL, used by the
// app itself — see src/config/config.ts) in the deploy environment.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = resolve(__dirname, "../public");

const siteUrl = (
  process.env.SITE_URL ||
  process.env.VITE_SITE_URL ||
  "https://www.qrlpro.com"
).replace(/\/+$/, "");

if (!process.env.SITE_URL && !process.env.VITE_SITE_URL) {
  console.warn(
    "[generate-seo] No SITE_URL set — using the default https://www.qrlpro.com in robots.txt/sitemap.xml. " +
      "Set SITE_URL in your host's environment settings to override it.",
  );
}

// Keep in sync with the routes in src/routes/ (excluding __root), and with
// the copy of this list in scripts/submit-indexnow.mjs.
const ROUTES = [
  "/",
  "/link-to-qr-code-generator",
  "/wifi-qr-code-generator",
  "/whatsapp-qr-code-generator",
  "/text-qr-code-generator",
  "/qr-code-reader",
  "/qr-code-size-calculator",
  "/how-to-scan-a-qr-code",
  "/static-vs-dynamic-qr-codes",
  "/qr-code-safety",
  "/qr-codes-for-restaurant-menus",
  "/qr-codes-for-business-cards",
  "/qr-codes-for-weddings-and-events",
  "/qr-codes-for-product-packaging",
  "/about",
  "/advertise",
  "/how-we-make-money",
  "/contact",
  "/privacy",
  "/terms",
];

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

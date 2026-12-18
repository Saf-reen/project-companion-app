// Pushes the site's URLs to Bing (and other IndexNow partners: Yandex,
// Naver, Seznam) via the IndexNow protocol, instead of waiting for the next
// crawl. Run manually after a deploy that changes page content:
//   npm run indexnow
//
// Needs the key file this was set up with to stay published at
// https://<site>/<key>.txt (see public/<key>.txt) — IndexNow checks that
// file matches the key sent below before accepting the submission.
//
// Keep ROUTES in sync with the one in scripts/generate-seo.mjs.
const KEY = "fa54895c8321795bfc88ff80fe5501c7";

const siteUrl = (
  process.env.SITE_URL ||
  process.env.VITE_SITE_URL ||
  "https://www.qrlpro.com"
).replace(/\/+$/, "");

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

const body = {
  host: new URL(siteUrl).host,
  key: KEY,
  keyLocation: `${siteUrl}/${KEY}.txt`,
  urlList: ROUTES.map((path) => `${siteUrl}${path}`),
};

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(body),
});

if (res.ok) {
  console.log(`[indexnow] Submitted ${ROUTES.length} URLs for ${siteUrl} — status ${res.status}`);
} else {
  console.error(
    `[indexnow] Submission failed — status ${res.status} ${res.statusText}\n${await res.text()}`,
  );
  process.exitCode = 1;
}

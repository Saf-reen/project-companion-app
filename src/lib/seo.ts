import { SITE } from "@/config/config";

/**
 * Builds the meta + link tags for a route's `head()`: title, description,
 * canonical URL, Open Graph and Twitter Card tags. Keeps every page
 * consistent and gives them a single place to update once a real domain
 * and brand name are set (see SITE in config.ts).
 */
/** Title for the home page and the root fallback. Keep in sync with index.html. */
export const HOME_TITLE = `Free QR Code Generator Online — No Sign-Up, Never Expires | ${SITE.name}`;

export function pageMeta(
  path: string,
  title: string,
  description: string,
  opts?: { type?: "website" | "article" },
) {
  const url = `${SITE.url}${path === "/" ? "" : path}`;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow" },
      { property: "og:site_name", content: SITE.name },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: opts?.type ?? "website" },
      { property: "og:url", content: url },
      { property: "og:image", content: `${SITE.url}${SITE.ogImage}` },
      { name: "twitter:card", content: "summary_large_image" },
      ...(SITE.twitterHandle ? [{ name: "twitter:site", content: SITE.twitterHandle }] : []),
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: `${SITE.url}${SITE.ogImage}` },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

import type { QrOptions } from "@/types";

/**
 * Site identity, used everywhere a brand name/URL is needed (page titles,
 * Open Graph tags, JSON-LD, sitemap, robots.txt).
 *
 * "QRL" and the example.com URL below are placeholders — there is no
 * final name or domain yet. Rename here (and set VITE_SITE_URL once a
 * domain is bought) and it propagates everywhere; nothing else in the app
 * should hardcode the brand name or a site URL.
 */
export const SITE = {
  name: "QRL",
  url:
    (import.meta.env["VITE_SITE_URL"] as string | undefined)?.replace(/\/+$/, "") ||
    "https://example.com",
  description:
    "Free QR code generator for links, Wi-Fi, text and WhatsApp. No sign-up, no accounts, unlimited, and codes never expire.",
  /** 1200x630 social preview image. Add public/og-image.png and this becomes real; until then it 404s harmlessly. */
  ogImage: "/og-image.png",
  /** Set once a social account exists, e.g. "@QRL". Left unset for now. */
  twitterHandle: undefined as string | undefined,
};

/** Contact address for advertising and general inquiries. Shown on the site; no backend involved. */
export const ADVERTISE_EMAIL = "quickresponselink@gmail.com";
export const CONTACT_EMAIL = "quickresponselink@gmail.com";

export interface AdSlotContent {
  /** Image shown for the ad. Leave unset to show the placeholder. */
  imageUrl?: string;
  /** Destination when the ad image is clicked. */
  href?: string;
  /** Advertiser name, used for the image's alt text. */
  advertiser?: string;
}

/**
 * Static ad placements, keyed by slot id. Fill in an entry here once an
 * advertiser is onboarded (see the /advertise page) — no code changes
 * needed beyond this file, no backend, no ad server.
 *
 * Inline slots (e.g. "home-below-generator", "home-faq-sidebar") render an
 * "advertise with us" placeholder when empty. The two site-wide slots below
 * render nothing until configured, so visitors are never shown an ad for
 * no reason:
 *   - "global-popup": a dismissible modal ad shown once per browser
 *     session, a few seconds after the page loads.
 *   - "global-sticky-bottom": a slim ad bar pinned to the bottom of the
 *     viewport, dismissible for the session.
 */
export const AD_SLOTS: Record<string, AdSlotContent> = {};

export const DEFAULT_QR_OPTIONS: QrOptions = {
  foreground: "#0f172a",
  background: "#ffffff",
  size: 512,
  margin: 4,
  errorCorrection: "M",
};

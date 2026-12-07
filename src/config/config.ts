import type { QrOptions } from "@/types";

/**
 * Site identity, used everywhere a brand name/URL is needed (page titles,
 * Open Graph tags, JSON-LD, sitemap, robots.txt).
 *
 * The brand name (QRL) and domain (qrlpro.com) live here. Change them here
 * (and set VITE_SITE_URL in your host's environment settings) and they
 * propagate everywhere; nothing else in the app should hardcode the brand
 * name or a site URL.
 */
export const SITE = {
  name: "QRL",
  url:
    (import.meta.env["VITE_SITE_URL"] as string | undefined)?.replace(/\/+$/, "") ||
    "https://www.qrlpro.com",
  description:
    "Create and scan free QR codes online for links, Wi-Fi, text and WhatsApp in seconds. No sign-up, no watermark, unlimited — and your codes never expire.",
  /** 1200x630 social preview image, stored at public/og-image.png. */
  ogImage: "/og-image.png",
  /** Set once a social account exists, e.g. "@QRL". Left unset for now. */
  twitterHandle: undefined as string | undefined,
};

/** Contact address for advertising and general inquiries. Shown on the site; no backend involved. */
export const ADVERTISE_EMAIL = "quickresponselink@gmail.com";
export const CONTACT_EMAIL = "quickresponselink@gmail.com";

/**
 * Optional form service for the Contact and Advertise forms (e.g. a Formspree
 * endpoint such as https://formspree.io/f/xxxxxxx). When empty, the forms fall
 * back to opening the visitor's email app. Set VITE_FORM_ENDPOINT in your host's
 * environment settings. Web3Forms also needs VITE_FORM_ACCESS_KEY.
 */
export const FORM_ENDPOINT = (import.meta.env["VITE_FORM_ENDPOINT"] as string | undefined) || "";
export const FORM_ACCESS_KEY =
  (import.meta.env["VITE_FORM_ACCESS_KEY"] as string | undefined) || "";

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

import type { QrOptions } from "@/types";

/** Contact address for advertising and general inquiries. Shown on the site; no backend involved. */
export const ADVERTISE_EMAIL = "ads@example.com";
export const CONTACT_EMAIL = "hello@example.com";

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

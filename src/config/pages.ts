/**
 * Pages that exist mainly to be found in search and linked from the home page,
 * the footer and each other. Add a route file, then add it here (and to ROUTES
 * in scripts/generate-seo.mjs so it appears in the sitemap).
 */
export const GENERATOR_PAGES = [
  {
    to: "/link-to-qr-code-generator",
    label: "Link (URL) to QR code",
    desc: "Turn a website address into a QR code and make your webpage easier to access.",
  },
  {
    to: "/wifi-qr-code-generator",
    label: "Wi-Fi QR code",
    desc: "Let guests and visitors connect to your wireless network without typing the password.",
  },
  {
    to: "/whatsapp-qr-code-generator",
    label: "WhatsApp QR code",
    desc: "Make it easier for customers and contacts to start a conversation with you.",
  },
  {
    to: "/text-qr-code-generator",
    label: "Text to QR code",
    desc: "Convert a message, instruction or important information into a scannable QR code.",
  },
] as const;

export const TOOL_PAGES = [
  {
    to: "/qr-code-reader",
    label: "QR code reader / scanner",
    desc: "Have a QR code saved as an image? Upload it or use your camera to read the information encoded in it.",
  },
  {
    to: "/qr-code-size-calculator",
    label: "QR code size calculator",
    desc: "Planning to print your QR code on a poster, business card or product label? Estimate a suitable size here.",
  },
] as const;

export const GUIDE_PAGES = [
  { to: "/how-to-scan-a-qr-code", label: "How to scan a QR code" },
  { to: "/static-vs-dynamic-qr-codes", label: "Static vs dynamic QR codes" },
  { to: "/qr-code-safety", label: "Are QR codes safe?" },
] as const;

export const USE_CASE_PAGES = [
  {
    to: "/qr-codes-for-restaurant-menus",
    label: "QR codes for restaurant menus",
    desc: "Link a table tent or sticker to your menu online.",
  },
  {
    to: "/qr-codes-for-business-cards",
    label: "QR codes for business cards",
    desc: "Open your LinkedIn, portfolio or booking page with one scan.",
  },
  {
    to: "/qr-codes-for-weddings-and-events",
    label: "QR codes for weddings & events",
    desc: "Link invitations to your RSVP, website or a shared photo album.",
  },
  {
    to: "/qr-codes-for-product-packaging",
    label: "QR codes for product packaging",
    desc: "Add instructions, warranty registration or reviews to a label.",
  },
] as const;

/**
 * Pages that exist mainly to be found in search and linked from the home page,
 * the footer and each other. Add a route file, then add it here (and to ROUTES
 * in scripts/generate-seo.mjs so it appears in the sitemap).
 */
export const GENERATOR_PAGES = [
  {
    to: "/link-to-qr-code-generator",
    label: "Link (URL) to QR code",
    desc: "Turn any web address into a QR code.",
  },
  {
    to: "/wifi-qr-code-generator",
    label: "Wi-Fi QR code",
    desc: "Let guests join your network with one scan.",
  },
  {
    to: "/whatsapp-qr-code-generator",
    label: "WhatsApp QR code",
    desc: "Open a chat with you or your business.",
  },
  {
    to: "/text-qr-code-generator",
    label: "Text to QR code",
    desc: "Turn plain text into a scannable code.",
  },
] as const;

export const TOOL_PAGES = [
  {
    to: "/qr-code-reader",
    label: "QR code reader / scanner",
    desc: "Scan with your camera or upload an image to decode a QR code.",
  },
  {
    to: "/qr-code-size-calculator",
    label: "QR code size calculator",
    desc: "Get the right print size for how far away people will scan.",
  },
] as const;

export const GUIDE_PAGES = [
  { to: "/how-to-scan-a-qr-code", label: "How to scan a QR code" },
  { to: "/static-vs-dynamic-qr-codes", label: "Static vs dynamic QR codes" },
  { to: "/qr-code-safety", label: "Are QR codes safe?" },
] as const;

import { createFileRoute } from "@tanstack/react-router";
import { QrReader } from "@/components/qr/QrReader";
import { SeoPage, type SeoSection } from "@/components/seo/SeoPage";
import { SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const TITLE = `Free QR Code Reader & Scanner Online | ${SITE.name}`;
const DESC =
  "Read or scan any QR code online for free, with your camera or by uploading an image. Decoding happens in your browser, so nothing is uploaded anywhere.";

export const Route = createFileRoute("/qr-code-reader")({
  head: () => pageMeta("/qr-code-reader", TITLE, DESC),
  component: Page,
});

const SECTIONS: SeoSection[] = [
  {
    heading: "How to read a QR code online",
    paragraphs: [
      'Press "Scan with camera" and point your phone or laptop camera at the code, or press "Upload an image" to decode one from a photo or screenshot already on your device. The result appears as soon as it\'s found.',
      'If the result looks like a link, an "Open link" button appears so you can visit it directly. Otherwise, use "Copy" to grab the raw decoded text — useful for Wi-Fi details, plain text, or anything else encoded in the code.',
    ],
  },
  {
    heading: "Your image never leaves your device",
    paragraphs: [
      `${SITE.name} decodes QR codes entirely in your browser, the same way it checks that generated codes scan. Nothing you scan or upload is sent to a server — there's no account, no upload step and no history kept anywhere.`,
    ],
  },
  {
    heading: "If a code won't scan",
    paragraphs: [
      "Make sure the whole code is in frame and in focus, with even lighting and no glare. For an uploaded photo, crop it closer to the code if there's a lot of empty space around it. A code that's damaged, too small, or printed with too little contrast can be unreadable even to a phone's own camera.",
    ],
  },
];

const FAQ: [string, string][] = [
  [
    "Is this QR code reader free?",
    "Yes, it's free and unlimited, with no sign-up and no limit on how many codes you can scan.",
  ],
  [
    "Does it work without a camera?",
    "Yes — upload a photo or screenshot that contains a QR code instead, and it's decoded the same way.",
  ],
  [
    "Is my scan uploaded anywhere?",
    "No. Decoding happens locally in your browser; the image or camera frame is never sent anywhere.",
  ],
  [
    "Can it read damaged QR codes?",
    "Codes with higher error correction tolerate some damage, but a badly damaged, low-contrast, or very small code may not decode.",
  ],
];

function Page() {
  return (
    <SeoPage
      path="/qr-code-reader"
      h1="Free QR Code Reader & Scanner"
      intro="Scan with your camera or upload an image to decode any QR code. Runs entirely in your browser — nothing is uploaded."
      tool={<QrReader />}
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}

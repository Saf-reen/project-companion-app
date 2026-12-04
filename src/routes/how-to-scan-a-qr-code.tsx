import { createFileRoute } from "@tanstack/react-router";
import { SeoPage, type SeoSection } from "@/components/seo/SeoPage";
import { SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const TITLE = `How to Scan a QR Code on iPhone and Android | ${SITE.name}`;
const DESC =
  "Step-by-step help for scanning a QR code with an iPhone or Android camera, plus fixes for when a code won't scan.";

export const Route = createFileRoute("/how-to-scan-a-qr-code")({
  head: () => pageMeta("/how-to-scan-a-qr-code", TITLE, DESC),
  component: Page,
});

const SECTIONS: SeoSection[] = [
  {
    heading: "Scan a QR code on iPhone",
    paragraphs: [
      "Open the Camera app and point it at the QR code so the whole code is in view. Hold the phone steady for a moment. A banner appears at the top of the screen showing where the code leads. Tap the banner to open it.",
    ],
  },
  {
    heading: "Scan a QR code on Android",
    paragraphs: [
      "Most Android phones from recent years scan codes straight from the Camera app: open it, point it at the code and tap the link that appears. If nothing happens, look for a Scan QR codes setting in the camera settings, or use Google Lens, which is part of the Google app on most phones.",
    ],
  },
  {
    heading: "Scan a QR code from a screenshot or photo",
    paragraphs: [
      "If the code is on your screen, you can't point a camera at it. On many recent iPhones, open the picture in Photos and tap the code that is recognized. On Android, open the image in Google Lens. A second phone or a printed copy also works.",
    ],
  },
  {
    heading: "If a QR code won't scan",
    paragraphs: [
      "Check the light first, and avoid glare or shadows across the code. Move closer or further away until it is sharp, and wipe your camera lens. Codes that are very small, blurry or low in contrast can be hard to read, and some codes with light patterns on a dark background don't work in every app.",
      "If you made the code yourself, print it larger, use dark colors on a light background and leave a clear margin around it.",
    ],
  },
  {
    heading: "Stay safe when you scan",
    paragraphs: [
      "Look at the web address shown before you open it, because a code can lead anywhere. Our guide on QR code safety explains what to check.",
    ],
  },
];

const FAQ: [string, string][] = [
  [
    "Do I need a special app to scan QR codes?",
    "Usually not. The camera app on recent iPhones and Android phones reads QR codes.",
  ],
  [
    "Does scanning use data?",
    "The scan itself doesn't. Opening the link it contains uses data like any other web page.",
  ],
  [
    "Can I scan a QR code on a computer?",
    "A webcam can't point at a code the way a phone can, so the easiest way is to scan with your phone and open the link there.",
  ],
];

function Page() {
  return (
    <SeoPage
      path="/how-to-scan-a-qr-code"
      h1="How to Scan a QR Code on iPhone and Android"
      intro="Scanning a QR code takes a few seconds with the camera already on your phone. Here is how, and what to do when it doesn't work."
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { SeoPage, type SeoSection } from "@/components/seo/SeoPage";
import { SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const TITLE = `Free Text to QR Code Generator Online — No Sign-Up | ${SITE.name}`;
const DESC =
  "Turn any plain text or message into a QR code online. Free, no sign-up, generated in your browser so your text stays private.";

export const Route = createFileRoute("/text-qr-code-generator")({
  head: () => pageMeta("/text-qr-code-generator", TITLE, DESC),
  component: Page,
});

const SECTIONS: SeoSection[] = [
  {
    heading: "How to turn text into a QR code",
    paragraphs: [
      "Pick the Text tab above, type or paste your text, and press Generate. The code appears next to the form, and you can download it as a PNG or SVG. Scanning it shows the text on the phone screen.",
    ],
  },
  {
    heading: "How much text fits",
    paragraphs: [
      "A QR code can hold a few thousand characters at most, but shorter text gives a simpler code that scans more reliably. A higher error correction level makes the code more forgiving of damage, though it also reduces how much text fits.",
    ],
  },
  {
    heading: "Text or link?",
    paragraphs: [
      "If you want people to open a web page, use the link QR code generator instead. Phones recognize a link and offer to open it. A text code simply shows the words, and the person can then read, copy or search them.",
    ],
  },
  {
    heading: "Ideas for text QR codes",
    paragraphs: [
      "People use text codes for serial numbers, inventory labels, short instructions, coupon codes, classroom activities and puzzles. Because the text is stored in the code itself, it works without an internet connection.",
    ],
  },
];

const FAQ: [string, string][] = [
  [
    "Is my text sent to a server?",
    "No. The code is generated in your browser, so your text stays on your device.",
  ],
  [
    "Is there a length limit?",
    "Yes. QR codes hold a few thousand characters at most, and shorter text scans more reliably.",
  ],
  [
    "Will it work without internet?",
    "Yes. A phone can read text from the code without a connection, because the text is inside the code.",
  ],
  ["Does the code expire?", "No. Static codes keep working forever."],
];

function Page() {
  return (
    <SeoPage
      path="/text-qr-code-generator"
      h1="Free Text to QR Code Generator"
      intro="Turn any plain text, such as a note, a code or a short message, into a QR code. Free, with no sign-up."
      initialType="text"
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}

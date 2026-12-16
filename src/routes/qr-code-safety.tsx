import { createFileRoute } from "@tanstack/react-router";
import { SeoPage, type SeoSection } from "@/components/seo/SeoPage";
import { SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const TITLE = `Are QR Codes Safe? How to Avoid QR Code Scams | ${SITE.name}`;
const DESC =
  "QR codes are safe to scan if you check where they lead. Learn how QR code scams work and how to protect yourself.";

export const Route = createFileRoute("/qr-code-safety")({
  head: () => pageMeta("/qr-code-safety", TITLE, DESC),
  component: Page,
});

const SECTIONS: SeoSection[] = [
  {
    heading: "How QR code scams work",
    paragraphs: [
      "Scammers sometimes stick a fake QR code over a real one, for example on a parking meter, a poster or a restaurant table. Others send codes in emails and messages. The code leads to a fake page that asks for payment details, passwords or an app install. This is sometimes called quishing, short for QR phishing.",
    ],
  },
  {
    heading: "Check before you open",
    paragraphs: [
      "Your phone shows the web address before it opens. Read it. Look for spelling tricks, extra words or an address that doesn't match the business. A padlock or https:// at the start does not prove a site is trustworthy, because scam sites can use it too.",
      "Be careful when a code asks you to log in, pay, or install something you didn't expect. If in doubt, type the company's address yourself instead.",
    ],
  },
  {
    heading: "Look at the code itself",
    paragraphs: [
      "In public places, check that the code isn't a sticker placed on top of another one. If a code is on a parking meter, a package or a letter you weren't expecting, be careful before you scan it.",
    ],
  },
  {
    heading: "If you make QR codes for others",
    paragraphs: [
      "Print your web address in words under the code so people can check it. Keep the code in a place where it can't easily be covered. Because QRLPro codes are static, nothing about them can be changed later by us or by anyone else.",
    ],
  },
];

const FAQ: [string, string][] = [
  [
    "Can scanning a QR code hack my phone?",
    "Scanning alone only reads the code. The risk comes from the page it opens, so don't enter passwords or payment details on a page you don't trust.",
  ],
  [
    "How can I tell where a code leads?",
    "Your phone shows the web address before it opens. Read it before you tap.",
  ],
  [
    "Are the codes made with QRLPro safe?",
    "Codes made here contain only what you type, with no tracking or redirect through our servers.",
  ],
];

function Page() {
  return (
    <SeoPage
      path="/qr-code-safety"
      h1="Are QR Codes Safe? How to Avoid QR Code Scams"
      intro="A QR code is just a way to carry a link, so the risk depends on where the link leads. Here is how to scan with confidence."
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}

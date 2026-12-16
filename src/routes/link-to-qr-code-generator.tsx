import { createFileRoute } from "@tanstack/react-router";
import { SeoPage, type SeoSection } from "@/components/seo/SeoPage";
import { SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const TITLE = `Free URL to QR Code Generator Online — No Sign-Up | ${SITE.name}`;
const DESC =
  "Turn any link or website URL into a QR code online in seconds. Free, no sign-up, no watermark — and your code never expires. Download as PNG or SVG.";

export const Route = createFileRoute("/link-to-qr-code-generator")({
  head: () => pageMeta("/link-to-qr-code-generator", TITLE, DESC),
  component: Page,
});

const SECTIONS: SeoSection[] = [
  {
    heading: "How to turn a link into a QR code",
    paragraphs: [
      "Paste or type the web address into the box above. You don't need to add https:// yourself, because QRLPro adds it for you. Press Generate, check the live preview, and download the finished code as a PNG for screens and documents, or as an SVG for sharp printing at any size.",
      "Use the Customize panel to change the colors, size and margin. A dark code on a light background scans best, and a margin of 4 modules or more helps phones find the edges of the code.",
    ],
  },
  {
    heading: "Why these codes never expire",
    paragraphs: [
      "QRLPro makes static QR codes. Your web address is written directly into the pattern, so a scan takes people straight to your page. There is no middle server that can be switched off, no subscription to renew, and nothing that can break after a few months.",
      "The trade-off is that a static code can't be edited later and can't count scans. If your link might change, point the code at a page you control and update that page instead. Our guide on static vs dynamic QR codes explains the difference in more detail.",
    ],
  },
  {
    heading: "Tips for a code that scans every time",
    paragraphs: [
      "Test the code with your own phone before you print it, and ideally with a second phone as well. Print it at least about 2 cm (0.8 inch) wide, and larger if people will scan from a distance. Shorter links make simpler codes, which are easier to scan on small prints.",
      "If the code will be printed on a rough or curved surface, or might get scuffed, raise the error correction level to Quartile or High. That adds redundancy so the code still reads when part of it is damaged.",
    ],
  },
  {
    heading: "Where people use link QR codes",
    paragraphs: [
      "Link QR codes work well on menus, flyers, posters, business cards, product packaging, event tickets and presentation slides. Anywhere you would otherwise ask someone to type a long address, a QR code saves them the effort.",
    ],
  },
];

const FAQ: [string, string][] = [
  [
    "Can I make a QR code for any website?",
    "Yes. Any public web address works, including social media profiles, online forms, maps and PDFs that are hosted online.",
  ],
  [
    "Do I have to type https://?",
    "No. If you enter a bare domain such as example.com, QRLPro adds https:// automatically.",
  ],
  [
    "Can I change the link after printing?",
    "No. A static code can't be changed once printed. Make a new code, or point the code at a page you can update.",
  ],
  ["Is there a limit on scans?", "No. Static codes have no scan limit, and we don't track scans."],
];

function Page() {
  return (
    <SeoPage
      path="/link-to-qr-code-generator"
      h1="Free Link to QR Code Generator"
      intro="Paste any web address and get a QR code you can download as PNG or SVG. No sign-up, no watermark, and the code never expires."
      initialType="url"
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}

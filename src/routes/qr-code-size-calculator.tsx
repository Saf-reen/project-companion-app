import { createFileRoute } from "@tanstack/react-router";
import { SizeCalculator } from "@/components/qr/SizeCalculator";
import { SeoPage, type SeoSection } from "@/components/seo/SeoPage";
import { SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const TITLE = `Free QR Code Size Calculator — What Size Should a QR Code Be? | ${SITE.name}`;
const DESC =
  "Work out what size your QR code should be printed at, based on how far away people will scan it, using the common one-tenth-of-distance rule.";

export const Route = createFileRoute("/qr-code-size-calculator")({
  head: () => pageMeta("/qr-code-size-calculator", TITLE, DESC),
  component: Page,
});

const SECTIONS: SeoSection[] = [
  {
    heading: "The one-tenth rule",
    paragraphs: [
      "A common rule of thumb for printed QR codes is that each side of the code should be at least one tenth of the distance people will scan it from. A code meant to be scanned from 2 meters away should be at least 20 cm per side; one on a business card, scanned from about 20 cm, can be as small as 2 cm.",
      "Enter your scanning distance above in whichever unit is easiest, and the calculator converts it for you.",
    ],
  },
  {
    heading: "Why distance matters more than you'd think",
    paragraphs: [
      "A phone camera needs the whole code — including its quiet-zone margin — in frame and roughly in focus to read it. A code that's technically scannable up close can be unreadable from across a room, which is exactly the situation on posters, billboards, storefront windows and signage mounted overhead.",
      "This rule is a starting point, not a guarantee. Low light, a cheap phone camera, low contrast, or a busy background all push the safe minimum size up. When in doubt, size up and test the actual printed code with a few different phones before committing to a large print run.",
    ],
  },
  {
    heading: "After you have a size",
    paragraphs: [
      'Use this alongside the generator\'s own checks: the Customize panel warns about low contrast or a too-thin margin, and the live preview shows a "Ready to print" badge once the pixel size, colors and margin all look safe for printing.',
    ],
  },
];

const FAQ: [string, string][] = [
  [
    "Where does the one-tenth rule come from?",
    "It's a long-standing rule of thumb in the QR code and signage industry, not a technical limit — it balances typical phone camera resolution and focus distance against legibility.",
  ],
  [
    "What if my code has a logo in the center?",
    "Size up a little. A logo covers part of the code, and a slightly larger print keeps the remaining pattern easy for a camera to resolve from the same distance.",
  ],
  [
    "Does this account for low light or a cheap camera?",
    "No — it's a baseline. In poor lighting, or for prints people will scan with older phones, use a size noticeably larger than the calculator suggests.",
  ],
];

function Page() {
  return (
    <SeoPage
      path="/qr-code-size-calculator"
      h1="Free QR Code Size Calculator"
      intro="Enter how far away people will scan from, and get a recommended print size using the common one-tenth-of-distance rule."
      tool={<SizeCalculator />}
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}

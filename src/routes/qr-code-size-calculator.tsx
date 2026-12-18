import { createFileRoute } from "@tanstack/react-router";
import { SizeCalculator } from "@/components/qr/SizeCalculator";
import { SeoPage, type SeoSection } from "@/components/seo/SeoPage";
import { SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const TITLE = `Free QR Code Size Calculator Online | ${SITE.name}`;
const DESC =
  "Calculate the ideal QR code print size based on scanning distance. Get quick recommendations for business cards, posters, banners and more.";

export const Route = createFileRoute("/qr-code-size-calculator")({
  head: () => pageMeta("/qr-code-size-calculator", TITLE, DESC),
  component: Page,
});

const SECTIONS: SeoSection[] = [
  {
    heading: "The One-Tenth Rule: A Simple Way to Estimate QR Code Size",
    paragraphs: [
      "A useful starting point when planning your QR code dimensions is the one-tenth rule: make the QR code approximately one-tenth as large as the distance from which someone will scan it. For example, a 50 cm scanning distance suggests roughly a 5 cm code, 100 cm suggests 10 cm, 200 cm suggests 20 cm, and 300 cm suggests 30 cm.",
      "These measurements can help you plan QR codes for menus, posters, product displays and other printed materials. However, the final size may vary depending on the QR code design, printing quality, lighting and smartphone camera.",
    ],
  },
  {
    heading: "Why Scanning Distance Matters",
    paragraphs: [
      "A person scanning from nearby can read a smaller design just fine, but as the distance increases, the code generally needs more space so the camera can recognize its pattern clearly. Before choosing dimensions, think about where the code will be displayed and how far away people are likely to stand — a tabletop menu has different requirements from a wall, shopfront or event banner.",
      "Print quality, lighting, contrast, the quiet-zone margin around the code, and the scanning phone's camera can all affect scanning as well.",
    ],
  },
  {
    heading: "What to Do After Calculating Your QR Code Size",
    paragraphs: [
      "Once you have an estimated size, create your QR code and check how it looks at the dimensions you plan to print. Print one sample and scan it from the distance your visitors are likely to stand, ideally with a few different smartphones.",
      "Choose colors with good contrast, a dark pattern on a light background is generally dependable. If adding a logo, keep it small enough to avoid interfering with scanning, and leave enough clear margin around the code. Check the final print is sharp, properly sized and free from distortion before producing multiple copies.",
    ],
  },
];

const FAQ: [string, string][] = [
  [
    "Where does the one-tenth rule come from?",
    "The one-tenth rule is a commonly used practical guideline for estimating QR code dimensions based on scanning distance. It provides a starting point for planning printed codes, but it is not a universal standard — actual scanning performance depends on print quality, camera capability, lighting and QR code complexity.",
  ],
  [
    "What if my QR code has a logo in the centre?",
    "A logo can help your QR code match your brand identity, but it also covers part of the pattern. Keep the logo reasonably small, use an appropriate error-correction level, and always test the finished design with different smartphones before printing it in quantity.",
  ],
  [
    "Does the calculator account for low light or a low-quality camera?",
    "The calculator estimates size based on scanning distance only — it does not measure lighting conditions or smartphone camera quality. If the code will be used in a dimly lit area or scanned from a longer distance, consider testing a slightly larger version under the actual conditions.",
  ],
];

function Page() {
  return (
    <SeoPage
      path="/qr-code-size-calculator"
      h1="Free QR Code Size Calculator"
      intro="Choosing the right size for a QR code is important if you want people to scan it without difficulty. Enter your expected scanning distance and get a recommended QR code size in seconds."
      tool={<SizeCalculator />}
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}

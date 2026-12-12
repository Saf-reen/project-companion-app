import { createFileRoute } from "@tanstack/react-router";
import { SeoPage, type SeoSection } from "@/components/seo/SeoPage";
import { SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const TITLE = `QR Codes for Product Packaging & Labels: Free Generator | ${SITE.name}`;
const DESC =
  "Add a QR code to product packaging for instructions, ingredients, warranty registration or reviews. Free, print-ready, and it never expires.";

export const Route = createFileRoute("/qr-codes-for-product-packaging")({
  head: () => pageMeta("/qr-codes-for-product-packaging", TITLE, DESC),
  component: Page,
});

const SECTIONS: SeoSection[] = [
  {
    heading: "What shoppers actually scan a product code for",
    paragraphs: [
      "On packaging, a QR code earns its space by doing something the label itself can't: longer instructions than fit in print, a video showing how to assemble or use the product, a warranty registration form, allergen or ingredient detail for a small package, or a link to leave a review after they've used it. A code that just repeats your homepage address rarely gets scanned twice.",
      "Pick one clear job for the code and put that address into the generator above. If you need more than one destination, a simple landing page with a few links works better than trying to fit several codes on one package.",
    ],
  },
  {
    heading: "Printing at the size packaging allows",
    paragraphs: [
      "Packaging often leaves far less room than a poster or flyer, so test the code at the actual size it'll be printed before committing to a full production run. As a rule of thumb, print a code no smaller than about 1.5–2 cm (0.6–0.8 inch) across, and larger still if the material is glossy, curved, or likely to be scanned under poor light such as a dim stockroom or delivery van.",
      "On curved surfaces like bottles or tubs, keep the code on the flattest available area, since a code wrapped around a strong curve distorts and scans less reliably.",
    ],
  },
  {
    heading: "Durability and error correction",
    paragraphs: [
      "Packaging gets handled, dropped, shrink-wrapped and sometimes left in a damp warehouse. Raise the code's error correction to Quartile or High in the Customize panel so it still scans even if part of it gets scuffed, creased, or covered by a price sticker. This makes the code itself slightly denser, so recheck the minimum print size afterward.",
    ],
  },
  {
    heading: "One code across a whole production run",
    paragraphs: [
      "Because this is a static code, one code works across the entire run of a product, whether that's a thousand units or a hundred thousand, as long as it points to a page you control and plan to keep live. If the product gets a major update, consider a new code with the revision, so returning customers who kept an old box don't land on an out-of-date page.",
    ],
  },
];

const FAQ: [string, string][] = [
  [
    "What should a product packaging QR code link to?",
    "Something the label itself can't do well: setup instructions, a how-to video, warranty registration, or a link to leave a review.",
  ],
  [
    "How small can the code be on packaging?",
    "About 1.5–2 cm (0.6–0.8 inch) across is a safe minimum. Always test a printed sample at the real size and material before a full production run.",
  ],
  [
    "Does the code need to be bigger on curved packaging like bottles?",
    "Yes, usually. Keep it on the flattest part of the package, and size it up a little since curvature distorts the pattern.",
  ],
  [
    "Can I reuse the same code across my whole product line?",
    "You can if every unit should point to the same page. If each product needs its own page, generate a separate code for each one.",
  ],
];

function Page() {
  return (
    <SeoPage
      path="/qr-codes-for-product-packaging"
      h1="QR Codes for Product Packaging & Labels"
      intro="Link packaging to setup instructions, a how-to video, warranty registration or reviews. Free, print-ready, and built to survive handling."
      initialType="url"
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}

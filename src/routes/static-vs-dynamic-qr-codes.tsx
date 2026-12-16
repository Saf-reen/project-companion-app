import { createFileRoute } from "@tanstack/react-router";
import { SeoPage, type SeoSection } from "@/components/seo/SeoPage";
import { SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const TITLE = `Static vs Dynamic QR Codes: Which to Use? | ${SITE.name}`;
const DESC =
  "What is the difference between static and dynamic QR codes, and which one is right for you? Pros, cons and when to choose each.";

export const Route = createFileRoute("/static-vs-dynamic-qr-codes")({
  head: () => pageMeta("/static-vs-dynamic-qr-codes", TITLE, DESC),
  component: Page,
});

const SECTIONS: SeoSection[] = [
  {
    heading: "What is a static QR code?",
    paragraphs: [
      "A static QR code stores your content, such as a web address, text or Wi-Fi details, directly in the pattern. When someone scans it, their phone reads the content straight from the code. Nothing sits in between, so the code works for as long as the destination exists.",
    ],
  },
  {
    heading: "What is a dynamic QR code?",
    paragraphs: [
      "A dynamic QR code contains a short web address that belongs to a service. That service redirects the visitor to your real destination. Because the redirect is controlled by the service, you can change the destination later and often see how many people scanned.",
    ],
  },
  {
    heading: "Pros and cons",
    paragraphs: [
      "Static codes are simple, free to keep and don't depend on any company staying online. Their limits are that you can't edit them and can't count scans. Dynamic codes can be edited and tracked, but they usually need an account, are often a paid service, and may stop working if you stop paying or the service shuts down.",
      "Dynamic codes also tend to be denser, which means they can be harder to scan at small sizes.",
    ],
  },
  {
    heading: "Which one should you pick?",
    paragraphs: [
      "Choose static if the destination won't change, such as a menu page, a Wi-Fi network or a link to your site, or if you want a code that keeps working without any ongoing cost. Choose dynamic if you are running a campaign where you need to update the destination or measure scans.",
      "QRLPro makes static codes. If your link might change, point the code at a page you control and update that page.",
    ],
  },
];

const FAQ: [string, string][] = [
  [
    "Which type is better for printing?",
    "Static codes are the safer choice for print that will last a long time, because they don't depend on an outside service.",
  ],
  [
    "Can I turn a static code into a dynamic one?",
    "No. They are built differently, so you would make a new code.",
  ],
  ["Does QRLPro track scans?", "No. QRLPro makes static codes and does not track scans."],
];

function Page() {
  return (
    <SeoPage
      path="/static-vs-dynamic-qr-codes"
      h1="Static vs Dynamic QR Codes: Which Should You Use?"
      intro="Static codes hold your content directly. Dynamic codes point to a redirect you can change. Here is how to choose."
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}

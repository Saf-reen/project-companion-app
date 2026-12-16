import { createFileRoute } from "@tanstack/react-router";
import { SeoPage, type SeoSection } from "@/components/seo/SeoPage";
import { SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const TITLE = `Free WhatsApp QR Code Generator Online — No Sign-Up | ${SITE.name}`;
const DESC =
  "Create a WhatsApp QR code online that opens a chat with you or your business, with an optional pre-filled message. Free, no sign-up.";

export const Route = createFileRoute("/whatsapp-qr-code-generator")({
  head: () => pageMeta("/whatsapp-qr-code-generator", TITLE, DESC),
  component: Page,
});

const SECTIONS: SeoSection[] = [
  {
    heading: "How to make a WhatsApp QR code",
    paragraphs: [
      "Enter the phone number including the country code, for example +1 555 123 4567. Spaces, dashes and the plus sign are fine. You can also add a message, which will already be typed into the chat when it opens. Press Generate and download the code.",
      "QRLPro turns your details into a standard WhatsApp chat link, so the code works with regular WhatsApp and WhatsApp Business numbers.",
    ],
  },
  {
    heading: "What happens when someone scans it",
    paragraphs: [
      "Their phone opens a WhatsApp chat with your number. If you added a message, it appears in the message box and they only have to press send. People who don't have WhatsApp installed are taken to a page where they can open or install it.",
    ],
  },
  {
    heading: "Good ways to use it",
    paragraphs: [
      "Shops can put the code on the counter for orders and questions. Restaurants can use it for reservations. Real estate agents can add it to for-sale signs, and event organizers can add it to posters so attendees can ask questions quickly.",
    ],
  },
  {
    heading: "A note on privacy",
    paragraphs: [
      "Your phone number is inside the code, so anyone who scans it can see it. If you don't want your personal number to be public, use a business number or a separate number for this purpose.",
    ],
  },
];

const FAQ: [string, string][] = [
  [
    "Do I need WhatsApp Business?",
    "No. The code works with a regular WhatsApp number as well as a WhatsApp Business number.",
  ],
  [
    "Can I pre-fill a message?",
    "Yes. Type it in the message field and it will already be in the chat box when the chat opens.",
  ],
  [
    "Can someone scan it without WhatsApp?",
    "They will be taken to a page where they can open or install WhatsApp.",
  ],
  [
    "Does the code expire?",
    "No. It is a static code, so it keeps working as long as the phone number is active on WhatsApp.",
  ],
];

function Page() {
  return (
    <SeoPage
      path="/whatsapp-qr-code-generator"
      h1="Free WhatsApp QR Code Generator"
      intro="Send people straight into a WhatsApp chat with you or your business. Free, with no sign-up."
      initialType="whatsapp"
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}

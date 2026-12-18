import { createFileRoute } from "@tanstack/react-router";
import { SeoPage, type SeoSection } from "@/components/seo/SeoPage";
import { SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const TITLE = `Free Text to QR Code Generator Online | ${SITE.name}`;
const DESC = `Turn any message, note or plain text into a free QR code with ${SITE.name}. Customize, preview and download your code online without signing up.`;

export const Route = createFileRoute("/text-qr-code-generator")({
  head: () => pageMeta("/text-qr-code-generator", TITLE, DESC),
  component: Page,
});

const SECTIONS: SeoSection[] = [
  {
    heading: "How to Turn Text into a QR Code",
    paragraphs: [
      "Sharing written information doesn't always require a website or an online document. Sometimes you just want someone to read a short message or a useful piece of information.",
      "Step 1: Select the Text option. Open the QR code generator and choose the Text tab.",
      "Step 2: Enter your text. Type or paste the message, note, instruction or other information you want to share, and review it to make sure everything is correct.",
      "Step 3: Customize your QR code. Choose your preferred foreground and background colors, and adjust the size and margin to match your requirements.",
      "Step 4: Choose the error correction level. A higher level can help the QR code remain readable when part of it is damaged, but it also reduces the amount of information that can fit inside the code.",
      "Step 5: Generate and download. Create your code, preview the result and download it in PNG or SVG format. Once downloaded, you can share it digitally or include it in printed materials.",
    ],
  },
  {
    heading: "How Much Text Can a QR Code Hold?",
    paragraphs: [
      "QR codes can store more than just website addresses — they can also contain plain text, including short messages, instructions and reference information. However, there is a limit to how much a single code can store, which depends on the character type, encoding mode, QR code version and error correction level.",
      "Shorter text generally creates a less complex, more scannable pattern, especially at smaller print sizes. Longer text creates a denser pattern, so make sure the final code is large enough for smartphone cameras to read. Always scan your generated code to confirm the complete message appears correctly.",
    ],
  },
  {
    heading: "Text QR Code or Link QR Code: Which Should You Choose?",
    paragraphs: [
      "A text QR code stores the actual words or information inside the code, and the text is displayed on the scanner's device. A link QR code stores a website address, and the device offers to open the corresponding webpage.",
      "Choose a text QR code when you want to share a short message or instruction, display a product reference or serial number, share information without requiring an internet connection, or let people read or copy information directly. Choose a link QR code when you want people to visit a website, open an online form, reach a digital menu, or access an online portfolio or resource.",
    ],
  },
  {
    heading: "Where Can You Use Text QR Codes?",
    paragraphs: [
      "Product labels and inventory: share short product references, inventory identifiers or internal item information. Instructions and notices: place codes on notice boards, equipment or printed documents to make instructions easier to access.",
      "Classrooms and educational activities: teachers can share short questions, learning prompts, vocabulary exercises or classroom activities. Events and exhibitions: share short messages, event instructions, reference details or activity information with visitors. Coupons and promotional materials, and simple QR-based puzzles or clues, are also common uses.",
    ],
  },
];

const FAQ: [string, string][] = [
  [
    "Is my text sent to a server?",
    `${SITE.name} generates QR codes directly in your browser. Your entered text does not need to be uploaded to our server for QR code generation. However, avoid encoding confidential information or passwords in QR codes that you plan to share publicly.`,
  ],
  [
    "Is there a length limit for text QR codes?",
    "Yes. QR codes have a maximum storage capacity. The exact amount depends on the QR code version, encoding mode, character type and error correction level. Shorter text generally produces a simpler code that is easier to scan.",
  ],
  [
    "Will my text QR code work without an internet connection?",
    "Yes. A text QR code stores the information directly inside the QR pattern. A compatible QR scanner can read the encoded text without an internet connection.",
  ],
  [
    "Does a text QR code expire?",
    "No. Static text QR codes have no built-in expiry date. Since the text is stored directly inside the code, it does not depend on an external website or subscription-based redirect service.",
  ],
  [
    "Can I edit the text after generating a QR code?",
    "No. A static QR code cannot be edited after creation. If you want to change the message, update the text and generate a new QR code.",
  ],
  [
    "Can I download my text QR code?",
    `Yes. ${SITE.name} provides PNG and SVG download options so you can use your QR code digitally or in supported print materials.`,
  ],
  [
    "Can I scan a text QR code using my phone camera?",
    "Most modern smartphones support QR code scanning through their built-in camera or a compatible scanning application. The encoded text can then be displayed on the device.",
  ],
];

function Page() {
  return (
    <SeoPage
      path="/text-qr-code-generator"
      h1="Free Text to QR Code Generator"
      intro={`Have a message, note, instruction or piece of information you want to share? Turn it into a QR code with ${SITE.name}. Anyone who scans your code can read the information directly on their device — no account, sign-up or complicated setup required.`}
      initialType="text"
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { QrReader } from "@/components/qr/QrReader";
import { SeoPage, type SeoSection } from "@/components/seo/SeoPage";
import { SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const TITLE = `Free QR Code Reader & Scanner Online | ${SITE.name}`;
const DESC =
  "Scan or decode QR codes online for free with your camera or an uploaded image. See what's inside instantly, with no account and no software install.";

export const Route = createFileRoute("/qr-code-reader")({
  head: () => pageMeta("/qr-code-reader", TITLE, DESC),
  component: Page,
});

const SECTIONS: SeoSection[] = [
  {
    heading: "How to Read a QR Code Online",
    paragraphs: [
      `You don't always need a separate mobile application to read a QR code. With ${SITE.name}, you can scan a code using your camera or upload an existing QR code image from your device.`,
    ],
    subsections: [
      {
        heading: "Step 1: Choose your scanning method",
        paragraphs: [
          'Select "Scan with Camera" to use your device\'s camera, or choose "Upload an Image" if you already have a QR code saved as a photo or screenshot.',
        ],
      },
      {
        heading: "Step 2: Allow camera access",
        paragraphs: [
          "If you're using the camera option, allow browser permission to access your camera and point it towards the QR code, keeping it clearly visible.",
        ],
      },
      {
        heading: "Step 3: Upload an image if needed",
        paragraphs: [
          "If you don't have access to a camera, upload an image containing the QR code — a clear photo or screenshot gives better decoding results.",
        ],
      },
      {
        heading: "Step 4: View the decoded result",
        paragraphs: [
          `Once the QR code is recognized, ${SITE.name} displays the information stored inside it.`,
        ],
      },
      {
        heading: "Step 5: Open or copy the result",
        paragraphs: [
          'For a website link, use the "Open Link" option to visit it. For plain text or other information, use "Copy" to save the decoded content. Always check an unfamiliar link before opening it.',
        ],
      },
    ],
  },
  {
    heading: "What Information Can a QR Code Reader Decode?",
    paragraphs: [
      "QR codes can store different types of information depending on how they were created. A QR code reader helps you identify and access that information without manually typing it — common examples include website URLs, plain text and messages, Wi-Fi network details, WhatsApp links, and contact or other supported data formats.",
      "The information displayed depends on the content encoded in the QR code and the reader's supported formats.",
    ],
  },
  {
    heading: "Your QR Code Image Stays on Your Device",
    paragraphs: [
      `Privacy matters when scanning QR codes, especially when they contain personal or business information. ${SITE.name} is designed to decode QR codes directly in your browser — your camera scan or uploaded image is processed on your device rather than being sent to a server.`,
      "This means no account is required, no image is uploaded to our servers, and no scan history is stored. Note: your browser may still request camera permission, which is normal and separate from where decoding happens.",
    ],
  },
  {
    heading: "What to Do If a QR Code Won't Scan",
    paragraphs: [
      "Sometimes a QR code may not be recognized on the first attempt, because of image quality, lighting, printing or damage. Improve the lighting, keep the entire code in view, let the camera focus properly, and avoid very small codes.",
      "If you're using an uploaded image, choose a clearer, higher-quality photo — a blurry or compressed image can be hard to decode. Missing sections, scratches or poor printing can also make a code unreadable, and error correction can only help recover some damage, not guarantee a successful scan.",
    ],
  },
];

const FAQ: [string, string][] = [
  [
    "Is this QR code reader free?",
    `Yes. ${SITE.name} provides a free online QR code reader. You can scan using your camera or upload an existing QR code image without paying for a subscription.`,
  ],
  [
    "Does it work without a camera?",
    'Yes. You can use the "Upload an Image" option to decode a QR code from a saved photo, screenshot or downloaded image instead of using your camera.',
  ],
  [
    "Is my QR code image uploaded anywhere?",
    `${SITE.name} is designed to process QR code images directly in your browser without uploading them to its server. You can use the image upload feature without creating an account.`,
  ],
  [
    "Can it read damaged QR codes?",
    "It may read partially damaged QR codes if enough of the encoded information remains available. However, severely damaged, blurry or incomplete codes may not be readable.",
  ],
  [
    "Can I scan a QR code from a screenshot?",
    "Yes. Upload a screenshot containing a clear and complete QR code using the image upload option.",
  ],
  [
    "Can I read a QR code from my laptop?",
    "Yes. You can upload a QR code image from your laptop. If your laptop has a compatible camera and browser permissions are enabled, you can also try the camera scanning option.",
  ],
  [
    "Does the QR code reader open website links automatically?",
    `No. When a website link is detected, ${SITE.name} provides an "Open Link" option, so you can review the destination before choosing to visit it.`,
  ],
];

function Page() {
  return (
    <SeoPage
      path="/qr-code-reader"
      h1="Free QR Code Reader & Scanner"
      intro="Need to scan a QR code and find out what's inside? Scan with your camera or upload an image, and read the encoded information directly in your browser — no account, registration or software installation required."
      tool={<QrReader />}
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}

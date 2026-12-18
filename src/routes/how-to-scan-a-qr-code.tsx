import { createFileRoute } from "@tanstack/react-router";
import { SeoPage, type SeoSection } from "@/components/seo/SeoPage";
import { SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const TITLE = `How to Scan a QR Code on iPhone & Android | ${SITE.name}`;
const DESC =
  "Learn how to scan QR codes on iPhone and Android, scan codes from photos or screenshots, fix common scanning issues and stay safe online.";

export const Route = createFileRoute("/how-to-scan-a-qr-code")({
  head: () => pageMeta("/how-to-scan-a-qr-code", TITLE, DESC),
  component: Page,
});

const SECTIONS: SeoSection[] = [
  {
    heading: "How to Scan a QR Code on iPhone",
    paragraphs: [
      "Most modern iPhones can recognize QR codes through the built-in Camera app. Open the Camera app, point it towards the QR code, and make sure the entire code is visible inside the frame. Hold your phone steady and wait for the notification banner to appear, then tap the banner to open the website or view the information linked to the code.",
      "If your iPhone does not recognize the code, check whether QR code scanning is enabled under Settings → Camera → Scan QR Codes. You can also try adjusting the distance between your phone and the code to help the camera focus.",
    ],
  },
  {
    heading: "How to Scan a QR Code on Android",
    paragraphs: [
      "Many recent Android smartphones can scan QR codes directly through their default Camera app, though exact options may differ by manufacturer and software version. Open the Camera app, point it towards the code, keep it clearly visible on screen, and tap the link or notification that appears to continue.",
      'If your camera does not detect the code, check the camera settings for an option such as "Scan QR Codes." You can also use Google Lens: open it through the Google app or your phone\'s supported camera interface, point it towards the code and select the result displayed on screen.',
    ],
  },
  {
    heading: "How to Scan a QR Code from a Screenshot or Photo",
    paragraphs: [
      "Sometimes a QR code arrives through WhatsApp, email or a social media post, or you may have saved it as an image — you don't need another phone to scan it. On iPhone, open the Photos app, find the picture, tap the recognized QR code or use the available image recognition option, then select the displayed link or action.",
      "On Android, open the image containing the QR code, launch Google Lens from the Google app, Google Photos or another supported option, select the saved image if needed, and tap the result once Lens identifies the code. If your phone doesn't support scanning directly from a saved image, display the picture on another device and scan it with your phone's camera.",
    ],
  },
  {
    heading: "What to Do When a QR Code Won't Scan",
    paragraphs: [
      "A QR code may sometimes fail to scan even when your camera is working properly — the problem could be related to image quality, lighting, size or printing. Improve the lighting and avoid shadows, adjust the distance until the camera focuses properly, clean the camera lens, and check the print quality for blur, stretching or damage.",
      "Look for clear contrast between the QR pattern and its background, and check that there's a clear margin around the edges. If the Camera app doesn't work, try Google Lens or a compatible QR code reader. If you created the code yourself, consider generating a sharper version with suitable dimensions — our QR Code Size Calculator can help estimate an appropriate print size based on scanning distance.",
    ],
  },
  {
    heading: "Stay Safe When Scanning QR Codes",
    paragraphs: [
      "Scanning a QR code is convenient, but it's important to check where it takes you before opening a link — a code can direct you to a genuine website, a payment page or an unfamiliar destination. Check the web address before opening it, avoid entering passwords or payment details on sites you don't trust, and be careful with codes displayed on unfamiliar posters, stickers or public surfaces.",
      "Don't download unknown files or applications simply because a QR code asks you to, and verify recipient details before making a payment from a QR code. Read our guide on QR Code Safety to learn more about using QR codes carefully.",
    ],
  },
];

const FAQ: [string, string][] = [
  [
    "Do I need a special app to scan QR codes?",
    "Usually, no. Most modern iPhones and many Android phones can scan QR codes using their built-in Camera app. If your device does not support this feature, you can try Google Lens or a trusted QR code scanning application.",
  ],
  [
    "Does scanning a QR code use mobile data?",
    "Scanning the QR pattern itself generally does not require an internet connection. However, if the code contains a website link or another online service, your phone will need an internet connection to access that content. Some QR codes, such as those containing plain text or Wi-Fi details, can provide information without opening a website.",
  ],
  [
    "Can I scan a QR code on a computer?",
    "Yes, you can scan a QR code using a computer if it has a compatible webcam and QR scanning software or a browser-based reader. Another simple option is to upload the saved QR code image to a trusted online QR reader.",
  ],
  [
    "Can I scan a QR code from my phone screen?",
    "Yes. You can often open the saved QR code image using Google Lens on Android or the Photos app on supported iPhones, letting your phone recognize a code without needing a second device.",
  ],
  [
    "Why does my phone camera not recognize a QR code?",
    "Your camera may struggle to recognize a code if it is too small, blurry, damaged or displayed in poor lighting. Try cleaning the camera lens, improving the light, adjusting the distance or using another scanning option.",
  ],
];

function Page() {
  return (
    <SeoPage
      path="/how-to-scan-a-qr-code"
      h1="How to Scan a QR Code on iPhone and Android"
      intro="QR codes make it easy to open websites, view menus, connect to Wi-Fi networks and access information without typing anything manually. You can scan most codes directly with your smartphone camera, with usually no need to install another application."
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}

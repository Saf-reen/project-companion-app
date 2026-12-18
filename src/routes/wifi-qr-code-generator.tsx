import { createFileRoute } from "@tanstack/react-router";
import { SeoPage, type SeoSection } from "@/components/seo/SeoPage";
import { SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const TITLE = `Free Wi-Fi QR Code Generator Online | ${SITE.name}`;
const DESC = `Create a free Wi-Fi QR code with ${SITE.name}. Share your network name and password through a scannable code so guests can connect without typing details.`;

export const Route = createFileRoute("/wifi-qr-code-generator")({
  head: () => pageMeta("/wifi-qr-code-generator", TITLE, DESC),
  component: Page,
});

const SECTIONS: SeoSection[] = [
  {
    heading: "How to Create a Wi-Fi QR Code",
    paragraphs: [
      "Sharing your Wi-Fi password with every visitor can become repetitive, especially when the password contains a combination of letters, numbers and special characters.",
      "A Wi-Fi QR code offers a simpler way to share your network details. Once generated, people with compatible devices can scan the code to connect without manually entering the network information.",
    ],
    subsections: [
      {
        heading: "Step 1: Enter your Wi-Fi network name",
        paragraphs: [
          "Type your Wi-Fi network name (SSID) exactly as it appears in your router settings, paying attention to spelling, spaces and capital letters.",
        ],
      },
      {
        heading: "Step 2: Add your Wi-Fi password",
        paragraphs: [
          "Enter the password associated with your wireless network and double-check it before generating the QR code.",
        ],
      },
      {
        heading: "Step 3: Select your security type",
        paragraphs: [
          "Choose the security type used by your Wi-Fi network, such as WPA/WPA2, WEP or an open network.",
        ],
      },
      {
        heading: "Step 4: Customize your QR code",
        paragraphs: [
          "Choose your preferred colors and adjust the available size and margin settings, then preview the design before generating it.",
        ],
      },
      {
        heading: "Step 5: Generate and download",
        paragraphs: [
          "Create your Wi-Fi QR code and download the finished image. You can print it or display it digitally wherever you want to share your network access.",
        ],
      },
    ],
  },
  {
    heading: "Why Use a Wi-Fi QR Code?",
    paragraphs: [
      "Sharing a wireless network doesn't need to involve reading out passwords or asking visitors to type them manually. A Wi-Fi QR code puts your network connection details into a format that compatible devices can recognize.",
    ],
    subsections: [
      {
        heading: "Easy guest access",
        paragraphs: [
          "Let visitors scan a code instead of manually entering a complicated Wi-Fi password.",
        ],
      },
      {
        heading: "Fewer typing mistakes",
        paragraphs: [
          "Avoid common errors caused by confusing characters, capital letters and special symbols.",
        ],
      },
      {
        heading: "Convenient for businesses",
        paragraphs: [
          "Restaurants, cafés, hotels and offices can display a Wi-Fi QR code in a convenient location for visitors.",
        ],
      },
      {
        heading: "Simple to display",
        paragraphs: [
          "Print your QR code on a small card, place it on a reception desk or display it near your Wi-Fi router.",
        ],
      },
      {
        heading: "No need to share the password verbally",
        paragraphs: [
          "Guests can connect without asking staff or the network owner to read out the password. Remember that anyone who can scan or photograph the QR code may be able to access the network — only display it where sharing access is appropriate.",
        ],
      },
    ],
  },
  {
    heading: "Tips for Creating a Wi-Fi QR Code That Works",
    paragraphs: [],
    subsections: [
      {
        heading: "Enter the correct network name",
        paragraphs: [
          "Your SSID must match the actual wireless network name — even a small spelling difference can prevent devices from connecting.",
        ],
      },
      {
        heading: "Check your password carefully",
        paragraphs: [
          "Make sure every character is correct, including uppercase letters, numbers and special symbols. Select the correct security type matching your router, since an incorrect selection may prevent successful connections.",
        ],
      },
      {
        heading: "Use clear colors and contrast",
        paragraphs: [
          "Use clear colors and contrast between the QR pattern and its background, and leave enough margin around the code so scanning apps can identify its boundaries.",
        ],
      },
      {
        heading: "Test before displaying",
        paragraphs: [
          "Scan the downloaded QR code with a compatible smartphone and confirm it connects successfully before sharing it with visitors.",
        ],
      },
      {
        heading: "Keep your network secure",
        paragraphs: [
          "Avoid displaying your main private network's QR code in public places. If possible, create a separate guest Wi-Fi network with suitable access restrictions.",
        ],
      },
    ],
  },
  {
    heading: "Where Can You Use Wi-Fi QR Codes?",
    paragraphs: [],
    subsections: [
      {
        heading: "Homes and apartments",
        paragraphs: [
          "Create a small Wi-Fi information card for family members, friends and visitors instead of repeatedly sharing the password.",
        ],
      },
      {
        heading: "Restaurants and cafés",
        paragraphs: [
          "Place a Wi-Fi QR code on tables, counters or menu holders so customers can access your guest network.",
        ],
      },
      {
        heading: "Hotels and guest houses",
        paragraphs: [
          "Display Wi-Fi QR codes in guest rooms or reception areas to make network access easier for visitors.",
        ],
      },
      {
        heading: "Offices, schools and events",
        paragraphs: [
          "Share guest network access with clients, visitors, students or attendees without manually explaining the connection details.",
        ],
      },
    ],
  },
];

const FAQ: [string, string][] = [
  [
    "How does a Wi-Fi QR code work?",
    "A Wi-Fi QR code stores wireless network information in a standard format that compatible devices can recognize. When someone scans it, their device may offer to connect to the network without manually entering the details.",
  ],
  [
    "Is it free to create a Wi-Fi QR code?",
    `Yes. ${SITE.name} provides a free Wi-Fi QR code generation tool. You can enter your network details, customize the appearance and download your QR code without purchasing a subscription.`,
  ],
  [
    "Can I share my Wi-Fi password without telling anyone?",
    "Yes. You can display or share your Wi-Fi QR code instead of verbally telling visitors your password. However, remember that anyone who can access the code may be able to retrieve or use the network details.",
  ],
  [
    "Does a Wi-Fi QR code expire?",
    "A static Wi-Fi QR code has no built-in expiry date. However, it will only work while the encoded network name, password and security settings remain valid. If you change your Wi-Fi password or network name, you need to create a new QR code.",
  ],
  [
    "Can iPhones and Android phones scan Wi-Fi QR codes?",
    "Many modern Android phones and iPhones support QR code scanning. The available connection experience depends on the device, operating system version and scanning application.",
  ],
  [
    "Can I print my Wi-Fi QR code?",
    "Yes. You can download your generated QR code and print it on cards, posters, table displays or other materials. Test it after printing to make sure it scans correctly.",
  ],
  [
    "Is it safe to display a Wi-Fi QR code in public?",
    "It depends on the network you are sharing. A public QR code can allow anyone who scans it to access the encoded network. For public places, use a separate guest network with appropriate security and access restrictions.",
  ],
];

function Page() {
  return (
    <SeoPage
      path="/wifi-qr-code-generator"
      h1="Free Wi-Fi QR Code Generator"
      intro={`Make connecting to Wi-Fi easier for everyone. Create a free Wi-Fi QR code with ${SITE.name} by entering your network name and password — no account registration required.`}
      initialType="wifi"
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}

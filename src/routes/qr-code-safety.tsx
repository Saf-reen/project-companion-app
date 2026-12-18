import { createFileRoute } from "@tanstack/react-router";
import { SeoPage, type SeoSection } from "@/components/seo/SeoPage";
import { SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const TITLE = `Are QR Codes Safe? How to Avoid QR Code Scams | ${SITE.name}`;
const DESC =
  "Learn how to identify QR code scams, avoid fake links, protect personal information and scan QR codes safely with these practical tips.";

export const Route = createFileRoute("/qr-code-safety")({
  head: () => pageMeta("/qr-code-safety", TITLE, DESC),
  component: Page,
});

const SECTIONS: SeoSection[] = [
  {
    heading: "How Do QR Code Scams Work?",
    paragraphs: [
      'QR code scams happen when someone creates or replaces a QR code to send people to a fraudulent website or unwanted destination. These scams are sometimes called "quishing," a term used for phishing attacks that involve QR codes.',
      "Common tactics include fake stickers placed over a genuine code at a parking meter, restaurant table, shop or notice board; fraudulent payment pages designed to collect banking details; phishing messages sent by email or messaging app; fake login pages that mimic a genuine service; and unwanted downloads of unfamiliar apps or files. The QR code itself is just a way of storing information — the main risk comes from the destination it directs you to and the actions you take after scanning.",
    ],
  },
  {
    heading: "Check a QR Code Before Opening the Link",
    paragraphs: [
      "Before visiting a website from a QR code, take a moment to examine the address displayed on your phone. Read the website address and check whether the domain matches the business or organization you expect, and look for unusual spelling, extra letters or altered brand names.",
      "Be cautious with unfamiliar or shortened links you can't verify, and check the website carefully for unusual requests or unnecessary personal information fields. A padlock or HTTPS does not automatically make a site genuine or safe. Verify recipient and payment details through a trusted source before making a payment, and if a destination looks unfamiliar, close the page rather than entering personal or financial information — type the company's address yourself when in doubt.",
    ],
  },
  {
    heading: "Inspect QR Codes in Public Places",
    paragraphs: [
      "QR codes are commonly displayed in restaurants, shopping centres, parking areas, public transport locations and event spaces. Because they're accessible to everyone, they can sometimes be targeted by scammers.",
      "Before scanning a code in public, look for stickers that appear placed over the original code, check whether the printed code looks damaged, altered or out of place, compare it with other official information displayed nearby, and be careful if a payment code looks different from the one normally used by the business. A genuine-looking poster or payment display does not guarantee the attached QR code is legitimate — always verify the destination before taking action.",
    ],
  },
  {
    heading: "What to Do If You Accidentally Scan a Suspicious QR Code",
    paragraphs: [
      "Scanning a suspicious QR code does not automatically mean your phone has been compromised — the level of risk depends on what happened after the scan. Close the webpage if it looks suspicious, and don't enter passwords, banking details or personal information.",
      "Avoid downloading files or installing apps from unfamiliar sources. If you entered a password, change it using the official website or app. If you shared payment information, contact your bank or payment provider immediately and monitor your accounts for unfamiliar transactions.",
      "In India, you can report suspected financial cyber fraud through the National Cyber Crime Reporting Portal (cybercrime.gov.in) or by calling the cybercrime helpline at 1930.",
    ],
  },
  {
    heading: "Tips for Creating Safer QR Codes for Your Business",
    paragraphs: [
      "If you create QR codes for customers, visitors or employees, you also have a responsibility to make them easy to identify and use. Display the destination clearly (print the web address or a short description beneath the code), link only to trusted destinations you control or have permission to share, and protect printed codes from unauthorized stickers or replacements.",
      `Scan the final design with different smartphones before distributing it, give clear instructions about what the code does, and review your printed materials regularly. ${SITE.name} generates static QR codes — the encoded information is fixed when the code is created, and there is no service here for remotely changing the destination afterward. However, the website or service linked by the code may still change or become unavailable over time.`,
    ],
  },
];

const FAQ: [string, string][] = [
  [
    "Can scanning a QR code hack my phone?",
    "Simply scanning a QR code does not normally give someone direct access to your phone. The risk usually comes from what happens next, such as visiting a fraudulent website, sharing confidential information, downloading an unsafe file or installing a suspicious application. Check the destination before opening it and avoid taking actions you don't trust.",
  ],
  [
    "How can I tell where a QR code leads?",
    "After scanning, your smartphone will generally display a link or notification before opening the destination. Read the website address carefully and check the domain for unusual spelling or unfamiliar names. If the destination looks suspicious, don't open it.",
  ],
  [
    "Are the QR codes made with this site safe?",
    `${SITE.name} creates QR codes from the information entered by the user. The safety of a generated code depends on the destination or content you choose to encode. If you enter a trusted website address, the QR code will direct scanners to that address. Always review your information before generating and sharing a code.`,
  ],
  [
    "Can a QR code contain a virus?",
    "A QR code is a way to store information, not a program that automatically installs a virus. However, it can direct someone to a malicious website or an unsafe download. Avoid installing unfamiliar applications or files from links you receive through untrusted QR codes.",
  ],
  [
    "Is it safe to make payments using QR codes?",
    "QR code payments can be convenient, but you should always verify the recipient's name and payment details before confirming a transaction. Do not scan unfamiliar payment codes or approve unexpected payment requests.",
  ],
];

function Page() {
  return (
    <SeoPage
      path="/qr-code-safety"
      h1="Are QR Codes Safe? How to Avoid QR Code Scams"
      intro="QR codes are a convenient way to access websites, make payments, view digital menus and share information, but not every code leads to a trustworthy destination. Understanding the risks and knowing what to check can help you use QR codes more safely."
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { SeoPage, type SeoSection } from "@/components/seo/SeoPage";
import { SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const TITLE = `Free Wi-Fi QR Code Generator Online — No Sign-Up | ${SITE.name}`;
const DESC =
  "Make a Wi-Fi QR code online so guests join your network with one scan of their phone camera. Free, no sign-up, and your password never leaves your browser.";

export const Route = createFileRoute("/wifi-qr-code-generator")({
  head: () => pageMeta("/wifi-qr-code-generator", TITLE, DESC),
  component: Page,
});

const SECTIONS: SeoSection[] = [
  {
    heading: "How to make a Wi-Fi QR code",
    paragraphs: [
      "Enter your network name (SSID) exactly as it appears on your devices, including capital letters and spaces. Choose the security type: WPA / WPA2 / WPA3 suits most home and office routers, WEP is only for very old equipment, and No password is for open networks. Then enter the password and generate the code.",
      "If your network hides its name, switch on the Hidden network option so phones know to look for it. Download the code and print it, or show it on a screen.",
    ],
  },
  {
    heading: "How guests scan it",
    paragraphs: [
      "Phones from the last several years can read Wi-Fi codes with the built-in camera app. Guests open the camera, point it at the code and tap the prompt that appears. The phone then joins the network without anyone typing the password.",
    ],
  },
  {
    heading: "Keep your password in mind",
    paragraphs: [
      "A Wi-Fi code contains your password, so anyone who can scan it can join your network, and a determined person could read the password out of the code. Display it only where the people you trust can see it, and consider a separate guest network. If the code gets out, change the Wi-Fi password and make a new code.",
    ],
  },
  {
    heading: "Where Wi-Fi QR codes help",
    paragraphs: [
      "Cafés, vacation rentals, offices, waiting rooms and events all use Wi-Fi codes. A framed code by the front door or on the fridge saves you from reading out the password over and over.",
    ],
  },
];

const FAQ: [string, string][] = [
  [
    "Does this work with WPA3 networks?",
    "Choose WPA / WPA2 / WPA3 from the security list, which suits most modern routers.",
  ],
  [
    "Is my Wi-Fi password uploaded anywhere?",
    "No. The code is generated in your browser, and nothing you type is sent to our servers.",
  ],
  [
    "What if I change my Wi-Fi password?",
    "The old code will stop working. Make a new code with the new password and replace the printed one.",
  ],
  [
    "Do older phones scan Wi-Fi codes?",
    "Phones from the last several years usually can. If a phone can't, guests can still type the password in the normal way.",
  ],
];

function Page() {
  return (
    <SeoPage
      path="/wifi-qr-code-generator"
      h1="Free Wi-Fi QR Code Generator"
      intro="Let guests join your network by scanning a code instead of typing a long password. Free, with no sign-up."
      initialType="wifi"
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}

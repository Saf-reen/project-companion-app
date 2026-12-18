import { createFileRoute } from "@tanstack/react-router";
import { SeoPage, type SeoSection } from "@/components/seo/SeoPage";
import { SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const TITLE = `Free WhatsApp QR Code Generator Online | ${SITE.name}`;
const DESC = `Create a free WhatsApp QR code with ${SITE.name}. Let people scan and start a WhatsApp chat with you instantly. Customize and download without signing up.`;

export const Route = createFileRoute("/whatsapp-qr-code-generator")({
  head: () => pageMeta("/whatsapp-qr-code-generator", TITLE, DESC),
  component: Page,
});

const SECTIONS: SeoSection[] = [
  {
    heading: "How to Create a WhatsApp QR Code",
    paragraphs: [
      "Sharing your WhatsApp number manually isn't always convenient. People may need to save your contact first or type your number before starting a conversation. A WhatsApp QR code makes this process simpler by giving people a direct way to open a chat with you.",
    ],
    subsections: [
      {
        heading: "Step 1: Enter your WhatsApp number",
        paragraphs: [
          "Add the WhatsApp phone number you want people to contact, including the correct country code, and check that the number is active on WhatsApp.",
        ],
      },
      {
        heading: "Step 2: Add an optional message",
        paragraphs: [
          "If supported, add a short greeting or enquiry message — it will appear in the chat when someone opens the link, ready for them to send.",
        ],
      },
      {
        heading: "Step 3: Customize your QR code",
        paragraphs: [
          "Choose your preferred foreground and background colors, and adjust the size and margin to suit your design.",
        ],
      },
      {
        heading: "Step 4: Preview your QR code",
        paragraphs: ["Make sure the design is clear enough to scan."],
      },
      {
        heading: "Step 5: Generate and download",
        paragraphs: [
          "Create your WhatsApp QR code. You can display it digitally or print it on your business materials.",
        ],
      },
    ],
  },
  {
    heading: "Why Use a WhatsApp QR Code?",
    paragraphs: [
      "Connecting with customers should be simple. A WhatsApp QR code gives people an easy way to reach your number without manually searching for or entering your contact details.",
    ],
    subsections: [
      {
        heading: "Make contacting you easier",
        paragraphs: [
          "People can scan your code to open a WhatsApp conversation without saving your number first.",
        ],
      },
      {
        heading: "Useful for businesses",
        paragraphs: [
          "Add your code to business cards, product packaging, shop displays or promotional materials.",
        ],
      },
      {
        heading: "Save time",
        paragraphs: ["Display one QR code instead of repeatedly sharing your phone number."],
      },
      {
        heading: "Connect online and offline",
        paragraphs: [
          "Use the same code on your website, social media graphics, brochures, posters and printed materials.",
        ],
      },
      {
        heading: "Encourage customer enquiries",
        paragraphs: [
          "Give potential customers a convenient way to ask about products, services, availability or your business.",
        ],
      },
    ],
  },
  {
    heading: "Tips for Creating a WhatsApp QR Code That Works",
    paragraphs: [],
    subsections: [
      {
        heading: "Check your phone number",
        paragraphs: [
          "Make sure it includes the appropriate country code — an incorrect number may direct visitors to the wrong contact or prevent the chat from opening.",
        ],
      },
      {
        heading: "Use an active WhatsApp account",
        paragraphs: [
          "The phone number should be registered and available on WhatsApp so visitors can reach you.",
        ],
      },
      {
        heading: "Keep your message simple",
        paragraphs: [
          'If your generator supports pre-filled messages, use a short and friendly greeting, for example "Hello, I\'d like to know more about your services."',
        ],
      },
      {
        heading: "Choose readable colors",
        paragraphs: [
          "Use good contrast between the QR code pattern and its background. Avoid color combinations that make scanning difficult.",
        ],
      },
      {
        heading: "Test before printing",
        paragraphs: [
          "Scan the QR code with another smartphone and confirm that it opens the intended WhatsApp conversation.",
        ],
      },
      {
        heading: "Place it where people can see it",
        paragraphs: [
          "If you're using the code on a poster, business card or shop display, make sure it is large enough to scan comfortably.",
        ],
      },
    ],
  },
  {
    heading: "Where Can You Use WhatsApp QR Codes?",
    paragraphs: [],
    subsections: [
      {
        heading: "Retail shops",
        paragraphs: [
          "Display a QR code near the billing counter so customers can contact your store about products, availability or future purchases.",
        ],
      },
      {
        heading: "Restaurants and cafés",
        paragraphs: [
          "Let customers contact your restaurant for enquiries, reservations or other information.",
        ],
      },
      {
        heading: "Business cards",
        paragraphs: [
          "Add a WhatsApp QR code so professional contacts can start a conversation without manually entering your number.",
        ],
      },
      {
        heading: "Product packaging",
        paragraphs: [
          "Give customers a simple way to contact your business for product questions, support or feedback.",
        ],
      },
      {
        heading: "Social media promotions, events and exhibitions",
        paragraphs: [
          "Include your code in promotional designs, or display it at your booth so visitors can contact you after meeting your team.",
        ],
      },
    ],
  },
];

const FAQ: [string, string][] = [
  [
    "Is it free to create a WhatsApp QR code?",
    `Yes. You can use ${SITE.name} to create a WhatsApp QR code without purchasing a subscription or creating an account.`,
  ],
  [
    "Do people need to save my number before messaging me?",
    "No. A WhatsApp click-to-chat link can open a conversation with your number without requiring the other person to save your contact first.",
  ],
  [
    "Does a WhatsApp QR code expire?",
    "A static QR code has no built-in expiry date. However, it will only work as intended while the encoded WhatsApp number and the associated WhatsApp service remain available.",
  ],
  [
    "Can I change my WhatsApp number after creating the QR code?",
    "No. A static QR code stores the original contact link. If you change your WhatsApp number, create a new QR code with the updated number.",
  ],
  [
    "Can I use a WhatsApp QR code for my business?",
    "Yes. Businesses can display WhatsApp QR codes on business cards, websites, posters, product packaging and shop displays to make customer communication easier.",
  ],
  [
    "Can customers scan my WhatsApp QR code from a printed poster?",
    "Yes. People can scan a printed QR code using a compatible smartphone camera or QR scanning application. Make sure the code is large and clear enough to scan.",
  ],
  [
    "Is it safe to share my WhatsApp QR code publicly?",
    "Sharing a WhatsApp QR code allows other people to contact the number associated with it. Only share it publicly if you are comfortable receiving messages from people who may not be in your contacts.",
  ],
];

function Page() {
  return (
    <SeoPage
      path="/whatsapp-qr-code-generator"
      h1="Free WhatsApp QR Code Generator"
      intro={`Make it easier for people to contact you on WhatsApp. Create a free WhatsApp QR code with ${SITE.name} and let customers, friends or visitors start a conversation by scanning it with their smartphone.`}
      initialType="whatsapp"
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}

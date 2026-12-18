import { createFileRoute } from "@tanstack/react-router";
import { SeoPage, type SeoSection } from "@/components/seo/SeoPage";
import { SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const TITLE = `QR Code for Product Packaging & Labels | ${SITE.name}`;
const DESC =
  "Create free QR codes for product packaging and labels. Share product instructions, videos, warranty details and other useful information with customers.";

export const Route = createFileRoute("/qr-codes-for-product-packaging")({
  head: () => pageMeta("/qr-codes-for-product-packaging", TITLE, DESC),
  component: Page,
});

const SECTIONS: SeoSection[] = [
  {
    heading: "What Can Customers Access Through a Product QR Code?",
    paragraphs: [
      "Product packaging has limited space, so it's not always possible to include every instruction, specification or support detail on a printed label. A QR code gives you another way to share information, linking to a webpage containing product instructions, how-to videos, warranty registration, ingredient and allergen information, customer support, or customer reviews.",
      "Choose a destination that gives customers a clear benefit. If you have several resources to share, create one landing page that organizes all the links instead of printing multiple QR codes on the same package.",
    ],
  },
  {
    heading: "How to Create a QR Code for Product Labels",
    paragraphs: [
      "Prepare the webpage URL you want customers to visit, then open the QR code generator and select the URL option.",
      "Enter your product information page or destination link, customize the foreground and background colours, adjust the size and margin according to your packaging design, keep the error correction setting suitable for your design, and upload an optional logo if required. Select Generate QR Code, check the live preview, download the code and add it to your packaging artwork. Before sending the design for mass printing, test the downloaded code with different smartphones.",
    ],
  },
  {
    heading: "Choose the Right QR Code Size for Packaging",
    paragraphs: [
      "Product labels and packaging come in different shapes and sizes. A code that works well on a large box may be difficult to scan when printed on a small bottle label. A size of around 1.5–2 cm (0.6–0.8 inches) can be a starting point for compact packaging, but it's not a universal minimum — the best size depends on the amount of information encoded, printing quality, surface material and scanning distance.",
      "Leave enough clear space around the code, use strong contrast between the pattern and background, avoid placing text or graphics over it, and test the code after printing at its actual size. Make it larger when customers need to scan from a distance. For bottles, jars and other curved containers, place the code on the flattest available section, since a code printed across a sharply curved surface can be harder for smartphone cameras to read.",
    ],
  },
  {
    heading: "Make Your QR Code Suitable for Handling and Storage",
    paragraphs: [
      "Product packaging can pass through several stages before reaching a customer — it may be transported, stored, handled or exposed to moisture and friction. A QR code should remain clear and readable throughout this process.",
      `Use good-quality printing so the pattern has sharp edges, avoid low-contrast colour combinations, and don't place the code where folds, seals or packaging joints may interfere with it, or where stickers are likely to cover it. ${SITE.name} currently provides Medium (15%) error correction — keep the QR code clean and undamaged, and test it after printing. Error correction can help with some minor damage, but it cannot guarantee scanning if a large part of the code is obscured.`,
    ],
  },
  {
    heading: "Use One QR Code Across a Product Batch",
    paragraphs: [
      `If the same product information applies to every unit in a production batch, you can use one QR code across all the packages — for example, printing the same code on thousands of boxes and directing customers to one product instruction page. Because ${SITE.name} creates static QR codes, the destination address is stored directly in the code and continues to open that address as long as it remains available.`,
      "If you update the information on your website while keeping the same URL, the printed QR code will still work. However, if you change the destination address, you will need to generate and print a new QR code. For products with different models or specifications, consider creating separate destination pages and QR codes where necessary.",
    ],
  },
  {
    heading: "Where Can You Place QR Codes on Product Packaging?",
    paragraphs: [],
    subsections: [
      {
        heading: "Product boxes",
        paragraphs: [
          "Place the code on a side or back panel where customers can easily find and scan it.",
        ],
      },
      {
        heading: "Bottles and jars",
        paragraphs: ["Use a flat label area that doesn't wrap too tightly around the container."],
      },
      {
        heading: "Food packaging",
        paragraphs: [
          "Link to additional ingredient, allergen, storage or product information, making sure all mandatory label information remains visible and compliant with applicable regulations.",
        ],
      },
      {
        heading: "Electronic products",
        paragraphs: [
          "Provide access to setup instructions, user manuals, troubleshooting guides and warranty information.",
        ],
      },
      {
        heading: "Clothing, accessories and cosmetic products",
        paragraphs: [
          "Share care instructions, material details, brand resources, usage guidance, ingredients or customer support.",
        ],
      },
    ],
  },
];

const FAQ: [string, string][] = [
  [
    "What should a product packaging QR code link to?",
    "It can link to product instructions, demonstration videos, warranty registration forms, ingredient details, customer support pages or review pages. Choose information that helps customers understand or use the product.",
  ],
  [
    "How small can a QR code be on packaging?",
    "Around 1.5–2 cm wide can be a starting point for some packaging designs. However, the ideal size depends on the encoded information, printing quality and scanning conditions. Always test a physical sample before mass production.",
  ],
  [
    "Does a QR code need to be bigger on curved packaging like bottles?",
    "It may need a larger or differently positioned print area. Strong curves can distort the QR pattern, making it harder to scan. Whenever possible, place the code on a flatter section and test it on the actual container.",
  ],
  [
    "Can I reuse the same QR code across my whole product line?",
    "Yes, if every product uses the same destination page and information. If different products need different instructions or specifications, create separate QR codes for their respective pages.",
  ],
  [
    "Can I change the link after printing the QR code?",
    "A static QR code cannot have its encoded destination URL changed after creation. However, if you control the webpage linked by the code, you can update its content while keeping the same URL.",
  ],
  [
    "Do product packaging QR codes expire?",
    "The static QR code itself does not have an automatic expiry date. It will continue to work as long as the encoded destination is active and accessible.",
  ],
  [
    "Can I add my company logo to a product QR code?",
    `${SITE.name} provides an optional logo upload feature. If you add a logo, keep it small enough not to interfere with scanning and test the final downloaded code before printing.`,
  ],
];

function Page() {
  return (
    <SeoPage
      path="/qr-codes-for-product-packaging"
      h1="QR Codes for Product Packaging & Labels"
      intro="Give customers more information about your products with a simple QR code — product instructions, demonstration videos, warranty registration, ingredient information or customer support, without searching for it manually."
      initialType="url"
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}

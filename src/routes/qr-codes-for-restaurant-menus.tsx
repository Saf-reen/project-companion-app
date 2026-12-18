import { createFileRoute } from "@tanstack/react-router";
import { SeoPage, type SeoSection } from "@/components/seo/SeoPage";
import { SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const TITLE = `QR Code for Restaurant Menu – Free Menu QR Generator | ${SITE.name}`;
const DESC =
  "Create a free QR code for your restaurant menu. Link your online menu, customize the design and let customers view it with a quick smartphone scan.";

export const Route = createFileRoute("/qr-codes-for-restaurant-menus")({
  head: () => pageMeta("/qr-codes-for-restaurant-menus", TITLE, DESC),
  component: Page,
});

const SECTIONS: SeoSection[] = [
  {
    heading: "Create a QR Code for Your Restaurant Menu",
    paragraphs: [
      "Creating a restaurant menu QR code is straightforward. First, upload your menu online and copy its web address, then enter that link into the generator above.",
    ],
    subsections: [
      {
        heading: "Step 1: Prepare your menu link",
        paragraphs: [
          "Upload your restaurant menu to your website or a file-sharing service and copy its public link.",
        ],
      },
      {
        heading: "Step 2: Enter the website URL",
        paragraphs: ["Paste the menu address into the URL field of the QR code generator."],
      },
      {
        heading: "Step 3: Customize the design",
        paragraphs: [
          "Adjust the foreground and background colours to suit your restaurant branding.",
        ],
      },
      {
        heading: "Step 4–6: Size, margin and error correction",
        paragraphs: [
          "Choose the size (default 512px), set the margin (default 4 modules), and select error correction (default Medium, 15%).",
        ],
      },
      {
        heading: "Step 7: Add your logo (optional)",
        paragraphs: ["Upload your restaurant logo if you want to personalize the design."],
      },
      {
        heading: "Step 8–9: Generate and check the preview",
        paragraphs: [
          "Click Generate QR Code, review the result and test it with a smartphone before printing.",
        ],
      },
    ],
  },
  {
    heading: "What You Need Before Creating a Restaurant Menu QR Code",
    paragraphs: [
      "A restaurant menu QR code usually stores a link to your online menu rather than the complete menu itself. When customers scan it, their phones open the webpage or document containing your food items and prices — so make sure your menu is available online before generating the code.",
      "Options include a dedicated menu page on your existing website, a PDF uploaded with sharing permissions that allow customers to view it, a page built with a website builder, or a publicly accessible Google Drive or Dropbox file link. A mobile-friendly webpage is often the more convenient choice, since customers can read the menu without downloading a document. Whichever option you choose, test the link before generating your QR code.",
    ],
  },
  {
    heading: "Where Should You Display Your Restaurant QR Code?",
    paragraphs: [
      "The placement of your QR code can influence how easily customers notice and scan it.",
    ],
    subsections: [
      {
        heading: "Dining tables",
        paragraphs: [
          "Place a small QR code stand or table tent where customers can easily reach it.",
        ],
      },
      {
        heading: "Restaurant counter",
        paragraphs: ["Display the code for takeaway customers and visitors placing quick orders."],
      },
      {
        heading: "Entrance area",
        paragraphs: [
          "Add a QR code near the entrance so people can check the menu before choosing to dine.",
        ],
      },
      {
        heading: "Window displays",
        paragraphs: ["Make the menu accessible to people walking past your restaurant."],
      },
      {
        heading: "Takeaway packaging",
        paragraphs: [
          'Include a QR code that links to your menu or other restaurant information. Add a short instruction below the code, such as "Scan to View Our Menu," to help customers understand what they will access. The code does not need to be oversized — choose dimensions suitable for the scanning distance and display space, and test a printed sample before producing multiple copies.',
        ],
      },
    ],
  },
  {
    heading: "Update Your Restaurant Menu Without Reprinting the QR Code",
    paragraphs: [
      "Restaurant menus can change regularly — seasonal dishes, updated prices, removed items or new options. With a static QR code, the encoded web address remains fixed after generation. However, if that address points to a webpage you control, you can update the menu content on that webpage without generating a new QR code.",
      "For example, if you print the same code on 20 dining tables and later change the price of a dish on your website, customers scanning the existing code see the updated information, even though the printed code remains the same. This works as long as the original web address stays active and the updated menu is published at that address. If you use a temporary file link and later move or delete the file, the code may no longer lead to the correct menu — choose a destination you can maintain over time.",
    ],
  },
  {
    heading: "Should You Keep Printed Menus Alongside QR Codes?",
    paragraphs: [
      "A digital menu is convenient, but keeping a few printed copies can make the dining experience more comfortable for different customers. Some visitors may prefer reading a physical menu, while others may have a low phone battery, limited internet access or difficulty scanning QR codes.",
      "A combination of printed and digital menus gives customers more flexibility — for example, printed menus for popular dishes, with QR codes on tables for the complete menu, seasonal specials, food descriptions or translated versions.",
    ],
  },
];

const FAQ: [string, string][] = [
  [
    "Do customers need a special app to scan a restaurant menu QR code?",
    "No special application is usually required. Most modern smartphones can recognize QR codes directly through their built-in camera. Customers can point their camera at the code and tap the displayed link to view the menu.",
  ],
  [
    "Can I update the menu after printing the QR code?",
    "Yes, provided your QR code points to a webpage or file address that you control. You can update the menu content at that same address without changing the printed code. However, the encoded URL itself cannot be edited in a static QR code.",
  ],
  [
    "Should I use a website link or a PDF for my restaurant menu?",
    "Both options can work. A website menu is generally easier to read on mobile screens and can be updated directly. A PDF is useful if you already have a designed menu document. Make sure the file is publicly accessible and easy to view on smartphones.",
  ],
  [
    "Will this site track how many customers scan my menu?",
    `No. ${SITE.name} creates static QR codes and does not provide built-in scan analytics. If you need detailed scan reports, you would need a separate tracking solution or a dynamic QR code platform.`,
  ],
  [
    "Can I add my restaurant logo to the QR code?",
    `Yes. ${SITE.name} provides an optional logo upload feature. You can include your restaurant logo to make the code more recognizable. Keep the logo appropriately sized and test the finished QR code with different smartphones before printing.`,
  ],
  [
    "Can I use the same menu QR code on multiple tables?",
    "Yes. You can print the same QR code on different table stands, posters or takeaway materials, provided you want all of them to open the same menu destination.",
  ],
];

function Page() {
  return (
    <SeoPage
      path="/qr-codes-for-restaurant-menus"
      h1="QR Codes for Restaurant Menus: Create a QR Menu for Your Customers"
      intro="Make it easier for customers to explore your restaurant menu with a simple QR code. Instead of handing out a menu to every customer, place a code on tables, counters or entrance displays and let visitors view your menu using their smartphones."
      initialType="url"
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}

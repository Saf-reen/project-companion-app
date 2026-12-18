import { createFileRoute } from "@tanstack/react-router";
import { SeoPage, type SeoSection } from "@/components/seo/SeoPage";
import { SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const TITLE = `QR Code for Business Cards – Free Generator Online | ${SITE.name}`;
const DESC =
  "Create a free QR code for your business card. Share your LinkedIn, website or portfolio with one scan. Customize and download with QRLPro.";

export const Route = createFileRoute("/qr-codes-for-business-cards")({
  head: () => pageMeta("/qr-codes-for-business-cards", TITLE, DESC),
  component: Page,
});

const SECTIONS: SeoSection[] = [
  {
    heading: "Create a QR Code for Your Business Card",
    paragraphs: [
      "You can create a business card QR code by entering the webpage address you want to share and adjusting the design to suit your brand.",
    ],
    subsections: [
      {
        heading: "Step 1: Choose your destination",
        paragraphs: ["Your LinkedIn profile, portfolio, business website or another online page."],
      },
      {
        heading: "Step 2: Enter the website URL",
        paragraphs: ["Paste the complete web address into the URL field."],
      },
      {
        heading: "Step 3: Customize the design",
        paragraphs: ["Select foreground and background colours that match your business card."],
      },
      {
        heading: "Step 4–6: Size, margin and error correction",
        paragraphs: [
          "Choose the size (default 512px), adjust the margin (default 4 modules), and select error correction (Medium, 15%, is the default).",
        ],
      },
      {
        heading: "Step 7: Add your logo (optional)",
        paragraphs: ["Upload a company or personal logo to give the QR code a branded appearance."],
      },
      {
        heading: "Step 8–9: Generate and check the preview",
        paragraphs: [
          "Click Generate QR Code, then scan the generated code with your smartphone and confirm that it opens the correct destination.",
        ],
      },
    ],
  },
  {
    heading: "What Should You Link to Your Business Card QR Code?",
    paragraphs: [
      "The best destination depends on the kind of connection you want to build. A LinkedIn profile helps new contacts connect with you and learn about your professional experience. A personal website shares your background, services, achievements and other important information. An online portfolio gives potential clients or employers a convenient way to explore your previous work.",
      "An appointment booking page lets customers or partners view your available meeting times, while a company website directs visitors to your organization's services and contact information. Choose a destination that's easy to navigate on a mobile phone, and scan the QR code to check that the page opens correctly before printing your cards.",
    ],
  },
  {
    heading: "Share Contact Details Without Opening a Website",
    paragraphs: [
      "Not everyone wants to direct visitors to a website. Sometimes the main purpose of a business card is simply to share a person's name, phone number and email address. A text QR code can store contact information — full name, job title, phone number, email, company name and website — in a format that compatible smartphone applications can recognize.",
      "A properly formatted vCard (VCF) contains structured contact information that compatible devices and applications may offer to save as a contact. Try our Text to QR Code Generator to create a code containing text or formatted contact information, and make sure the reader supports the format you choose before printing it.",
    ],
  },
  {
    heading: "Where Should You Place the QR Code on a Business Card?",
    paragraphs: [
      "A well-positioned QR code should be easy to notice without taking attention away from your name, designation and other important details. Use the back of the card to keep the front focused on your name and company details, leave enough clear space around the pattern, and choose a size large enough for smartphone cameras to read comfortably.",
      "Maintain good contrast (dark patterns on light backgrounds generally scan more easily), avoid unnecessary decoration close to the code, and test before printing. For a standard business card, a code around 1.5–2 cm wide can be a useful starting point, but the ideal size depends on its complexity, printing quality and scanning conditions.",
    ],
  },
  {
    heading: "Use the Same QR Code Across Your Entire Print Batch",
    paragraphs: [
      "One advantage of a static QR code is that you can use the same design across all your business cards — whether you're printing 100 or 1,000 cards, generate the code once and include the same image on every card.",
      "However, static QR codes store their information directly. If your phone number, website address, LinkedIn profile or other encoded details change, the existing printed code cannot be edited — you'll need to generate a new one for your next batch. One useful approach is to link your code to a professional profile page you control, so you can update the information there while keeping its web address unchanged.",
    ],
  },
];

const FAQ: [string, string][] = [
  [
    "What should a business card QR code link to?",
    "You can link it to your LinkedIn profile, company website, online portfolio, digital contact page or appointment booking page. Choose a destination that gives the person receiving your card useful information about you or your business.",
  ],
  [
    "Can the QR code save my contact details directly to someone's phone?",
    "Yes, if the code contains properly formatted vCard information and the scanning device or application supports it. Compatible phones may display an option to add the details to their contacts. Plain text containing a phone number or email address does not always create a ready-to-save contact.",
  ],
  [
    "How small can a QR code be on a business card?",
    "A printed QR code around 1.5–2 cm wide can be a reasonable starting point for many business cards. However, the required dimensions depend on the amount of encoded information, design complexity and print quality. Always test a physical sample before printing in bulk.",
  ],
  [
    "Does a business card QR code expire?",
    "A static QR code does not have an automatic expiry date. It can continue working as long as the encoded destination remains available. If the linked website or profile is removed or changed, the original code may no longer provide the expected result.",
  ],
  [
    "Can I add my company logo to the business card QR code?",
    `Yes. ${SITE.name} provides an optional logo upload feature. You can add your personal or company logo to customize the appearance. Keep it appropriately sized and test the final QR code before printing.`,
  ],
  [
    "Can I use the same QR code on digital and printed business cards?",
    "Yes. You can use the downloaded QR code image on printed business cards, digital business cards, email signatures and other materials. Make sure the image remains sharp and large enough to scan.",
  ],
];

function Page() {
  return (
    <SeoPage
      path="/qr-codes-for-business-cards"
      h1="QR Codes for Business Cards: Share Your Contact Details with One Scan"
      intro="Make your business card more useful by adding a QR code that connects people to your professional information — your LinkedIn profile, personal website, online portfolio or booking page — with one scan."
      initialType="url"
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}

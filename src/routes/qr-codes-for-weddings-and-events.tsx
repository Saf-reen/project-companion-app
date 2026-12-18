import { createFileRoute } from "@tanstack/react-router";
import { SeoPage, type SeoSection } from "@/components/seo/SeoPage";
import { SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const TITLE = `QR Codes for Weddings & Events – Free QR Generator | ${SITE.name}`;
const DESC =
  "Create free QR codes for wedding invitations, RSVP forms and shared photo albums. Customize and download QR codes for weddings and special events.";

export const Route = createFileRoute("/qr-codes-for-weddings-and-events")({
  head: () => pageMeta("/qr-codes-for-weddings-and-events", TITLE, DESC),
  component: Page,
});

const SECTIONS: SeoSection[] = [
  {
    heading: "Add a QR Code to Your Wedding Invitation",
    paragraphs: [
      "A wedding invitation can include more than just the date and venue — a QR code gives guests quick access to useful information about your celebration, such as an RSVP form and response deadline, the wedding date and venue details, an event schedule, directions, accommodation or travel details, and dress code or other special instructions.",
      `Copy your wedding website or RSVP page URL, paste it into the generator above and create your QR code. It's still a good idea to include a phone number or another traditional RSVP option on the invitation, so guests who aren't comfortable scanning QR codes have another way to respond.`,
    ],
  },
  {
    heading: "Create a Shared Photo Album for Guests",
    paragraphs: [
      "Your guests will probably capture plenty of special moments throughout the celebration. A shared photo album makes it easier to collect those pictures in one place — you can create one using a service such as Google Photos or an iCloud Shared Album, then copy its sharing link and turn it into a QR code.",
      "Place the printed code on reception tables, guest book stands, welcome boards, photo booth displays or thank-you cards. Before printing, check the album's sharing settings to make sure guests have the permission they need to add photos, and review who can access the album before sharing its link publicly.",
    ],
  },
  {
    heading: "Make Your QR Code Match Your Wedding Theme",
    paragraphs: [
      "A QR code doesn't have to look out of place on your wedding stationery — you can adjust its appearance to complement your invitation design while keeping it easy to scan. Customize the foreground color, background color, size, margin, error correction level, and optionally upload a logo for the centre of the code.",
      "Choose colours with strong contrast — a dark QR pattern on a light background is generally a reliable choice. Avoid placing decorative elements over the pattern or reducing the clear space around it.",
    ],
  },
  {
    heading: "Choose the Right Size for Wedding Invitations",
    paragraphs: [
      "Wedding invitations often contain detailed designs and limited space, so QR code size deserves attention. A code around 2 cm (0.8 inches) wide can be a starting point for a printed invitation, but the right size depends on the code's content, print quality and scanning conditions.",
      "Before printing all your invitations: generate your QR code, add it to a sample invitation design, print the sample at its actual size, scan it using different smartphones, and check that it opens the correct page without difficulty. If guests need to scan the code from a distance, such as from a welcome board, make it larger.",
    ],
  },
  {
    heading: "QR Codes for Birthdays, Baby Showers and Other Events",
    paragraphs: [
      "QR codes are useful for many celebrations beyond weddings. Birthday parties can share the venue location, party schedule or RSVP page. Baby showers can provide gift registry details, event information or a shared album. Family reunions can share the meeting location, schedule and photo collection link, and corporate events can give attendees access to registration forms, agendas or information pages.",
      "You can print the same QR code on different materials whenever you need it, as long as the original destination remains available.",
    ],
  },
  {
    heading: "Do Wedding QR Codes Expire?",
    paragraphs: [
      `${SITE.name} creates static QR codes, meaning the information or web address is stored directly in the code and does not depend on a subscription or redirect service. A static QR code does not automatically expire, but if it links to a website, RSVP form or photo album, that destination must remain active for the code to work as expected.`,
      "For example, if you update the content on your wedding website but keep the same web address, the QR code will continue to open that address. If you change the destination URL, you will need to create and print a new QR code.",
    ],
  },
];

const FAQ: [string, string][] = [
  [
    "Can a QR code replace the RSVP card entirely?",
    "Yes, you can link a QR code to an online RSVP form. However, keeping a phone number or traditional reply option is helpful for guests who may not use smartphones or prefer responding another way.",
  ],
  [
    "What is the smallest size for a wedding invitation QR code?",
    "Around 2 cm (0.8 inches) wide can be a useful starting point. The ideal size depends on the QR code design, print quality and scanning distance. Always test a printed sample before ordering invitations in bulk.",
  ],
  [
    "Can guests upload photos using a QR code?",
    "Yes. You can link a QR code to a shared photo album that allows guests to contribute pictures. Set the album's sharing permissions before printing and distributing the code.",
  ],
  [
    "Will the QR code still work if I update my wedding website?",
    "Yes, provided you update the content while keeping the same website address. A static QR code stores the original URL, so changing the destination address requires generating a new code.",
  ],
  [
    "Can I use the same QR code on invitations and reception signs?",
    "Yes. You can print the same code on invitations, table cards, welcome boards and other event materials. Make sure the linked website or album remains accessible.",
  ],
  [
    "Can I create wedding QR codes for free?",
    `Yes. You can use ${SITE.name} to generate a QR code, customize its appearance and download it for your wedding or event materials.`,
  ],
];

function Page() {
  return (
    <SeoPage
      path="/qr-codes-for-weddings-and-events"
      h1="QR Codes for Weddings & Events"
      intro="Make your wedding invitations and event arrangements easier with QR codes. Add a code that takes guests directly to your wedding website, RSVP form, event details or shared photo album, instead of typing long web addresses."
      initialType="url"
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}

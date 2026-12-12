import { createFileRoute } from "@tanstack/react-router";
import { SeoPage, type SeoSection } from "@/components/seo/SeoPage";
import { SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const TITLE = `QR Codes for Restaurant Menus: Free Generator & Setup Guide | ${SITE.name}`;
const DESC =
  "Put your menu online and link it with a free QR code for table tents, stickers or window signs. No app, no sign-up, and the code never expires.";

export const Route = createFileRoute("/qr-codes-for-restaurant-menus")({
  head: () => pageMeta("/qr-codes-for-restaurant-menus", TITLE, DESC),
  component: Page,
});

const SECTIONS: SeoSection[] = [
  {
    heading: "What you need before making the code",
    paragraphs: [
      "A QR code for a menu doesn't hold the menu itself — it holds a web address that points to one. So the first step is getting your menu online somewhere: a PDF uploaded to your website, a plain page listing dishes and prices, or a menu page from a site builder you already use. Once that page has its own address, paste it into the generator above and your code is ready.",
      "If you don't have a website, a single PDF hosted on Google Drive or Dropbox with link sharing turned on works too, though a proper web page tends to load faster and looks better on a phone screen.",
    ],
  },
  {
    heading: "Where to put the code on the table",
    paragraphs: [
      "A small table tent or a sticker in the corner of the table works better than a large printed sign — diners' phones only need to be a few inches away, and a huge code doesn't scan any faster. Keep one at each table, at the counter for walk-ups, and on the front door or window for people deciding whether to come in.",
      "Print a plain-language note under the code, like 'Scan for our menu,' since not everyone recognizes a QR code on sight.",
    ],
  },
  {
    heading: "Keep the price list updated without reprinting",
    paragraphs: [
      "Because this is a static code, the code itself always points to the same web address — it's the page at that address you update. Change a price or swap a dish on your menu page, and every table tent and sticker already printed shows the new menu automatically, with nothing to reprint.",
      "This only works if the menu lives on a page you can edit yourself. If you used a one-off PDF link from a third party and that file gets moved or deleted, the code will stop working, so keep the menu on a page or file you control.",
    ],
  },
  {
    heading: "A note on printed, laminated menus",
    paragraphs: [
      "Some restaurants keep both: a short printed menu for the essentials, plus a QR code for the full menu, specials, or a translated version in another language. That way the table isn't empty if a phone has no signal, and regulars who already know what they want don't need to pull out their phone at all.",
    ],
  },
];

const FAQ: [string, string][] = [
  [
    "Do customers need an app to scan a restaurant menu QR code?",
    "No. Every modern iPhone and Android phone can scan a QR code with the built-in camera app, no download needed.",
  ],
  [
    "Can I update the menu after I've printed the code?",
    "Yes, as long as the menu lives on a page or file you can edit. The code points to that page's address, which doesn't change even when the content on it does.",
  ],
  [
    "Should I use a link code or a PDF?",
    "A web page usually loads faster and reads better on a phone than a PDF, but either works — paste either address into the generator above.",
  ],
  [
    "Will this track how many people scan my menu?",
    "No. This code is static and generated in your browser, so there's no scan count or tracking tied to it.",
  ],
];

function Page() {
  return (
    <SeoPage
      path="/qr-codes-for-restaurant-menus"
      h1="QR Codes for Restaurant Menus"
      intro="Link a table tent, sticker or window sign to your menu online. Free, no app required for your guests, and the code keeps working as long as your menu page does."
      initialType="url"
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}

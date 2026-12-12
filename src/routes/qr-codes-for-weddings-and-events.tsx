import { createFileRoute } from "@tanstack/react-router";
import { SeoPage, type SeoSection } from "@/components/seo/SeoPage";
import { SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const TITLE = `QR Codes for Weddings & Events: Invitations, RSVPs & Photos | ${SITE.name}`;
const DESC =
  "Add a QR code to wedding invitations for your RSVP form, wedding website or shared photo album. Free generator, no sign-up, prints beautifully small.";

export const Route = createFileRoute("/qr-codes-for-weddings-and-events")({
  head: () => pageMeta("/qr-codes-for-weddings-and-events", TITLE, DESC),
  component: Page,
});

const SECTIONS: SeoSection[] = [
  {
    heading: "On the invitation: RSVP and wedding website",
    paragraphs: [
      "Most couples build their wedding on a site like The Knot, Zola, or a simple page of their own, with the RSVP form, schedule and directions all in one place. Put that page's address into the generator above, and guests can scan straight from the invitation card instead of typing a long web address by hand.",
      "Keep the printed invitation's wording in place too — 'RSVP by [date]' under the code — since some older relatives will still prefer to call or reply by mail, and the code should be a convenience, not the only option.",
    ],
  },
  {
    heading: "On the day: a shared photo album",
    paragraphs: [
      "A QR code on a table card, the guest book, or a sign near the photo booth can link to a shared album (Google Photos, iCloud Shared Album, or similar) so guests' phone photos land in one place without you asking everyone to text them over later. Set the album's sharing link to allow others to add photos before you generate the code.",
    ],
  },
  {
    heading: "Printing it small and keeping it elegant",
    paragraphs: [
      "Wedding stationery is usually smaller and more detailed than a poster, so test the code at the actual print size before ordering the full run — at least 2 cm (0.8 inch) across is a safe minimum on an invitation. A simple black code on white, or a color that still contrasts clearly with the background, scans far more reliably than a decorative color pairing that looks pretty but is hard for a camera to read.",
    ],
  },
  {
    heading: "Other events this works for",
    paragraphs: [
      "The same approach suits birthdays, baby showers, reunions and corporate events: one code for the event page or RSVP form, and optionally a second one for a shared photo album. Since each code is static, you can print invitations, place cards and signage at different times from the same two codes without regenerating anything.",
    ],
  },
];

const FAQ: [string, string][] = [
  [
    "Can a QR code replace the RSVP card entirely?",
    "It can, if your guests are comfortable with it, but many couples keep a printed RSVP option alongside the code for guests who prefer not to use a phone.",
  ],
  [
    "What's the smallest size a code can be on an invitation?",
    "About 2 cm (0.8 inch) across is a safe minimum. Print a test copy at actual size and scan it with your own phone before the full order.",
  ],
  [
    "Can the code link to a photo album guests can add to?",
    "Yes. Set the album's share settings to allow others to add photos, then generate a code for that share link.",
  ],
  [
    "Will the code still work if I update the wedding website later?",
    "Yes, as long as the page stays at the same address. The code points to the address, not a snapshot of the page, so edits to the site show up automatically.",
  ],
];

function Page() {
  return (
    <SeoPage
      path="/qr-codes-for-weddings-and-events"
      h1="QR Codes for Weddings & Events"
      intro="Link invitations to your RSVP form or wedding website, or add a code for a shared photo album guests can add to. Free, and it prints beautifully small."
      initialType="url"
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}

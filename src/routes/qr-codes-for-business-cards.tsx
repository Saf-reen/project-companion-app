import { createFileRoute } from "@tanstack/react-router";
import { SeoPage, type SeoSection } from "@/components/seo/SeoPage";
import { SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const TITLE = `QR Codes for Business Cards: Free Generator & Placement Tips | ${SITE.name}`;
const DESC =
  "Add a QR code to your business card that opens your LinkedIn, website or contact details. Free generator, no sign-up, works on any printer.";

export const Route = createFileRoute("/qr-codes-for-business-cards")({
  head: () => pageMeta("/qr-codes-for-business-cards", TITLE, DESC),
  component: Page,
});

const SECTIONS: SeoSection[] = [
  {
    heading: "What to link the code to",
    paragraphs: [
      "The most useful target depends on what you want the other person to do next. A LinkedIn profile works well if you want to stay connected professionally. A personal website or portfolio suits freelancers and anyone whose work speaks for itself. A direct link to book a meeting (a Calendly-style page) cuts out the back-and-forth of finding a time.",
      "Whichever you choose, paste that page's address into the generator above and test the result with your own phone before you send the card to print.",
    ],
  },
  {
    heading: "Contact details without a link",
    paragraphs: [
      "If you'd rather the code add your phone number and email straight to someone's contacts instead of opening a web page, use our text QR code generator and format the content as a vCard, or simply put your name, number and email as plain text — most phones will offer to save it as a contact when scanned.",
    ],
  },
  {
    heading: "Where to place it on the card",
    paragraphs: [
      "Leave the code a clear, unobstructed square on the card — the back is the usual spot, since the front stays for your name and title. Keep a quiet margin of plain background around it; a code crowded right up against text or edges fails to scan more often than one with breathing room.",
      "At business-card size, print the code at least 1.5 cm (roughly 0.6 inch) across. Smaller than that, phone cameras start to struggle, especially in low light at a conference or a dim restaurant.",
    ],
  },
  {
    heading: "One code works for the whole print run",
    paragraphs: [
      "Because the code is static, you only need to generate it once — the same code goes on every card in the batch, whether that's 50 or 5,000. If your role, number or LinkedIn URL changes later, that batch of cards is done; print a new one with a fresh code rather than trying to edit what's already printed.",
    ],
  },
];

const FAQ: [string, string][] = [
  [
    "What should a business card QR code link to?",
    "Whatever you'd want someone to see next: your LinkedIn, a portfolio site, or a booking page. There's no single right answer — it depends on your work.",
  ],
  [
    "Can the code save my contact details directly to someone's phone?",
    "Yes, if you encode your details as a vCard or plain contact text instead of a link, using the text QR code generator.",
  ],
  [
    "How small can the code be on a business card?",
    "About 1.5 cm (0.6 inch) across is a safe minimum. Test a printed sample with your own phone before ordering the full batch.",
  ],
  [
    "Does the code expire or stop working after a while?",
    "No. It's a static code with your link encoded directly into it, so it keeps working for as long as the destination page does.",
  ],
];

function Page() {
  return (
    <SeoPage
      path="/qr-codes-for-business-cards"
      h1="QR Codes for Business Cards"
      intro="Link your card to a LinkedIn profile, portfolio or booking page with one scan. Free generator, print-ready, and it never expires."
      initialType="url"
      sections={SECTIONS}
      faq={FAQ}
    />
  );
}

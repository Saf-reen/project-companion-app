import { createFileRoute } from "@tanstack/react-router";
import { Container, PageHeader } from "@/components/layout/Page";
import { CONTACT_EMAIL, SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const T = `Privacy Policy — ${SITE.name}`;
const D = `How ${SITE.name} handles your data: QR codes are generated locally in your browser.`;

export const Route = createFileRoute("/privacy")({
  head: () => pageMeta("/privacy", T, D),
  component: () => (
    <Container>
      <PageHeader title="Privacy Policy" />
      <p className="mb-6 text-sm text-muted-foreground">Last updated: December 2026</p>
      <div className="max-w-3xl space-y-4 text-muted-foreground">
        <p>
          <strong className="text-foreground">Local processing.</strong> QR codes are generated in
          your browser. The content you enter (links, text, Wi-Fi details, phone numbers) is never
          sent to a server — there is no backend and no account.
        </p>
        <p>
          <strong className="text-foreground">No accounts, no database.</strong> This site does not
          require sign-up and does not store your QR codes or usage anywhere.
        </p>
        <p>
          <strong className="text-foreground">Cookies and storage.</strong> We do not set tracking
          cookies of our own. Your browser's session storage may be used to remember that you closed
          a pop-up during your visit; it is cleared when you close the tab. See "Advertising" below
          for cookies set by our advertising partner.
        </p>
        <p>
          <strong className="text-foreground">Fonts and third parties.</strong> Fonts are served
          from this site, so your browser does not contact a font provider. We run no analytics
          service of our own.
        </p>
        <p>
          <strong className="text-foreground">Server logs.</strong> Like most websites, our hosting
          provider may keep standard server logs (such as IP address, browser type and the pages
          requested) for security and reliability.
        </p>
        <p>
          <strong className="text-foreground">Advertising.</strong> We keep the generator free by
          selling some ad space directly to businesses — those ads link to the advertiser's own
          site, which has its own privacy practices. We are also in the process of adding Google
          AdSense to fill unsold space. Once AdSense ads are live, Google may set cookies and use
          other identifiers to show ads based on your visits to this and other sites; Google's own
          policies explain what it collects and how. At that point you'll be able to see and adjust
          the ad topics associated with your browser, or opt out of personalized advertising
          entirely, at{" "}
          <a
            className="underline hover:text-foreground"
            href="https://adssettings.google.com/"
            target="_blank"
            rel="noreferrer"
          >
            Google's Ads Settings
          </a>{" "}
          or via{" "}
          <a
            className="underline hover:text-foreground"
            href="https://www.aboutads.info/choices/"
            target="_blank"
            rel="noreferrer"
          >
            aboutads.info
          </a>
          . Visitors from the EEA, UK or Switzerland will be shown a consent choice before any
          personalized ad is served, as required by Google's policies. This section will be updated
          once AdSense ads actually go live on the site.
        </p>
        <p>
          <strong className="text-foreground">Messages you send us.</strong> If you use the contact
          or advertising form, the details you type (name, email, message) are used only to reply to
          you. They may pass through a form-processing service on their way to our email.
        </p>
        <p>
          <strong className="text-foreground">Contact.</strong> Questions about this policy? Email{" "}
          <a className="underline hover:text-foreground" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </div>
    </Container>
  ),
});

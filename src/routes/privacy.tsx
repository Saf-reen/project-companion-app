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
          cookies. Your browser's session storage may be used to remember that you closed a pop-up
          during your visit; it is cleared when you close the tab.
        </p>
        <p>
          <strong className="text-foreground">Fonts and third parties.</strong> Fonts are served
          from this site, so your browser does not contact a font provider. We currently use no
          analytics service.
        </p>
        <p>
          <strong className="text-foreground">Server logs.</strong> Like most websites, our hosting
          provider may keep standard server logs (such as IP address, browser type and the pages
          requested) for security and reliability.
        </p>
        <p>
          <strong className="text-foreground">Advertising.</strong> The site displays ads from
          businesses we work with directly to keep the generator free. Ads link to the advertiser's
          own website, which has its own privacy practices. If a third-party ad network or analytics
          tool is ever enabled, this policy will be updated first.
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

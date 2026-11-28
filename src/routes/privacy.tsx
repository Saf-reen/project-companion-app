import { createFileRoute } from "@tanstack/react-router";
import { Container, LegalDraftNotice, PageHeader } from "@/components/layout/Page";

const T = "Privacy Policy — QRForge";
const D = "How QRForge handles your data: QR codes are generated locally in your browser.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: T },
      { name: "description", content: D },
      { property: "og:title", content: T },
      { property: "og:description", content: D },
    ],
  }),
  component: () => (
    <Container>
      <PageHeader title="Privacy Policy" />
      <LegalDraftNotice />
      <div className="max-w-3xl space-y-4 text-muted-foreground">
        <p>
          <strong className="text-foreground">Local processing.</strong> QR codes are generated in
          your browser. The content you enter is never sent to a server — there is no backend and no
          account.
        </p>
        <p>
          <strong className="text-foreground">No accounts, no database.</strong> This site does not
          require sign-up and does not store your QR codes or usage anywhere.
        </p>
        <p>
          <strong className="text-foreground">Advertising.</strong> The site displays ads from
          businesses we work with directly to keep the generator free. Ad images are served as
          static content from this site; if a third-party ad network is ever enabled, this policy
          will be updated first.
        </p>
        <p>
          <strong className="text-foreground">Contact.</strong> Questions? Reach us via the contact
          page.
        </p>
      </div>
    </Container>
  ),
});

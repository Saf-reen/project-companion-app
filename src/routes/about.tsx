import { createFileRoute, Link } from "@tanstack/react-router";
import { Container, PageHeader } from "@/components/layout/Page";
import { CONTACT_EMAIL, SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const T = `About ${SITE.name} — Free QR Code Generator`;
const D = `${SITE.name} is a free QR code generator with no sign-up. Learn how it works and how it is funded.`;

export const Route = createFileRoute("/about")({
  head: () => pageMeta("/about", T, D),
  component: AboutPage,
});

function AboutPage() {
  return (
    <Container>
      <PageHeader
        title={`About ${SITE.name}`}
        subtitle="A free QR code generator with no sign-up, no limits and no catch."
      />
      <div className="max-w-3xl space-y-8 text-muted-foreground">
        <section>
          <h2 className="text-2xl font-bold text-foreground">What {SITE.name} is</h2>
          <p className="mt-3">
            The name comes from QRL — Quick Response Link. {SITE.name} is a free tool for turning
            web links, text, Wi-Fi networks and WhatsApp chats into QR codes. You don't need an
            account, there is nothing to pay, and there is no limit on how many codes you can make.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-foreground">How it works</h2>
          <p className="mt-3">
            Codes are generated in your browser, so what you type is not uploaded. They are static
            codes: your content is written directly into the code, so it keeps working without
            relying on our servers. Every code is checked to make sure it can be scanned before you
            download it.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-foreground">Why it stays free</h2>
          <p className="mt-3">
            We pay for the site by showing a small number of ads for real businesses. If you would
            like to reach people who make and scan QR codes, see our{" "}
            <Link to="/advertise" className="underline hover:text-foreground">
              advertising page
            </Link>
            .
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-foreground">Get in touch</h2>
          <p className="mt-3">
            Questions, ideas or problems? Email{" "}
            <a className="underline hover:text-foreground" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>{" "}
            or use the{" "}
            <Link to="/contact" className="underline hover:text-foreground">
              contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </Container>
  );
}

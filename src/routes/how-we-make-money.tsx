import { createFileRoute, Link } from "@tanstack/react-router";
import { Container, PageHeader } from "@/components/layout/Page";
import { CONTACT_EMAIL, SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const T = `How We Make Money — What We Never Do | ${SITE.name}`;
const D = `${SITE.name} is free forever. No tracking, no redirects, no account. Here's exactly how the site is funded and what we never do.`;

export const Route = createFileRoute("/how-we-make-money")({
  head: () => pageMeta("/how-we-make-money", T, D),
  component: Page,
});

function Page() {
  return (
    <Container>
      <PageHeader
        title="How we make money, and what we never do"
        subtitle="No tracking, no redirects, no account. Free forever. Here's exactly how that works."
      />
      <div className="max-w-3xl space-y-8 text-muted-foreground">
        <section>
          <h2 className="text-2xl font-bold text-foreground">How we make money</h2>
          <p className="mt-3">
            We sell a small number of on-site ad placements directly to businesses, the same way a
            newspaper or a printed magazine sells ad space. There is no ad network, no bidding
            auction and no third-party ad script on this site. If a slot isn't sold, it just shows a
            plain "advertise with us" placeholder instead of an ad. See our{" "}
            <Link to="/advertise" className="underline hover:text-foreground">
              advertising page
            </Link>{" "}
            for details.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-foreground">What we never do</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong className="text-foreground">No tracking.</strong> We don't run analytics
              scripts, ad-network pixels or fingerprinting on this site, and what you type into the
              generator is never uploaded anywhere.
            </li>
            <li>
              <strong className="text-foreground">No redirects.</strong> Every QR code we generate
              encodes your content directly. It never points through our servers, so we have no way
              to see when or where it's scanned, and the code keeps working even if this site
              someday goes offline.
            </li>
            <li>
              <strong className="text-foreground">No account.</strong> There's nothing to sign up
              for and nothing to log into. You can't lose access to a code because you forgot a
              password or missed a renewal.
            </li>
            <li>
              <strong className="text-foreground">Free forever.</strong> There are no plan tiers, no
              usage limits and no premium features held back behind a paywall. Everything on this
              site is free and unlimited for everyone, funded only by the ads described above.
            </li>
          </ul>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-foreground">Why this matters</h2>
          <p className="mt-3">
            Some QR code services generate a short link that redirects through their own servers.
            That lets them track every scan — but it also means the code stops working the moment
            you stop paying, or if the company shuts down. Codes made here never expire, because
            they don't depend on us staying in business.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-foreground">Questions?</h2>
          <p className="mt-3">
            Email{" "}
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

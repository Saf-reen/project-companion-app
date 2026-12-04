import { createFileRoute } from "@tanstack/react-router";
import { Container, PageHeader } from "@/components/layout/Page";
import { SITE } from "@/config/config";
import { pageMeta } from "@/lib/seo";

const T = `Terms of Service — ${SITE.name}`;
const D = `The terms that apply when you use the ${SITE.name} QR code generator.`;

export const Route = createFileRoute("/terms")({
  head: () => pageMeta("/terms", T, D),
  component: () => (
    <Container>
      <PageHeader title="Terms of Service" />
      <p className="mb-6 text-sm text-muted-foreground">Last updated: December 2026</p>
      <ol className="max-w-3xl list-decimal space-y-4 pl-5 text-muted-foreground">
        <li>
          {SITE.name} is free to use, with no limit on the number of QR codes you generate. Static
          codes you have created remain yours and do not expire.
        </li>
        <li>
          You are responsible for the content you encode. Do not create codes linking to illegal,
          harmful or deceptive content.
        </li>
        <li>
          Advertisements shown on this site are placed directly for businesses we work with;
          advertisers are responsible for the content and legality of their own ads.
        </li>
        <li>
          The service is provided "as is" without warranties. Always test a code before printing it.
        </li>
      </ol>
    </Container>
  ),
});

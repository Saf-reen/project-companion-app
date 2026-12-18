import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Container, PageHeader } from "@/components/layout/Page";
import { QrGenerator } from "@/components/qr/QrGenerator";
import { Faq } from "@/components/seo/Faq";
import { Button } from "@/components/ui/button";
import { GENERATOR_PAGES, GUIDE_PAGES, TOOL_PAGES, USE_CASE_PAGES } from "@/config/pages";
import type { QrType } from "@/types";

export interface SeoSubsection {
  heading: string;
  paragraphs: string[];
}

export interface SeoSection {
  heading: string;
  paragraphs: string[];
  /** Optional h3 subsections nested under this section's h2 heading. */
  subsections?: SeoSubsection[];
}

/**
 * A search-friendly page: one H1, optional ready-to-use generator, text sections,
 * FAQ and links to related pages. Each page lives in its own route file and only
 * supplies content.
 */
export function SeoPage({
  path,
  h1,
  intro,
  initialType,
  tool,
  sections,
  faq,
}: {
  path: string;
  h1: string;
  intro: string;
  initialType?: QrType;
  /** A tool other than the QR generator, e.g. the reader or size calculator. Takes priority over initialType. */
  tool?: ReactNode;
  sections: SeoSection[];
  faq?: [string, string][];
}) {
  return (
    <Container>
      <PageHeader title={h1} subtitle={intro} />

      {(tool || initialType) && (
        <div className="mb-12 rounded-2xl border bg-surface p-4 md:p-6">
          {tool ?? <QrGenerator {...(initialType ? { initialType } : {})} />}
        </div>
      )}

      <article className="max-w-3xl space-y-8">
        {sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-2xl font-bold">{s.heading}</h2>
            {s.paragraphs.map((p, i) => (
              <p key={i} className="mt-3 text-muted-foreground">
                {p}
              </p>
            ))}
            {s.subsections?.map((sub) => (
              <div key={sub.heading} className="mt-5">
                <h3 className="text-lg font-semibold">{sub.heading}</h3>
                {sub.paragraphs.map((p, i) => (
                  <p key={i} className="mt-2 text-muted-foreground">
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </section>
        ))}
      </article>

      {faq && faq.length > 0 && (
        <section className="mt-12 max-w-3xl">
          <h2 className="text-2xl font-bold">Frequently asked questions</h2>
          <Faq faq={faq} />
        </section>
      )}

      <nav aria-label="Related pages" className="mt-14 grid gap-8 border-t pt-8 sm:grid-cols-3">
        <div>
          <h2 className="font-semibold">More QR code tools</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {[...GENERATOR_PAGES, ...TOOL_PAGES]
              .filter((p) => p.to !== path)
              .map((p) => (
                <li key={p.to}>
                  <Link to={p.to} className="text-muted-foreground underline hover:text-foreground">
                    {p.label}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
        <div>
          <h2 className="font-semibold">Guides</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {GUIDE_PAGES.filter((p) => p.to !== path).map((p) => (
              <li key={p.to}>
                <Link to={p.to} className="text-muted-foreground underline hover:text-foreground">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-semibold">Use cases</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {USE_CASE_PAGES.filter((p) => p.to !== path).map((p) => (
              <li key={p.to}>
                <Link to={p.to} className="text-muted-foreground underline hover:text-foreground">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {!initialType && !tool && (
        <div className="mt-10">
          <Button asChild size="lg">
            <Link to="/">Make a free QR code</Link>
          </Button>
        </div>
      )}
    </Container>
  );
}

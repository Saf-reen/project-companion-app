import { lazy, Suspense } from "react";

// The accordion UI pulls in a sizeable chunk (Radix's accordion primitive) that
// isn't needed for first paint, since the FAQ sits below the fold on every page
// that uses it. Loading it lazily keeps that weight off the critical path on
// mobile. The fallback renders the same questions and answers as plain text so
// nothing is missing while the interactive version loads.
const FaqAccordion = lazy(() => import("./FaqAccordion"));

function FaqPlain({ faq }: { faq: [string, string][] }) {
  return (
    <div className="mt-4 divide-y">
      {faq.map(([q, a]) => (
        <div key={q} className="py-4">
          <h3 className="font-medium">{q}</h3>
          <p className="mt-1 text-muted-foreground">{a}</p>
        </div>
      ))}
    </div>
  );
}

export function Faq({ faq }: { faq: [string, string][] }) {
  return (
    <Suspense fallback={<FaqPlain faq={faq} />}>
      <FaqAccordion faq={faq} />
    </Suspense>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { Infinity as InfinityIcon, Palette, ShieldCheck, Smartphone, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AdSlot } from "@/components/ads/AdSlot";
import { QrGenerator } from "@/components/qr/QrGenerator";
import { Faq } from "@/components/seo/Faq";
import { SITE } from "@/config/config";
import { GENERATOR_PAGES, GUIDE_PAGES, TOOL_PAGES, USE_CASE_PAGES } from "@/config/pages";
import { HOME_TITLE, pageMeta } from "@/lib/seo";

const TITLE = HOME_TITLE;
const DESC = SITE.description;

const FEATURES = [
  {
    icon: Zap,
    title: "Instant & private",
    text: "Codes are generated in your browser. Nothing you type is uploaded.",
  },
  {
    icon: InfinityIcon,
    title: "Never expire",
    text: "Static codes encode your content directly — no redirects that can break.",
  },
  {
    icon: Palette,
    title: "Make it yours",
    text: "Pick colors, size, margin and error correction with a live preview.",
  },
  {
    icon: Smartphone,
    title: "Scans everywhere",
    text: "Standard formats for Wi-Fi joining and WhatsApp chats on iOS and Android.",
  },
];

const STEPS = [
  "Choose a type — link, text, Wi-Fi or WhatsApp",
  "Fill it in and customize the look",
  "Download and print or share",
];

const FAQ: [string, string][] = [
  [
    "Do QR codes expire?",
    "No. Codes are static: your link or text is encoded directly into the image, so they keep working forever.",
  ],
  [
    "How many codes can I make?",
    "As many as you like, for free, forever. There's no limit and no account required.",
  ],
  [
    "Do I need an account?",
    "No. Nothing is stored on a server — codes are generated entirely in your browser.",
  ],
  [
    "Is this really free?",
    "Yes. The site is supported by advertising rather than subscriptions, so the generator itself stays free with no catch.",
  ],
  [
    "What can I put in a QR code?",
    "This site makes codes for web links, plain text, Wi-Fi network details and WhatsApp chats.",
  ],
  [
    "Can I print the QR codes I make?",
    "Yes. Download the SVG for sharp printing at any size, or a PNG for screens and documents. Test the printed code with a phone before ordering a large batch.",
  ],
  [
    "Are the codes safe to use?",
    "Codes made here are static and contain only what you type, with no tracking and no redirect through our servers.",
  ],
];

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export const Route = createFileRoute("/")({
  head: () => {
    const base = pageMeta("/", TITLE, DESC);
    // Cast needed: TanStack Router's runtime supports a `"script:ld+json"`
    // meta entry (see its headContentUtils), but the type for non-root
    // routes' head() doesn't model it.
    const faqMeta = { "script:ld+json": FAQ_JSON_LD } as unknown as (typeof base.meta)[number];
    return { ...base, meta: [...base.meta, faqMeta] };
  },
  component: Home,
});

function Home() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-4 py-20 text-center md:py-28">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-medium">
          <ShieldCheck className="h-3.5 w-3.5 text-primary" /> No sign-up · Unlimited · Static codes
          never expire
        </p>
        <h1 className="mx-auto max-w-3xl font-display text-5xl font-bold leading-tight md:text-6xl">
          Free QR code generator that just works. Forever.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
          Create unlimited codes with no sign-up and no account. Links, Wi-Fi, text and WhatsApp —
          scannable on every phone.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <a href="#generator">Start creating</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/advertise">Advertise with us</Link>
          </Button>
        </div>
      </section>

      <section id="generator" className="border-y bg-surface scroll-mt-16">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <QrGenerator />
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        <AdSlot slot="home-below-generator" className="my-10" />

        <section className="py-10">
          <h2 className="text-3xl font-bold">Why {SITE.name}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-xl border bg-card p-5">
                <f.icon className="h-6 w-6 text-primary" />
                <h3 className="mt-3 font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-10">
          <div className="flex flex-col items-start gap-6 rounded-3xl border bg-card p-8 md:flex-row md:items-center md:justify-between md:gap-8">
            <div>
              <h2 className="flex items-center gap-2 text-3xl font-bold">
                <InfinityIcon className="h-8 w-8 text-primary" /> Your code never expires
              </h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                Some QR services generate a short link that redirects through their own servers.
                Stop paying, or they shut down, and every code you printed stops working — even on
                signs and packaging you can't easily replace.
              </p>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                Codes made here encode your content directly, with nothing in between. There's no
                subscription to lapse and no server that has to stay online, so a code you make
                today will still scan in ten years.{" "}
                <Link to="/how-we-make-money" className="underline hover:text-foreground">
                  See how we make money
                </Link>
                .
              </p>
            </div>
            <Button asChild size="lg" variant="outline" className="shrink-0">
              <a href="#generator">Make a code that lasts</a>
            </Button>
          </div>
        </section>

        <section className="py-10">
          <h2 className="text-3xl font-bold">Make the right QR code</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GENERATOR_PAGES.map((p) => (
              <Link
                key={p.to}
                to={p.to}
                className="rounded-xl border bg-card p-5 transition-colors hover:border-primary"
              >
                <h3 className="font-semibold">{p.label}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            New to QR codes? Read:{" "}
            {GUIDE_PAGES.map((g, i) => (
              <span key={g.to}>
                {i > 0 && " · "}
                <Link to={g.to} className="underline hover:text-foreground">
                  {g.label}
                </Link>
              </span>
            ))}
          </p>
        </section>

        <section className="py-10">
          <h2 className="text-3xl font-bold">More free QR code tools</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {TOOL_PAGES.map((p) => (
              <Link
                key={p.to}
                to={p.to}
                className="rounded-xl border bg-card p-5 transition-colors hover:border-primary"
              >
                <h3 className="font-semibold">{p.label}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="py-10">
          <h2 className="text-3xl font-bold">QR codes for specific uses</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {USE_CASE_PAGES.map((p) => (
              <Link
                key={p.to}
                to={p.to}
                className="rounded-xl border bg-card p-5 transition-colors hover:border-primary"
              >
                <h3 className="font-semibold">{p.label}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="py-10">
          <h2 className="mb-8 font-display text-3xl font-bold">How it works</h2>
          <ol className="grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s} className="rounded-2xl border bg-card p-6">
                <span className="font-display text-4xl font-bold text-primary">{i + 1}</span>
                <p className="mt-3 font-medium">{s}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="grid gap-8 py-10 lg:grid-cols-[1fr_300px]">
          <div>
            <h2 className="text-3xl font-bold">Frequently asked questions</h2>
            <Faq faq={FAQ} />
          </div>
          <AdSlot slot="home-faq-sidebar" className="min-h-64" />
        </section>

        <section className="pb-20">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-primary p-10 text-primary-foreground md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-3xl font-bold">
                Run a business? Reach our visitors.
              </h2>
              <p className="mt-2 opacity-90">
                We run on-site advertising for businesses — get in touch to feature your ad here.
              </p>
            </div>
            <Button asChild size="lg" variant="secondary">
              <Link to="/advertise">Advertise with us</Link>
            </Button>
          </div>
        </section>
      </div>
    </main>
  );
}

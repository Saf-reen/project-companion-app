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
    text: "Your QR codes are generated directly in your browser. Your information doesn't need to be uploaded to our server for QR code generation.",
  },
  {
    icon: InfinityIcon,
    title: "Never expire",
    text: "Our static QR codes store your content directly inside the code. There are no subscription-based redirects or third-party short links required.",
  },
  {
    icon: Palette,
    title: "Make it yours",
    text: "Choose your preferred colors, adjust the size and margin, select an error correction level and preview your QR code before downloading.",
  },
  {
    icon: Smartphone,
    title: "Scan across devices",
    text: "Create QR codes using standard formats that work with compatible smartphone cameras and QR scanning applications.",
  },
];

const STEPS = [
  {
    title: "Choose what you want to share",
    text: "Select your preferred QR code type: URL, text, Wi-Fi or WhatsApp.",
  },
  {
    title: "Enter your details and customize",
    text: "Add the required information and adjust the available design settings, such as colors, size, margin and error correction level.",
  },
  {
    title: "Generate and download",
    text: "Click the Generate QR Code button, check your preview and download your finished QR code for sharing or printing.",
  },
];

const FAQ: [string, string][] = [
  [
    "Do QR codes expire?",
    `Static QR codes created with ${SITE.name} have no built-in expiry date. Since the information is encoded directly in the QR code, it doesn't depend on a subscription-based redirect service. However, an external website or destination must remain available.`,
  ],
  [
    "How many QR codes can I make?",
    `You can create multiple QR codes using ${SITE.name}. Choose your preferred QR code type and create another whenever you need one.`,
  ],
  [
    "Do I need an account to create a QR code?",
    `No. You can use ${SITE.name} without creating an account or completing a sign-up process.`,
  ],
  [
    `Is ${SITE.name} really free?`,
    `Yes. ${SITE.name} offers free online QR code creation tools. You can enter your information, customize your design and generate your QR code without purchasing a subscription.`,
  ],
  [
    "What can I put inside a QR code?",
    "You can create QR codes containing website links, plain text, Wi-Fi connection information and WhatsApp contact links.",
  ],
  [
    "Can I print the QR codes I create?",
    "Yes. Download your QR code and use it on business cards, posters, restaurant menus, product packaging and other printed materials. Always test the printed version before distributing it.",
  ],
  [
    "Are QR codes safe to use?",
    "QR codes are a convenient way to share information, but they can also contain links to unsafe websites. Always check the destination before opening links, entering personal details or making payments.",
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
          <ShieldCheck className="h-3.5 w-3.5 text-primary" /> Free QR code generator
        </p>
        <h1 className="mx-auto max-w-3xl font-display text-5xl font-bold leading-tight md:text-6xl">
          Free QR Code Generator That Just Works. Forever.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
          Create unlimited QR codes with no sign-up and no account required. Whether you want to
          share a website, Wi-Fi connection, text message or WhatsApp contact, {SITE.name} makes it
          easy to create a QR code in just a few steps.
        </p>
        <p className="mx-auto mt-2 max-w-xl text-lg text-muted-foreground">
          Customize your design, preview your QR code and download it whenever you're ready.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <a href="#generator">Start creating</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/advertise">Advertise with us</Link>
          </Button>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Free to use. Simple to create. Ready to scan.
        </p>
      </section>

      <section id="generator" className="border-y bg-surface scroll-mt-16">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-center text-3xl font-bold">Create Your QR Code Online</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
            Sharing information doesn't have to be complicated. Choose what you want to share, enter
            your details and create a QR code that people can scan using their smartphone.
          </p>
          <div className="mt-8">
            <QrGenerator />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        <AdSlot slot="home-below-generator" className="my-10" />

        <section className="py-10">
          <h2 className="text-3xl font-bold">Why Choose {SITE.name}?</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Creating a QR code should be quick and straightforward. {SITE.name} gives you the
            essential tools to create and customize QR codes without unnecessary steps.
          </p>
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
                <InfinityIcon className="h-8 w-8 text-primary" /> Your QR Code Never Expires
              </h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                A QR code should keep working long after you've printed it on a business card,
                shared it with a customer or placed it on your product packaging.
              </p>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                Some QR code services rely on short links that redirect through their own servers.
                If those services stop working or a subscription expires, the destination may no
                longer be accessible.
              </p>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                {SITE.name} creates static QR codes that encode your information directly into the
                QR pattern. There's no subscription-based redirect service between the code and its
                content. Once created, your static QR code has no built-in expiry date.{" "}
                <Link to="/how-we-make-money" className="underline hover:text-foreground">
                  See how we make money
                </Link>
                .
              </p>
              <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
                Keep in mind that a website or other external destination must remain available for
                its QR code to work as intended.
              </p>
            </div>
            <Button asChild size="lg" variant="outline" className="shrink-0">
              <a href="#generator">Make a Code That Lasts</a>
            </Button>
          </div>
        </section>

        <section className="py-10">
          <h2 className="text-3xl font-bold">Make the Right QR Code for What You Need</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Not every QR code serves the same purpose. Choose the type that matches the information
            you want to share.
          </p>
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
          <h2 className="text-3xl font-bold">More Free QR Code Tools</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Already have a QR code? Or planning to print one for your business? Explore these
            additional tools to make working with QR codes easier.
          </p>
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
          <h2 className="text-3xl font-bold">Simple Ways to Use QR Codes in Everyday Life</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            QR codes have become a convenient way to connect printed materials with digital
            information. From small businesses to personal projects, there are many ways to use
            them.
          </p>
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
          <h2 className="font-display text-3xl font-bold">
            Create Your QR Code in Three Simple Steps
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            You don't need special software or technical knowledge to get started. Follow these
            simple steps.
          </p>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-2xl border bg-card p-6">
                <span className="font-display text-4xl font-bold text-primary">{i + 1}</span>
                <h3 className="mt-3 font-medium">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-muted-foreground">That's it! Your QR code is ready to use.</p>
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
                Run a Business? Reach Our Visitors.
              </h2>
              <p className="mt-2 opacity-90">
                Looking for a simple way to introduce your business, product or service to our
                audience? We offer on-site advertising opportunities for businesses interested in
                reaching people who use online tools and digital resources.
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

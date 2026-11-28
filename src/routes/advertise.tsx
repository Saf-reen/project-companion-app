import { createFileRoute } from "@tanstack/react-router";
import { Mail, MousePointerClick, ShieldCheck, Users } from "lucide-react";
import { useState, type FormEvent } from "react";
import { AdSlot } from "@/components/ads/AdSlot";
import { Container, PageHeader } from "@/components/layout/Page";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ADVERTISE_EMAIL } from "@/config/config";

const T = "Advertise with Us — QRForge";
const D =
  "Put your business in front of people generating and scanning QR codes. Get in touch to run an ad on QRForge.";

export const Route = createFileRoute("/advertise")({
  head: () => ({
    meta: [
      { title: T },
      { name: "description", content: D },
      { property: "og:title", content: T },
      { property: "og:description", content: D },
    ],
  }),
  component: AdvertisePage,
});

const POINTS = [
  {
    icon: Users,
    title: "Engaged visitors",
    text: "People come here with intent — to make something they'll print, share or scan.",
  },
  {
    icon: MousePointerClick,
    title: "Clear, simple placements",
    text: "A handful of static ad spots across the site, not a wall of banners.",
  },
  {
    icon: ShieldCheck,
    title: "No bidding, no dashboards",
    text: "We place your ad directly after a quick conversation — no self-serve ad platform to learn.",
  },
];

function AdvertisePage() {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Advertising inquiry — ${business || name}`);
    const body = encodeURIComponent(
      `${message}\n\nBusiness: ${business}\nContact: ${name} (${email})`,
    );
    window.location.href = `mailto:${ADVERTISE_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <Container>
      <PageHeader
        title="Advertise with us"
        subtitle="QRForge is free for everyone to use. We keep it that way by running a small number of ads for real businesses — all contact happens right here on the site, not over the phone."
      />

      <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="space-y-10">
          <section className="grid gap-4 sm:grid-cols-3">
            {POINTS.map((p) => (
              <div key={p.title} className="rounded-xl border bg-card p-5">
                <p.icon className="h-6 w-6 text-primary" />
                <h3 className="mt-3 font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.text}</p>
              </div>
            ))}
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold">Example placement</h2>
            <p className="mb-4 text-sm text-muted-foreground">
              This is what an ad slot looks like today, before it's filled.
            </p>
            <AdSlot slot="advertise-example" className="h-40" />
          </section>

          <section className="rounded-2xl border bg-card p-6">
            <h2 className="mb-4 text-xl font-bold">Tell us about your business</h2>
            <form onSubmit={submit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="n">Your name</Label>
                  <Input
                    id="n"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    maxLength={100}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="b">Business name</Label>
                  <Input
                    id="b"
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                    maxLength={150}
                    required
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="e">Email</Label>
                <Input
                  id="e"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  maxLength={255}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="m">What would you like to advertise?</Label>
                <Textarea
                  id="m"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  maxLength={2000}
                  required
                />
              </div>
              <Button type="submit">
                <Mail /> Open email to send
              </Button>
              <p className="text-xs text-muted-foreground">
                This opens your email app with the message filled in, addressed to {ADVERTISE_EMAIL}
                .
              </p>
            </form>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
          <AdSlot slot="advertise-sidebar" className="min-h-64" />
        </aside>
      </div>
    </Container>
  );
}

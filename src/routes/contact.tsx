import { createFileRoute } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Container, PageHeader } from "@/components/layout/Page";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_EMAIL } from "@/config/config";

const T = "Contact — QRForge";
const D = "Get in touch with the QRForge team about QR codes, advertising or partnerships.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: T },
      { name: "description", content: D },
      { property: "og:title", content: T },
      { property: "og:description", content: D },
    ],
  }),
  component: ContactPage,
});

/**
 * Fully static — there's no backend to receive submissions, so the form
 * just opens the visitor's email client with the message prefilled.
 */
function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Message from ${name || "the QRForge website"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <Container>
      <PageHeader
        title="Contact us"
        subtitle={`Questions about QR codes or advertising? Email ${CONTACT_EMAIL} directly, or use the form below.`}
      />
      <form onSubmit={submit} className="max-w-lg space-y-4 rounded-2xl border bg-card p-6">
        <div className="space-y-1.5">
          <Label htmlFor="n">Name</Label>
          <Input
            id="n"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={100}
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="e">Your email</Label>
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
          <Label htmlFor="m">Message</Label>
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
          This opens your email app with the message filled in — nothing is sent from this page or
          stored anywhere.
        </p>
      </form>
    </Container>
  );
}

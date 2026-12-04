import { createFileRoute } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Container, PageHeader } from "@/components/layout/Page";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_EMAIL, FORM_ENDPOINT, SITE } from "@/config/config";
import { submitForm } from "@/lib/forms";
import { pageMeta } from "@/lib/seo";

const T = `Contact — ${SITE.name}`;
const D = `Get in touch with the ${SITE.name} team about QR codes, advertising or partnerships.`;

export const Route = createFileRoute("/contact")({
  head: () => pageMeta("/contact", T, D),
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

  const [sending, setSending] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = `Message from ${name || `the ${SITE.name} website`}`;
    const body = `${message}\n\n— ${name} (${email})`;
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSending(true);
    try {
      const mode = await submitForm({ name, email, message, _subject: subject }, mailto);
      if (mode === "sent") {
        toast.success("Message sent. Thank you!");
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch {
      toast.error(`Couldn't send that. Please email ${CONTACT_EMAIL} directly.`);
    } finally {
      setSending(false);
    }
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
        <Button type="submit" disabled={sending}>
          <Mail /> {FORM_ENDPOINT ? (sending ? "Sending…" : "Send message") : "Open email to send"}
        </Button>
        <p className="text-xs text-muted-foreground">
          {FORM_ENDPOINT
            ? "Your message is emailed to our team. We only use your details to reply to you."
            : "This opens your email app with the message filled in — nothing is sent from this page or stored anywhere."}
        </p>
      </form>
    </Container>
  );
}

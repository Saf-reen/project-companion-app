import { Link } from "@tanstack/react-router";
import { SITE } from "@/config/config";
import { GENERATOR_PAGES, GUIDE_PAGES, TOOL_PAGES, USE_CASE_PAGES } from "@/config/pages";
import { Logo } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <Logo />
          <p className="max-w-sm text-sm text-muted-foreground">
            {SITE.name} makes it easier to create, customize and read QR codes online. Explore our
            free QR code tools for links, Wi-Fi, WhatsApp and text, and find simple ways to share
            information through scannable codes.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
          <Link to="/about" className="hover:text-foreground">
            About Us
          </Link>
          <Link to="/contact" className="hover:text-foreground">
            Contact Us
          </Link>
          <Link to="/privacy" className="hover:text-foreground">
            Privacy Policy
          </Link>
          <Link to="/terms" className="hover:text-foreground">
            Terms & Conditions
          </Link>
          <Link to="/how-we-make-money" className="hover:text-foreground">
            How we make money
          </Link>
          <Link to="/advertise" className="hover:text-foreground">
            Advertise With Us
          </Link>
        </nav>
      </div>
      <nav
        aria-label="QR code tools and guides"
        className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 px-4 pb-6 text-sm text-muted-foreground"
      >
        {[...GENERATOR_PAGES, ...TOOL_PAGES, ...GUIDE_PAGES, ...USE_CASE_PAGES].map((p) => (
          <Link key={p.to} to={p.to} className="hover:text-foreground">
            {p.label}
          </Link>
        ))}
      </nav>
      <p className="pb-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {SITE.name}. Free to use, supported by advertising.
      </p>
    </footer>
  );
}

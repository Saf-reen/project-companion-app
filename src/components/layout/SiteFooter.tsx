import { Link } from "@tanstack/react-router";
import { SITE } from "@/config/config";
import { GENERATOR_PAGES, GUIDE_PAGES, TOOL_PAGES } from "@/config/pages";
import { Logo } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <Logo />
          <p className="max-w-sm text-sm text-muted-foreground">
            Free static QR codes that never expire. Generated entirely in your browser — no sign-up,
            no limits.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <Link to="/about" className="hover:text-foreground">
            About
          </Link>
          <Link to="/advertise" className="hover:text-foreground">
            Advertise
          </Link>
          <Link to="/how-we-make-money" className="hover:text-foreground">
            How we make money
          </Link>
          <Link to="/privacy" className="hover:text-foreground">
            Privacy Policy
          </Link>
          <Link to="/terms" className="hover:text-foreground">
            Terms
          </Link>
          <Link to="/contact" className="hover:text-foreground">
            Contact
          </Link>
        </nav>
      </div>
      <nav
        aria-label="QR code tools and guides"
        className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 px-4 pb-6 text-sm text-muted-foreground"
      >
        {[...GENERATOR_PAGES, ...TOOL_PAGES, ...GUIDE_PAGES].map((p) => (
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

import { Link } from "@tanstack/react-router";

import { BRAND } from "@/config/siteConfig";
import { Mail } from "lucide-react";

import { emailUrl, instagramProfileUrl, whatsappUrl } from "@/lib/inquiry";

import { InstagramIcon, WhatsAppIcon } from "./BrandIcons";
import { Logo } from "./Logo";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/team", label: "Team" },
  { to: "/contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-5 sm:py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="sm:col-span-2 md:col-span-1">
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            {BRAND.tagline} {BRAND.positioning} for students.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold text-foreground">Quick links</h2>
          <ul className="mt-2 text-sm">
            {LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="inline-flex min-h-10 items-center text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-foreground">Connect</h2>
          <div className="mt-4 flex gap-3">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with BuilDora on WhatsApp"
              className="flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-whatsapp hover:text-whatsapp"
            >
              <WhatsAppIcon className="size-5" />
            </a>
            <a
              href={instagramProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="BuilDora on Instagram"
              className="flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-gold hover:text-gold"
            >
              <InstagramIcon className="size-5" />
            </a>
            <a
              href={emailUrl()}
              aria-label="Email BuilDora"
              className="flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Mail className="size-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto max-w-6xl space-y-2 px-4 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-5 text-xs text-muted-foreground">
          <p>
            <span className="font-semibold text-foreground">Academic integrity:</span>{" "}
            {BRAND.integrityNote}
          </p>
          <p>
            © {new Date().getFullYear()} {BRAND.name}. Built by students, for students.
          </p>
        </div>
      </div>
    </footer>
  );
}

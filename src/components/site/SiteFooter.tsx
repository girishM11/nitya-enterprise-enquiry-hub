import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

import logo from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/enquiry";
import { COMPANY, NAV_LINKS, OTHER_SERVICES, PRODUCTS } from "@/lib/site";

import { WhatsAppIcon } from "./WhatsAppIcon";

const linkClass = "text-sm text-ink-muted transition-colors hover:text-primary";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="hazard-stripe h-1.5" aria-hidden="true" />
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr_1.2fr]">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="" width={64} height={64} loading="lazy" className="h-16 w-16" />
            <span className="font-display text-lg leading-tight font-extrabold">
              NITYA <span className="text-primary">ENTERPRISES</span>
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-muted">
            Access equipment and material handling equipment on rent and for sale, backed by
            maintenance and inspection services — based in {COMPANY.location}.
          </p>
          <Button asChild variant="whatsapp" className="mt-6">
            <a href={whatsappUrl(`Hello ${COMPANY.name}, I would like to enquire.`)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> Chat on WhatsApp
            </a>
          </Button>
        </div>

        <nav aria-label="Quick links">
          <h2 className="text-sm font-bold tracking-widest text-ink-foreground uppercase">Quick Links</h2>
          <ul className="mt-5 space-y-3">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Products">
          <h2 className="text-sm font-bold tracking-widest text-ink-foreground uppercase">Products</h2>
          <ul className="mt-5 space-y-3">
            {PRODUCTS.map((p) => (
              <li key={p.slug}>
                <Link to="/products" hash={p.slug} className={linkClass}>
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h2 className="text-sm font-bold tracking-widest text-ink-foreground uppercase">Services</h2>
          <ul className="mt-5 space-y-3">
            <li>
              <Link to="/rental-services" className={linkClass}>
                Equipment Rental
              </Link>
            </li>
            <li>
              <Link to="/sales" className={linkClass}>
                Equipment Sales
              </Link>
            </li>
            {OTHER_SERVICES.map((s) => (
              <li key={s.slug}>
                <Link to="/other-services" hash={s.slug} className={linkClass}>
                  {s.short}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold tracking-widest text-ink-foreground uppercase">Contact</h2>
          <ul className="mt-5 space-y-4 text-sm text-ink-muted">
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="flex flex-col gap-1">
                <a href={COMPANY.phoneHref} className="transition-colors hover:text-primary">
                  {COMPANY.phone}
                </a>
                <a href={COMPANY.altPhoneHref} className="transition-colors hover:text-primary">
                  {COMPANY.altPhone}
                </a>
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <a href={`mailto:${COMPANY.email}`} className="break-all transition-colors hover:text-primary">
                {COMPANY.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <a href={COMPANY.mapLink} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary">
                {COMPANY.location}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <p className="container-site py-6 text-center text-sm text-ink-muted">
          © {COMPANY.name}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

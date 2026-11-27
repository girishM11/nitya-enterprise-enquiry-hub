import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SITE_IMAGES } from "@/lib/images";
import { COMPANY, NAV_LINKS, OTHER_SERVICES, PRODUCTS } from "@/lib/site";

import { usePreferences } from "./PreferencesProvider";
import { SiteImage } from "./SiteImage";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { WhatsAppLink } from "./WhatsAppLink";

const linkClass = "text-sm text-ink-muted transition-colors hover:text-primary";

export function SiteFooter() {
  const { t } = usePreferences();
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="hazard-stripe h-1.5" aria-hidden="true" />
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr_1.2fr]">
        <div>
          <Link to="/" className="flex items-center gap-3" aria-label={COMPANY.name}>
            <SiteImage image={SITE_IMAGES.logo} alt="" loading="lazy" className="h-16 w-16" />
            <span className="font-display text-lg leading-tight font-extrabold">
              NITYA <span className="text-primary">ENTERPRISES</span>
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-muted">
            {t("Access equipment and material handling equipment on rent and for sale, backed by maintenance and inspection services — based in")} {t(COMPANY.location)}.
          </p>
          <Button asChild variant="whatsapp" className="mt-6">
            <WhatsAppLink>
              <WhatsAppIcon /> {t("Chat on WhatsApp")}
            </WhatsAppLink>
          </Button>
        </div>

        <nav aria-label={t("Quick links")}>
          <h2 className="text-sm font-bold tracking-widest text-ink-foreground uppercase">{t("Quick Links")}</h2>
          <ul className="mt-5 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={linkClass}>
                  {t(link.label)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t("Products")}>
          <h2 className="text-sm font-bold tracking-widest text-ink-foreground uppercase">{t("Products")}</h2>
          <ul className="mt-5 space-y-3">
            {PRODUCTS.map((product) => (
              <li key={product.slug}>
                <Link to="/products" hash={product.slug} className={linkClass}>
                  {t(product.name)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t("Services")}>
          <h2 className="text-sm font-bold tracking-widest text-ink-foreground uppercase">{t("Services")}</h2>
          <ul className="mt-5 space-y-3">
            <li><Link to="/rental-services" className={linkClass}>{t("Equipment Rental")}</Link></li>
            <li><Link to="/sales" className={linkClass}>{t("Equipment Sales")}</Link></li>
            {OTHER_SERVICES.map((service) => (
              <li key={service.slug}>
                <Link to="/other-services" hash={service.slug} className={linkClass}>
                  {t(service.short)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold tracking-widest text-ink-foreground uppercase">{t("Contact")}</h2>
          <ul className="mt-5 space-y-4 text-sm text-ink-muted">
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="flex flex-col gap-1">
                <a href={COMPANY.phoneHref} className="transition-colors hover:text-primary">{COMPANY.phone}</a>
                <a href={COMPANY.altPhoneHref} className="transition-colors hover:text-primary">{COMPANY.altPhone}</a>
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <a href={`mailto:${COMPANY.email}`} className="break-all transition-colors hover:text-primary">{COMPANY.email}</a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <a href={COMPANY.mapLink} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary">
                {t(COMPANY.location)}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <p className="container-site py-6 text-center text-sm text-ink-muted">
          © {COMPANY.name}{t(". All Rights Reserved.")}
        </p>
      </div>
    </footer>
  );
}

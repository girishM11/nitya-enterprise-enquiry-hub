import { Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { COMPANY } from "@/lib/site";

import { usePreferences } from "./PreferencesProvider";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { WhatsAppLink } from "./WhatsAppLink";

export function CtaBand({
  title = "Tell us what your site needs.",
  text = "Share the equipment, duration and location — we'll respond with availability and a quotation.",
}: {
  title?: string;
  text?: string;
}) {
  const { t } = usePreferences();
  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="container-site">
        <Reveal>
          <div className="ink-grid relative overflow-hidden rounded-2xl bg-ink px-6 py-12 shadow-lift sm:px-12 sm:py-16">
            <div className="absolute inset-y-0 left-0 w-1.5 bg-primary" aria-hidden="true" />
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <h2 className="text-3xl font-extrabold text-balance text-ink-foreground sm:text-4xl">{t(title)}</h2>
                <p className="mt-3 text-lg text-ink-muted">{t(text)}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button asChild variant="hero" size="xl">
                  <Link to="/contact">
                    {t("Get a Free Quote")} <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="whatsapp" size="xl">
                  <WhatsAppLink>
                    <WhatsAppIcon /> WhatsApp
                  </WhatsAppLink>
                </Button>
                <Button asChild variant="onDark" size="xl">
                  <a href={COMPANY.phoneHref}>
                    <Phone aria-hidden="true" /> {COMPANY.phone}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

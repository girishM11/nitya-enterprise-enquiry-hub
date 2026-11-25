import { Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/enquiry";
import { COMPANY } from "@/lib/site";

import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function CtaBand({
  title = "Tell us what your site needs.",
  text = "Share the equipment, duration and location — we'll respond with availability and a quotation.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="container-site">
        <Reveal>
          <div className="ink-grid relative overflow-hidden rounded-2xl bg-ink px-6 py-12 shadow-lift sm:px-12 sm:py-16">
            <div className="absolute inset-y-0 left-0 w-1.5 bg-primary" aria-hidden="true" />
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <h2 className="text-3xl font-extrabold text-balance text-ink-foreground sm:text-4xl">{title}</h2>
                <p className="mt-3 text-lg text-ink-muted">{text}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button asChild variant="hero" size="xl">
                  <Link to="/contact">
                    Get a Free Quote <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="whatsapp" size="xl">
                  <a href={whatsappUrl(`Hello ${COMPANY.name}, I would like to enquire.`)} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon /> WhatsApp
                  </a>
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

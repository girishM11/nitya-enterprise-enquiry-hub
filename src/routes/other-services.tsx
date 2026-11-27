import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarCheck, ClipboardCheck, Layers, UserCog, Wrench, type LucideIcon } from "lucide-react";

import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { usePreferences } from "@/components/site/PreferencesProvider";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { SITE_IMAGES } from "@/lib/images";
import { OTHER_SERVICES } from "@/lib/site";

const TITLE = "Other Services — AMC, Maintenance & Inspection | NITYA ENTERPRISES";
const DESCRIPTION =
  "Annual maintenance contracts, machine maintenance, paid technical visits, equipment inspection and aluminium scaffolding sales and rental.";

export const Route = createFileRoute("/other-services")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OtherServices,
});

const ICONS: Record<(typeof OTHER_SERVICES)[number]["slug"], LucideIcon> = {
  amc: CalendarCheck,
  "machine-maintenance": Wrench,
  "paid-technical-visits": UserCog,
  "equipment-inspection": ClipboardCheck,
  "aluminium-scaffolding": Layers,
};

function OtherServices() {
  const { t } = usePreferences();
  return (
    <>
      <PageHero
        eyebrow={t("Other Services")}
        title={t("Keeping your equipment working.")}
        text={t("Maintenance, inspection and technical support for access and material handling equipment.")}
        image={SITE_IMAGES.maintenance}
      />

      <section className="py-16 sm:py-24">
        <div className="container-site">
          <div className="divide-y divide-border border-y border-border">
            {OTHER_SERVICES.map((service, index) => {
              const Icon = ICONS[service.slug];
              return (
                <Reveal key={service.slug}>
                  <article
                    id={service.slug}
                    className="group grid gap-6 py-10 transition-colors sm:py-14 lg:grid-cols-[auto_1fr_1.2fr_auto] lg:items-center lg:gap-10"
                  >
                    <span className="font-display text-5xl font-black text-border transition-colors duration-300 group-hover:text-primary">
                      0{index + 1}
                    </span>
                    <div className="flex items-center gap-4">
                      <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-lg bg-ink text-primary">
                        <Icon className="size-6" aria-hidden="true" />
                      </span>
                      <h2 className="text-2xl font-extrabold text-balance">{t(service.name)}</h2>
                    </div>
                    <div>
                      <p className="leading-relaxed text-muted-foreground">{t(service.description)}</p>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {t("Scope and charges are confirmed in your quotation.")}
                      </p>
                    </div>
                    <Button asChild variant="hero" size="lg">
                      <Link to="/contact" search={{ service: service.name }}>
                        {t("Enquire")} <ArrowRight aria-hidden="true" />
                      </Link>
                    </Button>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand title="Need service support for a machine?" text="Tell us the equipment and the issue — we'll advise on the right service." />
    </>
  );
}

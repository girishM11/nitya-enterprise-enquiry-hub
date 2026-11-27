import { Building2, Cog, Factory, HardHat, TrainTrack, Warehouse, type LucideIcon } from "lucide-react";

import { SITE_IMAGES } from "@/lib/images";
import { INDUSTRIES } from "@/lib/site";

import { usePreferences } from "./PreferencesProvider";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SiteImage } from "./SiteImage";

const ICONS: Record<(typeof INDUSTRIES)[number]["name"], LucideIcon> = {
  Construction: HardHat,
  Manufacturing: Factory,
  Warehousing: Warehouse,
  Infrastructure: TrainTrack,
  "Industrial Maintenance": Cog,
  "Commercial Buildings": Building2,
};

export function Industries() {
  const { t } = usePreferences();
  return (
    <section className="relative isolate overflow-hidden bg-ink py-20 sm:py-28">
      <SiteImage
        image={SITE_IMAGES.industries}
        alt=""
        sizes="100vw"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35"
      />
      <div className="absolute inset-0 -z-10 bg-ink/70" />
      <div className="container-site">
        <Reveal>
          <SectionHeading eyebrow={t("Industries We Serve")} title={t("Equipment for the sectors that build and run things.")} tone="dark" />
        </Reveal>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-xl bg-ink-foreground/10 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry, index) => {
            const Icon = ICONS[industry.name];
            return (
              <li key={industry.name} className="bg-ink/80 backdrop-blur-sm">
                <Reveal delay={index * 60} className="group h-full p-7 transition-colors duration-300 hover:bg-ink-soft">
                  <Icon className="size-8 text-primary transition-transform duration-300 group-hover:-translate-y-1" aria-hidden="true" />
                  <h3 className="mt-5 text-lg font-bold text-ink-foreground">{t(industry.name)}</h3>
                  <p className="mt-1.5 text-sm text-ink-muted">{t(industry.text)}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

import { Building2, Cog, Factory, HardHat, TrainTrack, Warehouse, type LucideIcon } from "lucide-react";

import industriesImg from "@/assets/industries.jpg";
import { INDUSTRIES } from "@/lib/site";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const ICONS: Record<(typeof INDUSTRIES)[number]["name"], LucideIcon> = {
  Construction: HardHat,
  Manufacturing: Factory,
  Warehousing: Warehouse,
  Infrastructure: TrainTrack,
  "Industrial Maintenance": Cog,
  "Commercial Buildings": Building2,
};

export function Industries() {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-20 sm:py-28">
      <img
        src={industriesImg}
        alt=""
        width={1536}
        height={1024}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35"
      />
      <div className="absolute inset-0 -z-10 bg-ink/70" />
      <div className="container-site">
        <Reveal>
          <SectionHeading eyebrow="Industries We Serve" title="Equipment for the sectors that build and run things." tone="dark" />
        </Reveal>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-xl bg-ink-foreground/10 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind, i) => {
            const Icon = ICONS[ind.name];
            return (
              <li key={ind.name} className="bg-ink/80 backdrop-blur-sm">
                <Reveal delay={i * 60} className="group h-full p-7 transition-colors duration-300 hover:bg-ink-soft">
                  <Icon className="size-8 text-primary transition-transform duration-300 group-hover:-translate-y-1" aria-hidden="true" />
                  <h3 className="mt-5 text-lg font-bold text-ink-foreground">{ind.name}</h3>
                  <p className="mt-1.5 text-sm text-ink-muted">{ind.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

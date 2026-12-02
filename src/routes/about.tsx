import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarClock, Headset, ShieldCheck, Smile, ThumbsUp, Wrench } from "lucide-react";

import { CtaBand } from "@/components/site/CtaBand";
import { Industries } from "@/components/site/Industries";
import { PageHero } from "@/components/site/PageHero";
import { ProjectGallery } from "@/components/site/ProjectGallery";
import { usePreferences } from "@/components/site/PreferencesProvider";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SiteImage } from "@/components/site/SiteImage";
import { Button } from "@/components/ui/button";
import { SITE_IMAGES } from "@/lib/images";
import { COMPANY } from "@/lib/site";

const TITLE = "About Us — NITYA ENTERPRISES";
const DESCRIPTION =
  "NITYA ENTERPRISES is an industrial equipment rental and sales company in Kalyan, Maharashtra, focused on quality equipment, reliable service and safety.";

export const Route = createFileRoute("/about")({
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
  component: About,
});

const VALUES = [
  { icon: ThumbsUp, title: "Quality Equipment", text: "We supply access and material handling equipment that is fit for demanding industrial work." },
  { icon: Wrench, title: "Reliable Service", text: "We aim to be dependable at every step — from the first enquiry to the end of the job." },
  { icon: Smile, title: "Customer Satisfaction", text: "We listen to what your site actually needs and recommend the equipment that suits it." },
  { icon: Headset, title: "Professional Support", text: "Clear communication and practical guidance from people who work with this equipment." },
  { icon: CalendarClock, title: "Flexible Rental Solutions", text: "Rental arrangements planned around your project's duration and requirements." },
  { icon: ShieldCheck, title: "Commitment to Safety", text: "Working at height carries risk. Safety guides how we supply and look after equipment." },
] as const;

function About() {
  const { t } = usePreferences();
  return (
    <>
      <PageHero
        eyebrow={t("About Us")}
        title={t("A professional partner for access equipment.")}
        text={`${COMPANY.name} ${t("is an industrial equipment rental and sales company based in")} ${t(COMPANY.location)}.`}
        image={SITE_IMAGES.yard}
      />

      <section className="py-20 sm:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow={t("Who We Are")} title={t("Rental, sales and service under one name.")}>
              {COMPANY.name} {t("specialises in access equipment and material handling equipment — offered on rent and for sale — together with industrial services that keep machines working.")}
            </SectionHeading>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t("Our range covers man lifts, boom lifts, scissor lifts, spider lifts, duck lifts, cranes, vertical mast boom lifts and aluminium scaffolding. Alongside the equipment, we provide annual maintenance contracts, machine maintenance, paid technical visits and equipment inspection.")}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="hero" size="xl">
                <Link to="/products">
                  {t("See our equipment")} <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl">
                <Link to="/contact">{t("Contact us")}</Link>
              </Button>
            </div>
          </Reveal>
          <Reveal delay={100} className="relative">
            <SiteImage
              image={SITE_IMAGES.maintenance}
              alt={t("Technician inspecting the hydraulics of a scissor lift")}
              sizes="(min-width: 1024px) 45vw, 100vw"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full rounded-xl object-cover shadow-lift"
            />
            <div className="absolute -bottom-3 -left-3 -z-10 h-full w-full rounded-xl border-2 border-primary" aria-hidden="true" />
          </Reveal>
        </div>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <div className="container-site">
          <Reveal>
            <SectionHeading eyebrow={t("What We Stand For")} title={t("Six commitments behind every enquiry.")} />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((value, index) => (
              <Reveal key={value.title} delay={index * 60} className="h-full">
                <div className="group h-full rounded-xl border border-border bg-card p-7 shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lift">
                  <span className="inline-flex size-12 items-center justify-center rounded-lg bg-accent text-primary-deep transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <value.icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-xl font-bold">{t(value.title)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(value.text)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProjectGallery />
      <Industries />
      <CtaBand title="Let's talk about your requirement." />
    </>
  );
}

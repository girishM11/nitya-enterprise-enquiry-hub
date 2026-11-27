import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarClock,
  ClipboardCheck,
  Headset,
  ShieldCheck,
  Tag,
  ThumbsUp,
  Truck,
  Wrench,
} from "lucide-react";

import { CtaBand } from "@/components/site/CtaBand";
import { Industries } from "@/components/site/Industries";
import { usePreferences } from "@/components/site/PreferencesProvider";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SiteImage } from "@/components/site/SiteImage";
import { Button } from "@/components/ui/button";
import { SITE_IMAGES } from "@/lib/images";
import { COMPANY, PRODUCTS } from "@/lib/site";

const TITLE = "NITYA ENTERPRISES — Access Equipment Rental, Sales & Services in Kalyan";
const DESCRIPTION =
  "Boom lifts, scissor lifts, man lifts, spider lifts, cranes and aluminium scaffolding on rent and for sale, with AMC, maintenance and inspection services.";

export const Route = createFileRoute("/")({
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
  component: Index,
});

const CORE_SERVICES = [
  {
    icon: Truck,
    title: "Machine Rental",
    text: "Access and lifting equipment on rent for the duration your project needs.",
    to: "/rental-services",
  },
  {
    icon: Tag,
    title: "Machine Sales",
    text: "New equipment and aluminium scaffolding, quoted to your requirement.",
    to: "/sales",
  },
  {
    icon: Wrench,
    title: "AMC & Maintenance",
    text: "Annual maintenance contracts and machine servicing support.",
    to: "/other-services",
  },
  {
    icon: ClipboardCheck,
    title: "Inspection & Technical Visits",
    text: "Equipment inspection and paid on-site technical visits.",
    to: "/other-services",
  },
] as const;

const WHY = [
  { icon: ThumbsUp, title: "Quality Equipment", text: "Machines chosen and maintained for dependable work at height." },
  { icon: CalendarClock, title: "Flexible Rental Solutions", text: "Rental terms shaped around your project schedule." },
  { icon: ShieldCheck, title: "Commitment to Safety", text: "Safe working practice sits at the centre of what we supply." },
  { icon: Headset, title: "Professional Support", text: "Direct, responsive help from enquiry through to site." },
  { icon: Wrench, title: "Reliable Service", text: "Maintenance and inspection services under the same roof." },
  { icon: Tag, title: "Rental or Purchase", text: "Hire what you need short-term, or buy for the long run." },
] as const;

const FEATURED = ["boom-lift", "scissor-lift", "spider-lift", "crane"];

function Index() {
  const { t } = usePreferences();
  const featured = PRODUCTS.filter((product) => FEATURED.includes(product.slug));

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink">
        <SiteImage
          image={SITE_IMAGES.hero}
          alt={t("Orange boom lifts and scissor lifts working on a steel structure at sunset")}
          sizes="100vw"
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full animate-slow-zoom object-cover"
        />
        <div className="hero-overlay absolute inset-0 -z-10" />

        <div className="container-site flex min-h-[min(calc(100svh-4.5rem),54rem)] flex-col justify-center py-20">
          <div className="max-w-3xl">
            <p className="eyebrow animate-rise text-primary">{t("Access Equipment · Rental · Sales · Service")}</p>
            <h1
              className="mt-6 animate-rise text-4xl leading-[1.05] font-black text-balance text-ink-foreground sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "100ms" }}
            >
              {t("Elevating Your Business with Reliable")} <span className="text-primary">{t("Access Solutions.")}</span>
            </h1>
            <p
              className="mt-6 max-w-2xl animate-rise text-lg leading-relaxed text-ink-muted sm:text-xl"
              style={{ animationDelay: "220ms" }}
            >
              {COMPANY.name} {t("supplies access and material handling equipment on rent and for sale — backed by maintenance, inspection and technical services for industrial and construction sites.")}
            </p>
            <div className="mt-9 flex animate-rise flex-wrap gap-3" style={{ animationDelay: "340ms" }}>
              <Button asChild variant="hero" size="xl">
                <Link to="/products">
                  {t("Explore Our Equipment")} <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="onDark" size="xl">
                <Link to="/contact">{t("Get a Free Quote")}</Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="hazard-stripe absolute inset-x-0 bottom-0 h-1.5" aria-hidden="true" />
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <SiteImage
              image={SITE_IMAGES.yard}
              alt={t("Rows of scissor lifts and boom lifts in an equipment yard")}
              sizes="(min-width: 1024px) 45vw, 100vw"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full rounded-xl object-cover shadow-lift"
            />
            <div className="absolute -right-3 -bottom-3 -z-10 h-full w-full rounded-xl border-2 border-primary" aria-hidden="true" />
          </Reveal>
          <Reveal delay={100}>
            <SectionHeading eyebrow={t("Who We Are")} title={t("Industrial equipment, supplied the professional way.")}>
              {COMPANY.name} {t("is an industrial equipment rental and sales company based in")} {t(COMPANY.location)}. {t("We provide access equipment and material handling equipment to businesses that need to work at height safely and keep their projects moving.")}
            </SectionHeading>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t("Whether you need a machine for a short job or want to own equipment outright, we offer both — along with the maintenance and inspection services to look after it.")}
            </p>
            <Button asChild variant="ink" size="xl" className="mt-8">
              <Link to="/about">
                {t("About")} {COMPANY.name} <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <div className="container-site">
          <Reveal>
            <SectionHeading eyebrow={t("Our Core Services")} title={t("Rent it, buy it, keep it running.")} />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_SERVICES.map((service, index) => (
              <Reveal key={service.title} delay={index * 70} className="h-full">
                <Link
                  to={service.to}
                  className="group flex h-full flex-col rounded-xl border border-border bg-card p-7 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-lift"
                >
                  <span className="inline-flex size-12 items-center justify-center rounded-lg bg-ink text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <service.icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-xl font-bold">{t(service.title)}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{t(service.text)}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-deep">
                    {t("Learn more")}
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-site">
          <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow={t("Featured Equipment")} title={t("Machines for work at height.")} />
            <Button asChild variant="outline" size="xl" className="shrink-0">
              <Link to="/products">
                {t("View all equipment")} <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product, index) => (
              <Reveal key={product.slug} delay={index * 70} className="h-full">
                <ProductCard product={product} detailed={false} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="ink-grid bg-ink py-20 sm:py-28">
        <div className="container-site">
          <Reveal>
            <SectionHeading eyebrow={t("Why Choose Us")} title={t("Why choose NITYA ENTERPRISES?")} tone="dark" />
          </Reveal>
          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map((item, index) => (
              <Reveal key={item.title} delay={index * 60} className="flex gap-5 border-t border-ink-foreground/15 pt-7">
                <item.icon className="size-7 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="text-lg font-bold text-ink-foreground">{t(item.title)}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{t(item.text)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Industries />
      <CtaBand />
    </>
  );
}

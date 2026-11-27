import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { usePreferences } from "@/components/site/PreferencesProvider";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { SITE_IMAGES } from "@/lib/images";
import { RENTAL_PRODUCTS } from "@/lib/site";

const TITLE = "Rental Services — Boom Lift, Scissor Lift & Crane Rental | NITYA ENTERPRISES";
const DESCRIPTION =
  "Rent man lifts, boom lifts, scissor lifts, spider lifts, duck lifts, cranes and aluminium scaffolding from NITYA ENTERPRISES, Kalyan, Maharashtra.";

export const Route = createFileRoute("/rental-services")({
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
  component: Rental,
});

const STEPS = [
  { title: "Share your requirement", text: "Tell us the equipment, working height, duration and project location through the enquiry form, WhatsApp or a call." },
  { title: "We confirm suitability", text: "We check which machine suits the task and confirm current availability for your dates." },
  { title: "Receive your quotation", text: "You receive a rental quotation with the terms for your review." },
  { title: "Equipment for your site", text: "Once you approve, the rental is arranged as per the agreed terms." },
];

function Rental() {
  const { t } = usePreferences();
  return (
    <>
      <PageHero
        eyebrow={t("Rental Services")}
        title={t("Equipment on rent, for as long as you need it.")}
        text={t("Hire access and lifting equipment for your project without the cost of ownership.")}
        image={SITE_IMAGES.scissorLift}
      >
        <Button asChild variant="hero" size="xl">
          <Link to="/contact" search={{ mode: "Rental" }}>
            {t("Send a Rental Enquiry")} <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </PageHero>

      <section className="py-16 sm:py-24">
        <div className="container-site">
          <Reveal>
            <SectionHeading eyebrow={t("Available for Rental")} title={t("Seven rental categories.")}>
              {t("Availability changes with project demand, so we confirm it at the time of your enquiry.")}
            </SectionHeading>
          </Reveal>
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {RENTAL_PRODUCTS.map((product, index) => (
              <Reveal key={product.slug} delay={(index % 4) * 70} className="h-full">
                <ProductCard product={product} actions="rental" detailed={false} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="ink-grid bg-ink py-20 sm:py-28">
        <div className="container-site">
          <Reveal>
            <SectionHeading eyebrow={t("How It Works")} title={t("The rental enquiry process.")} tone="dark" />
          </Reveal>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 80} className="border-t-2 border-primary pt-6">
                  <span className="font-display text-5xl font-black text-ink-foreground/20">0{index + 1}</span>
                  <h3 className="mt-3 text-lg font-bold text-ink-foreground">{t(step.title)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{t(step.text)}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand title="Ready to rent equipment?" text="Send your requirement and we'll confirm availability and share a rental quotation." />
    </>
  );
}

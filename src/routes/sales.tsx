import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Info } from "lucide-react";

import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PageHero } from "@/components/site/PageHero";
import { usePreferences } from "@/components/site/PreferencesProvider";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { SITE_IMAGES } from "@/lib/images";
import { PRODUCTS } from "@/lib/site";

const TITLE = "Machine Sales — New Access Equipment & Aluminium Scaffolding | NITYA ENTERPRISES";
const DESCRIPTION =
  "Buy new access equipment and aluminium scaffolding from NITYA ENTERPRISES. Request a quotation for boom lifts, scissor lifts, man lifts and more.";

export const Route = createFileRoute("/sales")({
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
  component: Sales,
});

function Sales() {
  const { t } = usePreferences();
  return (
    <>
      <PageHero
        eyebrow={t("Machine Sales")}
        title={t("New equipment and aluminium scaffolding.")}
        text={t("Own the equipment your operation depends on. Pricing is shared by quotation, based on the model and configuration you need.")}
        image={SITE_IMAGES.verticalMast}
      >
        <Button asChild variant="hero" size="xl">
          <a href="#sales-enquiry">
            {t("Request a Quotation")} <ArrowRight aria-hidden="true" />
          </a>
        </Button>
      </PageHero>

      <section className="py-16 sm:py-24">
        <div className="container-site">
          <Reveal>
            <SectionHeading eyebrow={t("Equipment for Sale")} title={t("Technical details, quoted to your requirement.")} />
            <p className="mt-6 flex max-w-3xl items-start gap-3 rounded-lg border border-primary/40 bg-accent p-4 text-sm leading-relaxed text-accent-foreground">
              <Info className="mt-0.5 size-5 shrink-0 text-primary-deep" aria-hidden="true" />
              <span>
                {t("Specifications marked")} <strong>{t("“On request”")}</strong> {t("depend on the model. Exact technical details, availability and price are provided in your quotation. Images are illustrative.")}
              </span>
            </p>
          </Reveal>
          <div className="mt-10 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {PRODUCTS.map((product, index) => (
              <Reveal key={product.slug} delay={(index % 3) * 70} className="h-full">
                <ProductCard product={{ ...product, slug: `sale-${product.slug}` }} actions="sales" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="sales-enquiry" className="bg-surface py-16 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <SectionHeading eyebrow={t("Sales Enquiry")} title={t("Request a quotation.")}>
              {t("Tell us which equipment you want to purchase and where it will be used. We'll come back with the available options, technical details and a quotation.")}
            </SectionHeading>
          </Reveal>
          <Reveal delay={100}>
            <EnquiryForm title="Sales enquiry form" defaults={{ mode: "Purchase", service: "Equipment Sales" }} />
          </Reveal>
        </div>
      </section>
    </>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Info } from "lucide-react";

import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { usePreferences } from "@/components/site/PreferencesProvider";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { SITE_IMAGES } from "@/lib/images";
import { PRODUCTS } from "@/lib/site";

const TITLE = "Products — Boom Lifts, Scissor Lifts, Cranes & Scaffolding | NITYA ENTERPRISES";
const DESCRIPTION =
  "Man lifts, boom lifts, scissor lifts, spider lifts, duck lifts, cranes, vertical mast boom lifts and aluminium scaffolding — enquire for rental or purchase.";

export const Route = createFileRoute("/products")({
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
  component: Products,
});

function Products() {
  const { t } = usePreferences();
  return (
    <>
      <PageHero
        eyebrow={t("Products")}
        title={t("Access and lifting equipment.")}
        text={t("Eight equipment categories, each available to enquire about for rental or purchase.")}
        image={SITE_IMAGES.boomLift}
      >
        <Button asChild variant="hero" size="xl">
          <Link to="/contact">
            {t("Request a Quotation")} <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </PageHero>

      <section className="py-16 sm:py-24">
        <div className="container-site">
          <Reveal>
            <p className="flex items-start gap-3 rounded-lg border border-primary/40 bg-accent p-4 text-sm leading-relaxed text-accent-foreground">
              <Info className="mt-0.5 size-5 shrink-0 text-primary-deep" aria-hidden="true" />
              <span>
                {t("Specifications marked")} <strong>{t("“On request”")}</strong> {t("vary by model. We share exact figures, models and current availability with your quotation. Images are illustrative.")}
              </span>
            </p>
          </Reveal>
          <div className="mt-10 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {PRODUCTS.map((product, index) => (
              <Reveal key={product.slug} delay={(index % 3) * 70} className="h-full">
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Not sure which machine fits the job?" text="Tell us the working height, location and task — we'll suggest suitable equipment." />
    </>
  );
}

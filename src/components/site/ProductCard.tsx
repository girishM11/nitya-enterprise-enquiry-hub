import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/site";

import { usePreferences } from "./PreferencesProvider";
import { SiteImage } from "./SiteImage";

export function ProductCard({
  product,
  actions = "both",
  detailed = true,
}: {
  product: Product;
  actions?: "both" | "rental" | "sales";
  detailed?: boolean;
}) {
  const { t } = usePreferences();
  const displayName = actions === "rental" ? `${t(product.name)} ${t("Rental")}` : t(product.name);

  return (
    <article
      id={product.slug}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-lift"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <SiteImage
          image={product.image}
          alt={`${displayName} — ${t("illustrative image")}`}
          sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute bottom-0 left-0 h-1 w-16 bg-primary transition-all duration-500 group-hover:w-full" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold">{displayName}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(product.description)}</p>

        {detailed ? (
          <>
            <dl className="mt-5 divide-y divide-border border-y border-border text-sm">
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-muted-foreground">{t(spec.label)}</dt>
                  <dd className="rounded-sm bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground">
                    {t(spec.value)}
                  </dd>
                </div>
              ))}
            </dl>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-md bg-surface p-3">
                <dt className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">{t("Rental")}</dt>
                <dd className="mt-1 font-medium">{t("Availability confirmed on enquiry")}</dd>
              </div>
              <div className="rounded-md bg-surface p-3">
                <dt className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">{t("Sales")}</dt>
                <dd className="mt-1 font-medium">{t("Availability confirmed on enquiry")}</dd>
              </div>
            </dl>
          </>
        ) : null}

        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          {actions !== "sales" ? (
            <Button asChild variant="hero" className="flex-1">
              <Link to="/contact" search={{ mode: "Rental", equipment: product.name }}>
                {t("Rental Enquiry")} <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          ) : null}
          {actions !== "rental" ? (
            <Button asChild variant={actions === "sales" ? "hero" : "ink"} className="flex-1">
              <Link to="/contact" search={{ mode: "Purchase", equipment: product.name }}>
                {t("Sales Enquiry")} <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  );
}

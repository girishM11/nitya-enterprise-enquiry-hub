import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/site";

export function ProductCard({
  product,
  actions = "both",
  detailed = true,
}: {
  product: Product;
  actions?: "both" | "rental" | "sales";
  detailed?: boolean;
}) {
  return (
    <article
      id={product.slug}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-lift"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={`${product.name} — illustrative image`}
          width={1400}
          height={933}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute bottom-0 left-0 h-1 w-16 bg-primary transition-all duration-500 group-hover:w-full" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold">{product.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.description}</p>

        {detailed ? (
          <>
            <dl className="mt-5 divide-y divide-border border-y border-border text-sm">
              {product.specs.map((s) => (
                <div key={s.label} className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-muted-foreground">{s.label}</dt>
                  <dd className="rounded-sm bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-md bg-surface p-3">
                <dt className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">Rental</dt>
                <dd className="mt-1 font-medium">Availability confirmed on enquiry</dd>
              </div>
              <div className="rounded-md bg-surface p-3">
                <dt className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">Sales</dt>
                <dd className="mt-1 font-medium">Availability confirmed on enquiry</dd>
              </div>
            </dl>
          </>
        ) : null}

        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          {actions !== "sales" ? (
            <Button asChild variant="hero" className="flex-1">
              <Link to="/contact" search={{ mode: "Rental", equipment: product.name }}>
                Rental Enquiry <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          ) : null}
          {actions !== "rental" ? (
            <Button asChild variant={actions === "sales" ? "hero" : "ink"} className="flex-1">
              <Link to="/contact" search={{ mode: "Purchase", equipment: product.name }}>
                Sales Enquiry <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  );
}

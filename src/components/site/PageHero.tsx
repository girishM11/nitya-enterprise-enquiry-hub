import type { ReactNode } from "react";

import type { ImageAsset } from "@/lib/images";

import { SiteImage } from "./SiteImage";

export function PageHero({
  eyebrow,
  title,
  text,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  text: string;
  image: ImageAsset;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <SiteImage
        image={image}
        alt=""
        sizes="100vw"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full animate-slow-zoom object-cover"
      />
      <div className="hero-overlay absolute inset-0 -z-10" />
      <div className="container-site py-20 sm:py-28 lg:py-32">
        <div className="max-w-2xl">
          <p className="eyebrow animate-rise text-primary">{eyebrow}</p>
          <h1
            className="mt-5 animate-rise text-4xl font-extrabold text-balance text-ink-foreground sm:text-5xl lg:text-6xl"
            style={{ animationDelay: "80ms" }}
          >
            {title}
          </h1>
          <p
            className="mt-5 animate-rise text-lg leading-relaxed text-ink-muted"
            style={{ animationDelay: "160ms" }}
          >
            {text}
          </p>
          {children ? (
            <div className="mt-8 flex animate-rise flex-wrap gap-3" style={{ animationDelay: "240ms" }}>
              {children}
            </div>
          ) : null}
        </div>
      </div>
      <div className="hazard-stripe absolute inset-x-0 bottom-0 h-1.5" aria-hidden="true" />
    </section>
  );
}

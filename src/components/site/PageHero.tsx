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
          <p className="eyebrow home-enter home-eyebrow text-primary">{eyebrow}</p>
          <h1
            className="home-enter home-headline mt-5 text-4xl font-extrabold text-balance text-ink-foreground sm:text-5xl lg:text-6xl"
          >
            {title}
          </h1>
          <p
            className="home-enter home-intro mt-5 text-lg leading-relaxed text-ink-muted"
          >
            {text}
          </p>
          {children ? (
            <div className="home-enter home-actions mt-8 flex flex-wrap gap-3">
              {children}
            </div>
          ) : null}
        </div>
      </div>
      <div className="hazard-stripe absolute inset-x-0 bottom-0 h-1.5" aria-hidden="true" />
    </section>
  );
}

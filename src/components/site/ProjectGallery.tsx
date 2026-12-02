import { ArrowLeft, ArrowRight, ImageIcon, Maximize2 } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PROJECT_GALLERY } from "@/lib/site";

import { usePreferences } from "./PreferencesProvider";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SiteImage } from "./SiteImage";

const FILTERS = [
  { value: "all", label: "All Photos" },
  { value: "machines", label: "Machines" },
  { value: "sites", label: "Site Photos" },
  { value: "completed", label: "Completed Projects" },
] as const;

export function ProjectGallery() {
  const { t } = usePreferences();
  const [filter, setFilter] = useState("all");
  const [activeId, setActiveId] = useState<string | null>(null);
  const photos = PROJECT_GALLERY.filter((photo) => filter === "all" || photo.category === filter);
  const activeIndex = photos.findIndex((photo) => photo.id === activeId);
  const active = photos[activeIndex];

  useEffect(() => {
    if (!activeId || photos.length < 2) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const direction = event.key === "ArrowLeft" ? -1 : 1;
      const next = photos[(activeIndex + direction + photos.length) % photos.length];
      if (next) setActiveId(next.id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeId, activeIndex, photos]);

  const step = (direction: number) => {
    const next = photos[(activeIndex + direction + photos.length) % photos.length];
    if (next) setActiveId(next.id);
  };

  return (
    <section className="project-gallery home-wash border-y border-border/60 py-20 sm:py-28">
      <div className="container-site">
        <Reveal>
          <SectionHeading eyebrow={t("Project Gallery")} title={t("Equipment. Sites. Work in focus.")} />
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {t("Images shown are illustrative. Verified project and site photos will be added when provided by NITYA ENTERPRISES.")}
          </p>
        </Reveal>
        <Tabs value={filter} onValueChange={setFilter} className="mt-8">
          <TabsList aria-label={t("Gallery categories")} className="grid h-auto w-full grid-cols-2 gap-1 bg-transparent p-0 sm:inline-flex sm:w-auto">
            {FILTERS.map((item) => (
              <TabsTrigger key={item.value} value={item.value} className="min-h-11 whitespace-normal rounded-md border border-border px-4 py-2 text-sm data-[state=active]:border-primary data-[state=active]:bg-accent data-[state=active]:text-foreground">
                {t(item.label)}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        {photos.length ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo, index) => (
              <Reveal key={photo.id} delay={index * 50} className="min-w-0">
                <figure className="group min-w-0">
                  <Button variant="ghost" className="gallery-photo relative block aspect-[4/3] h-auto w-full overflow-hidden rounded-lg p-0" aria-label={`${t("View photo")}: ${t(photo.title)}`} onClick={() => setActiveId(photo.id)}>
                    <SiteImage image={photo.image} alt={t(photo.alt)} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 group-focus-within:scale-105" />
                    <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" aria-hidden="true" />
                    <span className="absolute right-4 bottom-4 grid size-10 place-items-center rounded-full border border-ink-foreground/30 bg-ink/30 text-ink-foreground backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-1" aria-hidden="true"><Maximize2 /></span>
                  </Button>
                  <figcaption className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                    <h3 className="min-w-0 text-lg font-bold">{t(photo.title)}</h3>
                    {photo.illustrative && <span className="pt-1 text-xs text-muted-foreground">{t("Illustrative")}</span>}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : (
          <div role="status" className="mt-8 flex min-h-56 flex-col items-center justify-center gap-4 border-y border-border py-12 text-center">
            <ImageIcon className="size-8 text-primary-deep" aria-hidden="true" />
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">{t("Completed-project photos are awaiting the company’s approved images.")}</p>
          </div>
        )}
        <Dialog open={Boolean(active)} onOpenChange={(open) => { if (!open) setActiveId(null); }}>
          <DialogContent className="max-h-[92svh] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto rounded-lg border-border bg-background p-4 pt-12 sm:p-6 sm:pt-12">
            {active && <>
              <SiteImage image={active.image} alt={t(active.alt)} sizes="90vw" className="max-h-[62svh] w-full object-contain" />
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
                <div className="min-w-0">
                  <DialogTitle className="leading-relaxed">{t(active.title)}</DialogTitle>
                  <DialogDescription className="mt-1">{active.illustrative ? t("Illustrative image — not a verified completed project.") : t("Completed Projects")}</DialogDescription>
                </div>
                <div className="flex shrink-0 gap-2">
                  <Button variant="outline" size="icon" aria-label={t("Previous photo")} title={t("Previous photo")} onClick={() => step(-1)}><ArrowLeft /></Button>
                  <Button variant="outline" size="icon" aria-label={t("Next photo")} title={t("Next photo")} onClick={() => step(1)}><ArrowRight /></Button>
                </div>
              </div>
            </>}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
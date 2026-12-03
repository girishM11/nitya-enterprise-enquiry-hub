import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HERO_SCENES } from "@/lib/images";
import { ParallaxMedia } from "./ParallaxMedia";
import { SiteImage } from "./SiteImage";
import { usePreferences } from "./PreferencesProvider";

export function HeroMedia() {
  const [index, setIndex] = useState(0);
  const { t } = usePreferences();
  return <>
    <ParallaxMedia className="home-hero-media pointer-events-none absolute inset-0 -z-20">
      {HERO_SCENES.map((scene, position) => <div key={scene.label} className={`hero-scene absolute inset-0 transition-opacity duration-1000 ${index === position ? "opacity-100" : "opacity-0"}`} aria-hidden={index !== position}>
        <SiteImage image={scene.image} alt={t(scene.label)} sizes="100vw" fetchPriority={position === 0 ? "high" : "low"} className="home-hero-image h-full w-full object-cover object-[68%_center]" />
      </div>)}
    </ParallaxMedia>
    <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
      <Button variant="onDark" size="icon" title={t("Previous image")} aria-label={t("Previous image")} onClick={() => setIndex((current) => (current + HERO_SCENES.length - 1) % HERO_SCENES.length)}><ArrowLeft /></Button>
      <span className="min-w-10 text-center text-xs font-semibold text-ink-foreground" aria-live="polite">0{index + 1} / 02</span>
      <Button variant="onDark" size="icon" title={t("Next image")} aria-label={t("Next image")} onClick={() => setIndex((current) => (current + 1) % HERO_SCENES.length)}><ArrowRight /></Button>
    </div>
  </>;
}
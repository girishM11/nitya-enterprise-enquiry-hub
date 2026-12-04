import boomLift from "@/assets/boom-lift.jpg";
import crane from "@/assets/crane.jpg";
import duckLift from "@/assets/duck-lift.jpg";
import hero from "@/assets/hero.jpg";
import industries from "@/assets/industries.jpg";
import logo from "@/assets/logo.png";
import maintenance from "@/assets/maintenance.jpg";
import manLift from "@/assets/man-lift.jpg";
import scaffolding from "@/assets/scaffolding.jpg";
import scissorLift from "@/assets/scissor-lift.jpg";
import spiderLift from "@/assets/spider-lift.jpg";
import verticalMast from "@/assets/vertical-mast.jpg";
import yard from "@/assets/yard.jpg";
import workingBackground from "@/assets/hero-scenes/nitya-working-1672.webp.asset.json";
import workingBackgroundMobile from "@/assets/hero-scenes/nitya-working-768.webp.asset.json";

const responsiveUrls = import.meta.glob("../assets/responsive/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

export type ImageAsset = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
};

function responsiveImage(src: string, name: string, width: number, height: number): ImageAsset {
  const srcSet = [480, 768, 1200]
    .map((size) => {
      const url = responsiveUrls[`../assets/responsive/${name}-${size}.webp`];
      return url ? `${url} ${size}w` : null;
    })
    .filter((entry): entry is string => entry !== null)
    .join(", ");
  return { src, srcSet, width, height };
}

/** Replace an imported file here to update it everywhere it appears on the site. */
export const SITE_IMAGES = {
  hero: responsiveImage(hero, "hero", 1536, 1024),
  yard: responsiveImage(yard, "yard", 1400, 933),
  maintenance: responsiveImage(maintenance, "maintenance", 1400, 933),
  industries: responsiveImage(industries, "industries", 1536, 1024),
  manLift: responsiveImage(manLift, "man-lift", 1400, 933),
  boomLift: responsiveImage(boomLift, "boom-lift", 1400, 933),
  scissorLift: responsiveImage(scissorLift, "scissor-lift", 1400, 933),
  spiderLift: responsiveImage(spiderLift, "spider-lift", 1400, 933),
  duckLift: responsiveImage(duckLift, "duck-lift", 1400, 933),
  crane: responsiveImage(crane, "crane", 1400, 933),
  verticalMast: responsiveImage(verticalMast, "vertical-mast", 1400, 933),
  scaffolding: responsiveImage(scaffolding, "scaffolding", 1400, 933),
  logo: { src: logo, srcSet: "", width: 240, height: 240 },
} satisfies Record<string, ImageAsset>;

export const FALLBACK_IMAGE = SITE_IMAGES.boomLift;

const heroPointers = import.meta.glob<{ url: string }>("../assets/hero-scenes/*.asset.json", { eager: true, import: "default" });
function heroScene(name: string): ImageAsset {
  const original = heroPointers[`../assets/hero-scenes/${name}-3840.webp.asset.json`];
  if (!original) return SITE_IMAGES.hero;
  return {
    src: original.url,
    srcSet: [768, 1536, 2560, 3840].map((width) => {
      const asset = heroPointers[`../assets/hero-scenes/${name}-${width}.webp.asset.json`];
      return asset ? `${asset.url} ${width}w` : "";
    }).filter(Boolean).join(", "),
    width: 3840,
    height: 2143,
  };
}
export const HERO_SCENES = [
  {
    image: {
      src: workingBackground.url,
      srcSet: `${workingBackgroundMobile.url} 768w, ${workingBackground.url} 1672w`,
      width: 1672,
      height: 941,
    },
    label: "Boom & Scissor Lifts",
  },
  { image: heroScene("industrial-access"), label: "Boom & Scissor Lifts" },
  { image: heroScene("industrial-lifting"), label: "Crane & Spider Lift" },
] as const;

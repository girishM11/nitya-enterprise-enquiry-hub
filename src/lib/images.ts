export type ImageAsset = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
};

function responsiveImage(name: string, width: number, height: number): ImageAsset {
  const srcSet = [480, 768, 1200]
    .map((size) => `/assets/responsive/${name}-${size}.webp ${size}w`)
    .join(", ");

  return { src: `/assets/${name}.jpg`, srcSet, width, height };
}

/** Replace a path here to update the image everywhere it appears on the site. */
export const SITE_IMAGES = {
  hero: responsiveImage("hero", 1536, 1024),
  yard: responsiveImage("yard", 1400, 933),
  maintenance: responsiveImage("maintenance", 1400, 933),
  industries: responsiveImage("industries", 1536, 1024),
  manLift: responsiveImage("man-lift", 1400, 933),
  boomLift: responsiveImage("boom-lift", 1400, 933),
  scissorLift: responsiveImage("scissor-lift", 1400, 933),
  spiderLift: responsiveImage("spider-lift", 1400, 933),
  duckLift: responsiveImage("duck-lift", 1400, 933),
  crane: responsiveImage("crane", 1400, 933),
  verticalMast: responsiveImage("vertical-mast", 1400, 933),
  scaffolding: responsiveImage("scaffolding", 1400, 933),
  logo: { src: "/assets/logo.png", srcSet: "", width: 240, height: 240 },
} satisfies Record<string, ImageAsset>;

export const FALLBACK_IMAGE = SITE_IMAGES.boomLift;

function heroScene(name: "industrial-access" | "industrial-lifting"): ImageAsset {
  return {
    src: `/assets/hero-scenes/${name}-3840.webp`,
    srcSet: [768, 1536, 2560, 3840]
      .map((width) => `/assets/hero-scenes/${name}-${width}.webp ${width}w`)
      .join(", "),
    width: 3840,
    height: 2143,
  };
}

export const HERO_SCENES = [
  {
    image: {
      src: "/assets/hero-scenes/nitya-working.png",
      srcSet: "/assets/hero-scenes/nitya-working-768.webp 768w, /assets/hero-scenes/nitya-working-1672.webp 1672w",
      width: 1672,
      height: 941,
    },
    label: "Boom & Scissor Lifts",
  },
  { image: heroScene("industrial-access"), label: "Boom & Scissor Lifts" },
  { image: heroScene("industrial-lifting"), label: "Crane & Spider Lift" },
] as const;

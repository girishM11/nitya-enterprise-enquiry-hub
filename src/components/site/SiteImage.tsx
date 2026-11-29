import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

import { FALLBACK_IMAGE, type ImageAsset } from "@/lib/images";

type SiteImageProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "srcSet" | "width" | "height" | "alt"
> & {
  image: ImageAsset;
  alt: string;
  sizes?: string;
};

/** Responsive WebP with the original image and a second industrial photo as fallbacks. */
export function SiteImage({ image, sizes = "100vw", ...props }: SiteImageProps) {
  const [source, setSource] = useState<"responsive" | "original" | "fallback">("responsive");
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => setSource("responsive"), [image.src]);

  useEffect(() => {
    const element = ref.current;
    // An SSR image may fail before React has attached its error handler.
    if (element?.complete && element.naturalWidth === 0 && source !== "fallback") {
      setSource(source === "responsive" && image.srcSet ? "original" : "fallback");
    }
  }, [image.srcSet, source]);

  if (source === "fallback") {
    return (
      <img
        {...props}
        ref={ref}
        src={FALLBACK_IMAGE.src}
        width={image.width}
        height={image.height}
      />
    );
  }

  return (
    <picture key={`${image.src}-${source}`} className="contents">
      {source === "responsive" && image.srcSet ? (
        <source type="image/webp" srcSet={image.srcSet} sizes={sizes} />
      ) : null}
      <img
        {...props}
        ref={ref}
        src={image.src}
        width={image.width}
        height={image.height}
        onError={() => setSource(source === "responsive" && image.srcSet ? "original" : "fallback")}
      />
    </picture>
  );
}

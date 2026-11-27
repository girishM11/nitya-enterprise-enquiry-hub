import { useEffect, useState, type ImgHTMLAttributes } from "react";

import { FALLBACK_IMAGE, type ImageAsset } from "@/lib/images";

type SiteImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "width" | "height" | "alt"> & {
  image: ImageAsset;
  alt: string;
  sizes?: string;
};

/** Responsive WebP with the original image and a second industrial photo as fallbacks. */
export function SiteImage({ image, sizes = "100vw", ...props }: SiteImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [image.src]);

  if (failed) {
    return <img {...props} src={FALLBACK_IMAGE.src} width={image.width} height={image.height} />;
  }

  return (
    <picture className="contents">
      {image.srcSet ? <source type="image/webp" srcSet={image.srcSet} sizes={sizes} /> : null}
      <img
        {...props}
        src={image.src}
        width={image.width}
        height={image.height}
        onError={() => setFailed(true)}
      />
    </picture>
  );
}

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

const FALLBACK_BY_CATEGORY: Record<string, string> = {
  wallpapers: "/products/Wallpapers-min.jpg",
  "wall-murals": "/products/Wall Murals-min.jpg",
  "window-blinds": "/products/Window Blinds (2)-min.jpg",
  "window-films": "/products/Window Films-min.jpg",
  carpets: "/products/Carpets-min.jpg",
  "contact-papers": "/products/Contact Papers-min.jpg",
  flatboards: "/products/Wallpapers-min.jpg",
  "fluted-panels": "/products/Wall Murals-min.jpg",
};

export function fallbackImage(categorySlug?: string | null): string {
  return (
    (categorySlug && FALLBACK_BY_CATEGORY[categorySlug]) ||
    "/products/Wallpapers-min.jpg"
  );
}

type StoreImageProps = Omit<ImageProps, "src" | "onError"> & {
  src?: string | null;
  categorySlug?: string | null;
};

/** next/image that falls back to a bundled picture if the upload is missing or fails. */
export default function StoreImage({
  src,
  categorySlug,
  alt,
  ...rest
}: StoreImageProps) {
  const fallback = fallbackImage(categorySlug);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const useFallback = !src || failedSrc === src;

  return (
    <Image
      {...rest}
      alt={alt}
      src={useFallback ? fallback : src}
      onError={() => src && setFailedSrc(src)}
    />
  );
}

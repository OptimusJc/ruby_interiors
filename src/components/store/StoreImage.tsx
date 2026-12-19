import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { PLACEHOLDER_IMAGE } from "@/utils/strapi";

type StoreImageProps = Omit<ImageProps, "src" | "onError"> & {
  src?: string | null;
};

/** next/image that shows the placeholder if the upload is missing or fails to load. */
export default function StoreImage({ src, alt, ...rest }: StoreImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const usePlaceholder = !src || failedSrc === src;

  return (
    <Image
      {...rest}
      alt={alt}
      src={usePlaceholder ? PLACEHOLDER_IMAGE : src}
      onError={() => src && setFailedSrc(src)}
    />
  );
}

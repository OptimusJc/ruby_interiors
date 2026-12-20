import { mediaUrl } from "@/utils/strapi";
import { formatMoney, unitLabel, unitPrice, variantName } from "@/components/store/price";
import type { ProductVariant, StoreProduct, StrapiMedia } from "@/types/strapi";

/** Public site origin, used in shared links (WhatsApp needs an absolute URL). */
export const SITE_URL = (process.env.NEXT_PUBLIC_BASE_URL || "https://www.rubyinteriors.co.ke").replace(
  /\/+$/,
  "",
);

export const WHATSAPP_NUMBER = "254791333689";

/** Query value that picks a variant: its SKU, else its label as a slug. */
export function variantParam(variant: ProductVariant): string {
  return (
    variant.sku ||
    variant.label
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
  );
}

/** Index of the variant named by `?option=`, or -1. */
export function findVariantIndex(variants: ProductVariant[], param: string): number {
  const wanted = param.toLowerCase();
  return variants.findIndex((v) => variantParam(v).toLowerCase() === wanted);
}

/** Canonical product URL; with a variant, the page opens on that option. */
export function productUrl(product: StoreProduct, variant?: ProductVariant | null): string {
  const base = `${SITE_URL}/product/${product.slug}`;
  return variant ? `${base}?option=${encodeURIComponent(variantParam(variant))}` : base;
}

export type ShareImage = { url: string; width?: number; height?: number; alt: string };

/** Used when a product has no photo at all (JPEG, ~120 KB, 1600×1067). */
const FALLBACK_SHARE_IMAGE: ShareImage = {
  url: `${SITE_URL}/new-hero-image.jpeg`,
  width: 1600,
  height: 1067,
  alt: "Ruby Interiors",
};

/**
 * Image for link previews (WhatsApp, Facebook…). WhatsApp skips images much
 * over ~300 KB, so a mid-size rendition is used rather than the original.
 * Order: SEO share image, cover, gallery, option photos, then a site photo.
 */
export function shareImage(product: StoreProduct): ShareImage {
  const media: StrapiMedia | null | undefined =
    product.seo?.shareImage ??
    product.coverImage ??
    product.images?.[0] ??
    product.variants?.find((v) => v.image)?.image;
  if (!media) return FALLBACK_SHARE_IMAGE;

  for (const format of ["medium", "small", "large"] as const) {
    const rendition = media.formats?.[format];
    const url = rendition && mediaUrl(media, format);
    if (url) {
      return {
        url,
        width: rendition.width,
        height: rendition.height,
        alt: media.alternativeText || product.name,
      };
    }
  }
  const url = mediaUrl(media);
  return url
    ? {
        url,
        width: media.width ?? undefined,
        height: media.height ?? undefined,
        alt: media.alternativeText || product.name,
      }
    : FALLBACK_SHARE_IMAGE;
}

/**
 * WhatsApp message for "Request a Sample": the product, the chosen option,
 * SKU, price and the visitor's estimate, then the product link (which
 * WhatsApp turns into a preview with the product photo).
 */
export function sampleMessage({
  product,
  variant,
  estimate,
}: {
  product: StoreProduct;
  variant: ProductVariant | null;
  /** From the cost estimator; leave out while it is untouched. */
  estimate?: { size: string | null; quantity: number | null; total: number | null };
}): string {
  const price = unitPrice(product, variant);
  const unit = unitLabel(product.pricingUnit);

  // Just what the team needs to pick the right sample; the link preview
  // carries the photo and description.
  const option = variant
    ? [variantName(variant), variant.size].filter(Boolean).join(" · ")
    : null;
  const details: [string, string | null | undefined][] = [
    ["Option", option],
    ["SKU", variant?.sku ?? product.sku],
    [
      "Price",
      price != null ? `${formatMoney(price, product.currency)}${unit ? ` ${unit}` : ""}` : "On request",
    ],
    ["My size", estimate?.size],
    ["Quantity", estimate?.quantity && estimate.quantity > 1 ? String(estimate.quantity) : null],
    ["My estimate", estimate?.total != null ? formatMoney(estimate.total, product.currency) : null],
  ];

  return [
    "Hello Ruby Interiors, I'd like to request a sample of this product:",
    "",
    `*${product.name}*`,
    ...details.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`),
    "",
    productUrl(product, variant),
    "",
    "Can I view it at your showroom or during a site visit?",
  ].join("\n");
}

/** wa.me link that opens a chat with the team, message filled in. */
export function whatsappLink(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

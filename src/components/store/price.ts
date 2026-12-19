import type { ProductVariant, StoreProduct } from "@/types/strapi";

/**
 * Plain string formatting on purpose: Intl currency output differs between the
 * server's Node ICU data and the visitor's browser, which breaks hydration.
 */
export function formatMoney(amount: number, currency?: string | null): string {
  const grouped = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${currency || "KES"} ${grouped}`;
}

const UNIT_LABELS: Record<string, string> = {
  "per-sqm": "per m²",
  "per-metre": "per metre",
  "per-roll": "per roll",
  "per-set": "per set",
  "per-panel": "per panel",
  "per-piece": "per piece",
};

/** "per-sqm" -> "per m²"; unknown units are de-slugged. */
export function unitLabel(unit?: string | null): string | null {
  if (!unit) return null;
  return UNIT_LABELS[unit] ?? unit.replaceAll("-", " ");
}

/** Price to charge for a product, honouring the selected variant and sales. */
export function unitPrice(
  product: StoreProduct,
  variant?: ProductVariant | null,
): number | null {
  if (product.priceOnRequest) return null;
  return (
    variant?.salePrice ??
    variant?.price ??
    product.salePrice ??
    product.price ??
    null
  );
}

export function formatPrice(product: StoreProduct): string {
  const price = unitPrice(product);
  if (price == null) return "Price on request";

  const unit = unitLabel(product.pricingUnit);
  return `${formatMoney(price, product.currency)}${unit ? ` ${unit}` : ""}`;
}

export function availability(product: StoreProduct): string {
  if (product.madeToMeasure) return "Made to order";
  return product.inStock ? "In stock" : "Availability on request";
}

/** Short badge for product cards. */
export function productBadge(product: StoreProduct): string {
  if (product.madeToMeasure) return "Made to Measure";
  if (product.isNewArrival) return "New";
  return product.inStock ? "In Stock" : "On Request";
}

/** Every variant (swatch, size or other option) of a product. */
export function productVariants(product: StoreProduct): ProductVariant[] {
  return product.variants ?? [];
}

/** True if the variant can be drawn as a colour swatch. */
export function isColourVariant(variant: ProductVariant): boolean {
  return Boolean(variant.colorHex || variant.image);
}

/** Display name of a variant: its colour name, else its label. */
export function variantName(variant: ProductVariant): string {
  return variant.colorName || variant.label;
}

/** Availability text, taking the selected variant into account. */
export function variantAvailability(
  product: StoreProduct,
  variant?: ProductVariant | null,
): string {
  if (variant?.isAvailable === false) return "Unavailable in this option";
  if (variant?.stock != null && !product.madeToMeasure) {
    return variant.stock > 0 ? "In stock" : "Availability on request";
  }
  return availability(product);
}

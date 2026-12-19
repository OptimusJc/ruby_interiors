import type { StoreProduct } from "@/types/strapi";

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

export function formatPrice(product: StoreProduct): string {
  if (product.priceOnRequest || product.price == null) {
    return "Price on request";
  }

  const price = formatMoney(product.salePrice ?? product.price, product.currency);
  return product.pricingUnit
    ? `${price} / ${product.pricingUnit.replace(/^per-/, "").replaceAll("-", " ")}`
    : price;
}

export function availability(product: StoreProduct): string {
  if (product.madeToMeasure) return "Made to measure";
  return product.inStock ? "In stock" : "Availability on request";
}

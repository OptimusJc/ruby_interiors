import type { StoreProduct } from "@/types/strapi";

export function formatPrice(product: StoreProduct): string {
  if (product.priceOnRequest || product.price == null) {
    return "Price on request";
  }

  const formatter = new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: product.currency || "KES",
    maximumFractionDigits: 0,
  });
  const price = formatter.format(product.salePrice ?? product.price);
  return product.pricingUnit
    ? `${price} / ${product.pricingUnit.replace(/^per-/, "").replaceAll("-", " ")}`
    : price;
}

export function availability(product: StoreProduct): string {
  if (product.madeToMeasure) return "Made to measure";
  return product.inStock ? "In stock" : "Availability on request";
}

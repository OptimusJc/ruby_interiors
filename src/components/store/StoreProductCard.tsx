import Link from "next/link";
import StoreImage from "./StoreImage";
import { availability, formatPrice } from "./price";
import { mediaUrl } from "@/utils/strapi";
import { productHref } from "@/utils/categories";
import type { StoreProduct } from "@/types/strapi";

export function productImage(product: StoreProduct): string | undefined {
  return (
    mediaUrl(product.coverImage, "medium") ??
    mediaUrl(product.images?.[0], "medium")
  );
}

export default function StoreProductCard({
  product,
  priority = false,
}: {
  product: StoreProduct;
  priority?: boolean;
}) {
  const image = productImage(product);
  const hasSale =
    !product.priceOnRequest &&
    product.price != null &&
    product.salePrice != null &&
    product.salePrice < product.price;

  return (
    <article className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-lg">
      <Link href={productHref(product.slug)} className="block">
        <div className="relative aspect-[4/3] bg-gray-100">
          <StoreImage
            src={image}
            categorySlug={product.mainCategory?.slug}
            alt={image ? product.name : `${product.mainCategory?.name ?? "Product"} sample`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            priority={priority}
          />
          {!image && (
            <span className="absolute bottom-3 left-3 rounded bg-black/60 px-2 py-1 text-xs text-white">
              Representative image
            </span>
          )}
          {product.category?.name && (
            <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-medium text-gray-700 shadow">
              {product.category.name}
            </span>
          )}
        </div>
        <div className="p-5">
          <h2 className="text-lg font-semibold text-gray-900 group-hover:text-red-700">
            {product.name}
          </h2>
          {product.shortDescription && (
            <p className="mt-2 line-clamp-2 min-h-12 text-sm text-gray-600">
              {product.shortDescription}
            </p>
          )}
          <p className="mt-4 font-bold text-red-800">
            {formatPrice(product)}
            {hasSale && (
              <span className="ml-2 text-sm font-normal text-gray-400 line-through">
                {new Intl.NumberFormat("en-KE", {
                  style: "currency",
                  currency: product.currency || "KES",
                  maximumFractionDigits: 0,
                }).format(product.price as number)}
              </span>
            )}
          </p>
          {product.sku && (
            <p className="mt-1 text-xs text-gray-500">SKU: {product.sku}</p>
          )}
          <p className="mt-3 text-xs font-medium text-gray-600">
            {availability(product)}
          </p>
        </div>
      </Link>
    </article>
  );
}

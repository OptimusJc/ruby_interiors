import Link from "next/link";
import { useState } from "react";
import StoreImage from "./StoreImage";
import {
  formatMoney,
  isColourVariant,
  productBadge,
  productVariants,
  unitLabel,
  unitPrice,
  variantName,
} from "./price";
import { mediaUrl } from "@/utils/strapi";
import { productHref } from "@/utils/categories";
import type { StoreProduct } from "@/types/strapi";

export function productImage(product: StoreProduct): string | undefined {
  return (
    mediaUrl(product.coverImage, "medium") ??
    mediaUrl(product.images?.[0], "medium")
  );
}

const MAX_DOTS = 5;

export default function StoreProductCard({
  product,
  priority = false,
}: {
  product: StoreProduct;
  priority?: boolean;
}) {
  const variants = productVariants(product);
  const swatches = variants.filter(isColourVariant);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const preview = previewIndex == null ? null : swatches[previewIndex];

  const image =
    (preview && mediaUrl(preview.image, "medium")) || productImage(product);
  const href = productHref(product.slug);
  const price = unitPrice(product, preview);
  const unit = unitLabel(product.pricingUnit);
  const meta = [product.brand, product.category?.name ?? product.mainCategory?.name]
    .filter(Boolean)
    .join(" · ");

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-stone-200 transition-shadow hover:shadow-lg">
      <Link
        href={href}
        className="relative block aspect-[4/3] overflow-hidden bg-[#ebe9e4]"
        tabIndex={-1}
        aria-hidden
      >
        <StoreImage
          src={image}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          priority={priority}
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-3 text-sm">
          <p className="truncate text-stone-500">{meta}</p>
          <p className="shrink-0 font-medium text-stone-900">
            {productBadge(product)}
          </p>
        </div>

        <h2 className="mt-2 text-lg font-semibold text-stone-900">
          <Link href={href} className="hover:text-[#9b1c21] focus:outline-none focus-visible:underline">
            {product.name}
          </Link>
        </h2>

        {product.shortDescription && (
          <p className="mt-1 line-clamp-2 text-sm text-stone-600">
            {product.shortDescription}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <p className="font-mono text-sm font-semibold text-stone-900">
            {price == null ? (
              "Price on request"
            ) : (
              <>
                {formatMoney(price, product.currency)}
                {unit && (
                  <span className="ml-1 font-sans text-xs font-normal text-stone-500">
                    {unit}
                  </span>
                )}
              </>
            )}
          </p>

          {swatches.length === 0 && variants.length > 1 && (
            <p className="text-xs text-stone-500">{variants.length} options</p>
          )}

          {swatches.length > 0 && (
            <ul className="flex items-center gap-1.5" aria-label="Colourways">
              {swatches.slice(0, MAX_DOTS).map((variant, index) => (
                <li key={variant.id ?? `${variant.label}-${index}`}>
                  <button
                    type="button"
                    onClick={() => setPreviewIndex(index === previewIndex ? null : index)}
                    aria-label={`Preview ${variantName(variant)}`}
                    aria-pressed={index === previewIndex}
                    className={`block h-4 w-4 rounded-full ring-1 ring-stone-300 ring-offset-2 transition ${
                      index === previewIndex ? "ring-2 ring-stone-900" : "hover:ring-stone-500"
                    }`}
                    style={{ backgroundColor: variant.colorHex ?? "#d6d3d1" }}
                  />
                </li>
              ))}
              {swatches.length > MAX_DOTS && (
                <li className="text-xs text-stone-500">+{swatches.length - MAX_DOTS}</li>
              )}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}

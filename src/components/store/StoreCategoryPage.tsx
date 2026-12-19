import Image from "next/image";
import { useMemo, useState } from "react";
import useSWR from "swr";
import Breadcrumb from "@/components/Breadcrumb";
import LoadingSpinner from "@/components/LoadingSpinner";
import Meta from "@/components/Meta";

type StoreCategory = {
  name: string;
  slug: string;
  sortOrder?: number;
};

type StoreProduct = {
  id: number | string;
  name: string;
  slug: string;
  sku?: string | null;
  shortDescription?: string | null;
  description?: string | null;
  price?: number | null;
  salePrice?: number | null;
  currency?: string | null;
  pricingUnit?: string | null;
  inStock?: boolean;
  madeToMeasure?: boolean;
  priceOnRequest?: boolean;
  coverImage?: unknown;
  images?: unknown;
  mainCategory: StoreCategory;
  category?: StoreCategory | null;
};

type StoreProductsResponse = {
  data: StoreProduct[];
};

type StoreCategoryPageProps = {
  categorySlug: string;
  route: string;
  title: string;
};

const STORE_ORIGIN = "https://rubyinteriors-test-lzyol.ondigitalocean.app";

const fallbackImages: Record<string, string> = {
  wallpapers: "/products/Wallpapers-min.jpg",
  "wall-murals": "/products/Wall Murals-min.jpg",
  "window-blinds": "/products/Window Blinds (2)-min.jpg",
  "window-films": "/products/Window Films-min.jpg",
  carpets: "/products/Carpets-min.jpg",
  "contact-papers": "/products/Contact Papers-min.jpg",
  flatboards: "/products/Wallpapers-min.jpg",
  "fluted-panels": "/products/Wall Murals-min.jpg",
};

async function fetchStoreProducts(url: string): Promise<StoreProduct[]> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Unable to load products (HTTP ${response.status})`);
  }

  const result: unknown = await response.json();
  if (
    !result ||
    typeof result !== "object" ||
    !Array.isArray((result as StoreProductsResponse).data)
  ) {
    throw new Error("The products service returned an invalid response");
  }

  return (result as StoreProductsResponse).data;
}

function imageUrl(image: unknown): string | undefined {
  if (typeof image === "string") return image;
  if (!image || typeof image !== "object") return undefined;

  if (Array.isArray(image)) {
    return image.map(imageUrl).find(Boolean);
  }

  const record = image as Record<string, unknown>;
  if (typeof record.url === "string") return record.url;

  return imageUrl(record.data) ?? imageUrl(record.attributes);
}

function getProductImage(product: StoreProduct): string | undefined {
  const url = imageUrl(product.coverImage) ?? imageUrl(product.images);
  if (!url) return undefined;

  try {
    return new URL(url, STORE_ORIGIN).toString();
  } catch {
    return undefined;
  }
}

function formatPrice(product: StoreProduct): string {
  if (product.priceOnRequest || product.price == null) {
    return "Price on request";
  }

  const price = product.salePrice ?? product.price;
  const formattedPrice = new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: product.currency || "KES",
    maximumFractionDigits: 0,
  }).format(price);

  return product.pricingUnit
    ? `${formattedPrice} / ${product.pricingUnit.replaceAll("-", " ")}`
    : formattedPrice;
}

export default function StoreCategoryPage({
  categorySlug,
  route,
  title,
}: StoreCategoryPageProps) {
  const [selectedSubcategory, setSelectedSubcategory] = useState("all");
  const {
    data: products,
    error,
    isLoading,
    mutate,
  } = useSWR<StoreProduct[]>("/api/store-products", fetchStoreProducts);

  const categoryProducts = useMemo(
    () =>
      (products ?? []).filter(
        (product) => product.mainCategory?.slug === categorySlug,
      ),
    [products, categorySlug],
  );

  const subcategories = useMemo(() => {
    const uniqueCategories = new Map<string, StoreCategory>();
    categoryProducts.forEach((product) => {
      if (product.category?.slug) {
        uniqueCategories.set(product.category.slug, product.category);
      }
    });

    return Array.from(uniqueCategories.values()).sort(
      (first, second) =>
        (first.sortOrder ?? 0) - (second.sortOrder ?? 0) ||
        first.name.localeCompare(second.name),
    );
  }, [categoryProducts]);

  const visibleProducts = useMemo(
    () =>
      selectedSubcategory === "all"
        ? categoryProducts
        : categoryProducts.filter(
            (product) => product.category?.slug === selectedSubcategory,
          ),
    [categoryProducts, selectedSubcategory],
  );

  return (
    <>
      <Meta
        title={`${title} | Ruby Interiors`}
        description={`Explore our ${title.toLowerCase()} collection at Ruby Interiors.`}
      />
      <Breadcrumb route={route} />

      <main className="container mx-auto min-h-screen px-4 py-10">
        <header className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-red-700">
            Ruby Interiors collection
          </p>
          <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
          <p className="mt-3 max-w-2xl text-gray-600">
            Browse our available {title.toLowerCase()}. Select a product to
            enquire about availability, measurements, or installation.
          </p>
        </header>

        {isLoading && <LoadingSpinner />}

        {error && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-6 text-center text-red-800"
          >
            <p>We couldn&apos;t load {title.toLowerCase()} right now.</p>
            <button
              type="button"
              onClick={() => mutate()}
              className="mt-3 font-semibold underline"
            >
              Try again
            </button>
          </div>
        )}

        {!isLoading && !error && categoryProducts.length > 0 && (
          <>
            {subcategories.length > 0 && (
              <nav
                aria-label={`${title} subcategories`}
                className="mb-8 flex flex-wrap gap-2"
              >
                <button
                  type="button"
                  onClick={() => setSelectedSubcategory("all")}
                  aria-pressed={selectedSubcategory === "all"}
                  className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                    selectedSubcategory === "all"
                      ? "border-red-700 bg-red-700 text-white"
                      : "border-gray-300 text-gray-700 hover:border-red-700 hover:text-red-700"
                  }`}
                >
                  All {title}
                </button>
                {subcategories.map((subcategory) => (
                  <button
                    key={subcategory.slug}
                    type="button"
                    onClick={() => setSelectedSubcategory(subcategory.slug)}
                    aria-pressed={selectedSubcategory === subcategory.slug}
                    className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                      selectedSubcategory === subcategory.slug
                        ? "border-red-700 bg-red-700 text-white"
                        : "border-gray-300 text-gray-700 hover:border-red-700 hover:text-red-700"
                    }`}
                  >
                    {subcategory.name}
                  </button>
                ))}
              </nav>
            )}

            <p className="mb-4 text-sm text-gray-500" aria-live="polite">
              {visibleProducts.length}{" "}
              {visibleProducts.length === 1 ? "product" : "products"}
            </p>

            <section
              aria-label={`${title} products`}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {visibleProducts.map((product) => {
                const productImage = getProductImage(product);
                const fallbackImage =
                  fallbackImages[categorySlug] ??
                  "/products/Wallpapers-min.jpg";

                return (
                  <article
                    key={product.id}
                    className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-lg"
                  >
                    <div className="relative aspect-[4/3] bg-gray-100">
                      <Image
                        src={productImage ?? fallbackImage}
                        alt={productImage ? product.name : `${title} sample`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover"
                      />
                      {!productImage && (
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
                      <h2 className="text-lg font-semibold text-gray-900">
                        {product.name}
                      </h2>
                      {product.shortDescription && (
                        <p className="mt-2 line-clamp-2 min-h-12 text-sm text-gray-600">
                          {product.shortDescription}
                        </p>
                      )}
                      <p className="mt-4 font-bold text-red-800">
                        {formatPrice(product)}
                      </p>
                      {product.sku && (
                        <p className="mt-1 text-xs text-gray-500">
                          SKU: {product.sku}
                        </p>
                      )}
                      <p className="mt-3 text-xs font-medium text-gray-600">
                        {product.madeToMeasure
                          ? "Made to measure"
                          : product.inStock
                            ? "In stock"
                            : "Availability on request"}
                      </p>
                    </div>
                  </article>
                );
              })}
            </section>
          </>
        )}

        {!isLoading && !error && categoryProducts.length === 0 && (
          <div className="rounded-xl bg-gray-50 px-6 py-12 text-center">
            <h2 className="text-xl font-semibold text-gray-900">
              No {title.toLowerCase()} are available yet
            </h2>
            <p className="mt-2 text-gray-600">
              Please check back soon or contact us for help.
            </p>
          </div>
        )}
      </main>
    </>
  );
}

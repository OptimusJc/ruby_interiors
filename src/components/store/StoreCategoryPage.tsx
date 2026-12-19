import { useRouter } from "next/router";
import Link from "next/link";
import useSWR from "swr";
import Breadcrumb from "@/components/Breadcrumb";
import LoadingSpinner from "@/components/LoadingSpinner";
import Meta from "@/components/Meta";
import Pagination from "@/components/store/Pagination";
import StoreProductCard from "@/components/store/StoreProductCard";
import useCategories from "@/hooks/useCategories";
import Requests, { PRODUCTS_PAGE_SIZE } from "@/utils/Requests";
import { strapiFetcher } from "@/utils/strapi";
import type { StoreProduct, StrapiList } from "@/types/strapi";

type StoreCategoryPageProps = {
  /** Slug of the product type, e.g. "window-blinds". */
  categorySlug: string;
  /** Path of this page, e.g. "/window-blinds". */
  route: string;
  /** Heading; defaults to the category name from the API. */
  title?: string;
};

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function titleCase(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

const SECTION_SIZE = 4;

const productGrid =
  "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

/** One heading plus a short preview row of products. */
function ProductSection({
  title,
  requestKey,
  viewAllHref,
  hideWhenEmpty,
}: {
  title: string;
  requestKey: string;
  viewAllHref?: string;
  hideWhenEmpty?: boolean;
}) {
  const { data, error, mutate } = useSWR<StrapiList<StoreProduct>>(
    requestKey,
    strapiFetcher,
  );
  const products = data?.data ?? [];
  const total = data?.meta?.pagination?.total ?? products.length;

  if (data && products.length === 0 && hideWhenEmpty) return null;

  return (
    <section aria-label={title} className="mb-12">
      <div className="mb-4 flex items-end justify-between gap-4 border-b border-gray-200 pb-2">
        <h2 className="text-xl font-bold text-gray-900">{title}</h2>
        {viewAllHref && total > products.length && (
          <Link
            href={viewAllHref}
            className="whitespace-nowrap text-sm font-semibold text-red-700 hover:underline"
          >
            View all {total}
          </Link>
        )}
      </div>

      {!data && !error && <LoadingSpinner />}
      {error && !data && (
        <p role="alert" className="text-sm text-red-800">
          We couldn&apos;t load these products.{" "}
          <button type="button" onClick={() => mutate()} className="font-semibold underline">
            Try again
          </button>
        </p>
      )}
      {data && products.length === 0 && (
        <p className="text-sm text-gray-500">No products in this category yet.</p>
      )}
      {products.length > 0 && (
        <div className={productGrid}>
          {products.map((product) => (
            <StoreProductCard key={product.documentId} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

export default function StoreCategoryPage({
  categorySlug,
  route,
  title: titleProp,
}: StoreCategoryPageProps) {
  const router = useRouter();
  const { categories, isLoading: categoriesLoading } = useCategories();

  // The URL is the single source of truth for the sub-category and page.
  const sub = firstValue(router.query.sub);
  const page = Math.max(1, Number(firstValue(router.query.page)) || 1);

  const category = categories.find((c) => c.slug === categorySlug);
  const title = titleProp ?? category?.name ?? titleCase(categorySlug);
  const subcategories = category?.children ?? [];
  const activeSub = subcategories.find((s) => s.slug === sub);

  // A type with sub-categories opens as sections, one per sub-category. Picking
  // a chip (?sub=) switches to that sub-category's full, paginated list.
  const showSections = !sub && subcategories.length > 0;
  // Don't load the flat list while we can't yet tell whether sections apply.
  const awaitingCategories = !sub && categoriesLoading && !category;

  const pagination = { page, pageSize: PRODUCTS_PAGE_SIZE };
  // Wait for the router so deep links don't fire a throwaway request first.
  const key = !router.isReady || showSections || awaitingCategories
    ? null
    : sub
      ? Requests.productsBySubCategory(sub, pagination)
      : Requests.productsByMainCategory(categorySlug, pagination);

  const { data, error, isLoading, mutate } = useSWR<StrapiList<StoreProduct>>(
    key,
    strapiFetcher,
    { keepPreviousData: true },
  );

  const products = data?.data ?? [];
  const pageCount = data?.meta?.pagination?.pageCount ?? 1;
  const total = data?.meta?.pagination?.total ?? products.length;

  const hrefFor = (nextPage: number, nextSub: string | undefined = sub) => {
    const query = new URLSearchParams();
    if (nextSub) query.set("sub", nextSub);
    if (nextPage > 1) query.set("page", String(nextPage));
    const qs = query.toString();
    return `${route}${qs ? `?${qs}` : ""}`;
  };

  const chip = (active: boolean) =>
    `rounded-full border px-4 py-2 text-sm transition-colors ${
      active
        ? "border-red-700 bg-red-700 text-white"
        : "border-gray-300 text-gray-700 hover:border-red-700 hover:text-red-700"
    }`;

  return (
    <>
      <Meta
        title={`${activeSub ? `${activeSub.name} – ` : ""}${title} | Ruby Interiors`}
        description={
          category?.description ??
          `Explore our ${title.toLowerCase()} collection at Ruby Interiors.`
        }
      />
      <Breadcrumb route={route} subcategory={activeSub?.slug ? activeSub.name.toLowerCase().replace(/\s+/g, "-") : undefined} />

      <main className="container mx-auto min-h-screen px-4 py-10">
        <header className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-red-700">
            Ruby Interiors collection
          </p>
          <h1 className="text-3xl font-bold text-gray-900">
            {activeSub ? `${title}: ${activeSub.name}` : title}
          </h1>
          <p className="mt-3 max-w-2xl text-gray-600">
            {category?.description ??
              `Browse our available ${title.toLowerCase()}. Select a product to enquire about availability, measurements, or installation.`}
          </p>
        </header>

        {subcategories.length > 0 && (
          <nav
            aria-label={`${title} subcategories`}
            className="mb-8 flex flex-wrap gap-2"
          >
            <Link href={hrefFor(1, "")} className={chip(!sub)} aria-current={!sub ? "page" : undefined}>
              All {title}
            </Link>
            {subcategories.map((subcategory) => (
              <Link
                key={subcategory.slug}
                href={hrefFor(1, subcategory.slug)}
                className={chip(sub === subcategory.slug)}
                aria-current={sub === subcategory.slug ? "page" : undefined}
              >
                {subcategory.name}
              </Link>
            ))}
          </nav>
        )}

        {showSections && (
          <>
            {subcategories.map((subcategory) => (
              <ProductSection
                key={subcategory.slug}
                title={subcategory.name}
                requestKey={Requests.productsBySubCategory(subcategory.slug, {
                  pageSize: SECTION_SIZE,
                })}
                viewAllHref={hrefFor(1, subcategory.slug)}
              />
            ))}
            <ProductSection
              title={`Other ${title}`}
              requestKey={Requests.productsWithoutSubCategory(categorySlug, {
                pageSize: SECTION_SIZE,
              })}
              hideWhenEmpty
            />
          </>
        )}

        {(isLoading || awaitingCategories) && !data && !showSections && (
          <LoadingSpinner />
        )}

        {error && !data && !showSections && (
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

        {!showSections && data && products.length > 0 && (
          <>
            <p className="mb-4 text-sm text-gray-500" aria-live="polite">
              {total} {total === 1 ? "product" : "products"}
            </p>

            <section
              aria-label={`${title} products`}
              className={productGrid}
            >
              {products.map((product, index) => (
                <StoreProductCard
                  key={product.documentId}
                  product={product}
                  priority={index < 4}
                />
              ))}
            </section>

            <Pagination
              page={page}
              pageCount={pageCount}
              hrefFor={(n) => hrefFor(n)}
            />
          </>
        )}

        {!showSections && data && products.length === 0 && (
          <div className="rounded-xl bg-gray-50 px-6 py-12 text-center">
            <h2 className="text-xl font-semibold text-gray-900">
              No {activeSub ? activeSub.name.toLowerCase() : title.toLowerCase()} are available yet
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

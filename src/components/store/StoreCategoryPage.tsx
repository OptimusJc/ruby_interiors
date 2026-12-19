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

export default function StoreCategoryPage({
  categorySlug,
  route,
  title: titleProp,
}: StoreCategoryPageProps) {
  const router = useRouter();
  const { categories } = useCategories();

  // The URL is the single source of truth for the sub-category and page.
  const sub = firstValue(router.query.sub);
  const page = Math.max(1, Number(firstValue(router.query.page)) || 1);

  const category = categories.find((c) => c.slug === categorySlug);
  const title = titleProp ?? category?.name ?? titleCase(categorySlug);
  const subcategories = category?.children ?? [];
  const activeSub = subcategories.find((s) => s.slug === sub);

  const pagination = { page, pageSize: PRODUCTS_PAGE_SIZE };
  // Wait for the router so deep links don't fire a throwaway request first.
  const key = !router.isReady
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

        {isLoading && !data && <LoadingSpinner />}

        {error && !data && (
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

        {data && products.length > 0 && (
          <>
            <p className="mb-4 text-sm text-gray-500" aria-live="polite">
              {total} {total === 1 ? "product" : "products"}
            </p>

            <section
              aria-label={`${title} products`}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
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

        {data && products.length === 0 && (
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

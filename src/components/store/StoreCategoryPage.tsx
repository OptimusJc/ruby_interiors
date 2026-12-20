import { useRouter } from "next/router";
import useSWR, { SWRConfig } from "swr";
import LoadingSpinner from "@/components/LoadingSpinner";
import Meta from "@/components/Meta";
import ProductDetail, { CategoryBanner, CategoryNav } from "@/components/store/ProductDetail";
import { CategoryStripBanners } from "@/components/banner/Banner";
import useCategories from "@/hooks/useCategories";
import {
  categoryProductsKey,
  firstValue,
  type CategoryPageProps,
} from "@/components/store/categoryPageProps";
import { strapiFetcher } from "@/utils/strapi";
import type { StoreProduct, StrapiList } from "@/types/strapi";

type StoreCategoryPageProps = {
  /** Slug of the product type, e.g. "window-blinds". */
  categorySlug: string;
  /** Path of this page, e.g. "/window-blinds" (kept for the route wrappers). */
  route: string;
  /** Heading; defaults to the category name from the API. */
  title?: string;
};

function titleCase(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/**
 * A product type (e.g. Window Blinds) opens on its first sub-category, shown
 * in the full product layout; the sub-category tabs switch between them.
 * `fallback` comes from getCategoryPageProps, so the first render (and the
 * server HTML) already has the categories and products.
 */
export default function StoreCategoryPage({
  fallback,
  ...props
}: StoreCategoryPageProps & Partial<CategoryPageProps>) {
  return (
    <SWRConfig value={{ fallback: fallback ?? {} }}>
      <CategoryContent {...props} />
    </SWRConfig>
  );
}

function CategoryContent({
  categorySlug,
  title: titleProp,
}: StoreCategoryPageProps) {
  const router = useRouter();
  const { categories, isLoading: categoriesLoading } = useCategories();

  const category = categories.find((c) => c.slug === categorySlug);
  const title = titleProp ?? category?.name ?? titleCase(categorySlug);
  const subcategories = category?.children ?? [];

  // The URL picks the sub-category; otherwise open on the first one.
  const querySub = firstValue(router.query.sub);
  const subSlug = querySub ?? subcategories[0]?.slug;
  const activeSub =
    subcategories.find((s) => s.slug === subSlug) ??
    (subSlug ? { name: titleCase(subSlug), slug: subSlug } : null);

  // Until categories load we can't tell whether this type has sub-categories,
  // so don't fire a request that would be thrown away.
  const waitingForCategories = !querySub && !category && categoriesLoading;
  const key = !router.isReady || waitingForCategories
    ? null
    : categoryProductsKey(categorySlug, subSlug);

  const { data, error, mutate } = useSWR<StrapiList<StoreProduct>>(
    key,
    strapiFetcher,
  );

  const products = data?.data ?? [];
  const featured = products[0];
  const scopeName = activeSub?.name ?? title;

  // The sub-category's own text and SEO when it has them, else the product type's.
  const sub = subcategories.find((s) => s.slug === activeSub?.slug);
  const scopeTitle = activeSub ? `${activeSub.name} – ${title}` : title;
  const bannerText = sub?.description || category?.description;
  const banner = <CategoryBanner title={scopeTitle} text={bannerText} />;

  // The API fills seo.metaTitle with the name when the editor left it blank, so
  // only a title that differs from the name counts as a hand-written one.
  const scope = sub ?? category;
  const customTitle =
    scope?.seo?.metaTitle && scope.seo.metaTitle !== scope.name ? scope.seo.metaTitle : null;
  const metaTitle = customTitle ?? `${scopeTitle} | Ruby Interiors`;
  const metaDescription =
    sub?.seo?.metaDescription ||
    sub?.description ||
    category?.seo?.metaDescription ||
    category?.description ||
    `Explore our ${scopeName.toLowerCase()} at Ruby Interiors, Nairobi.`;

  return (
    <>
      <Meta title={metaTitle} description={metaDescription} />

      <main className="container py-8">
        <CategoryStripBanners className="mb-6" />

        {featured ? (
          <ProductDetail
            key={featured.documentId}
            product={featured}
            activeSub={activeSub}
            related={products.slice(1)}
            relatedTitle={`More ${scopeName}`}
            intro={banner}
          />
        ) : (
          <div className="flex flex-col gap-12">
            <CategoryNav
              main={{ name: title, slug: categorySlug }}
              activeSub={activeSub}
              intro={banner}
            />

            {!data && !error && <LoadingSpinner />}

            {error && !data && (
              <div
                role="alert"
                className="rounded-lg border border-gray-200 bg-white p-8 text-center text-gray-700"
              >
                <p>We couldn&apos;t load {scopeName.toLowerCase()} right now.</p>
                <button
                  type="button"
                  onClick={() => mutate()}
                  className="mt-3 text-sm font-semibold text-brand-700 underline"
                >
                  Try again
                </button>
              </div>
            )}

            {data && products.length === 0 && (
              <div className="rounded-lg border border-gray-200 bg-white px-6 py-14 text-center">
                <h2 className="text-2xl font-semibold text-gray-900">
                  No {scopeName.toLowerCase()} available yet
                </h2>
                <p className="mt-2 text-gray-600">
                  Please check back soon, or contact us and we&apos;ll help you
                  find what you need.
                </p>
              </div>
            )}
          </div>
        )}
      </main>
    </>
  );
}

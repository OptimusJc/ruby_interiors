import type { GetServerSidePropsContext, GetServerSidePropsResult } from "next";
import { bySortOrder } from "@/hooks/useCategories";
import Requests from "@/utils/Requests";
import { serverStrapi } from "@/utils/strapi";
import type { Banner, StoreCategory, StoreProduct, StrapiList } from "@/types/strapi";

/** Products loaded per sub-category: the first is featured, the rest listed. */
export const CATEGORY_PAGE_SIZE = 25;

/** SWR cache entries, keyed exactly as the page's useSWR calls ask for them. */
export type CategoryPageProps = { fallback: Record<string, unknown> };

export function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

/**
 * The products request for a product type page: the chosen (or first)
 * sub-category, or the whole type when it has none. Shared with the client so
 * server and browser use the same SWR key.
 */
export function categoryProductsKey(
  categorySlug: string,
  subSlug: string | undefined,
): string {
  return subSlug
    ? Requests.productsBySubCategory(subSlug, { pageSize: CATEGORY_PAGE_SIZE })
    : Requests.productsByMainCategory(categorySlug, { pageSize: CATEGORY_PAGE_SIZE });
}

/**
 * Server-renders a product type page (banner, meta tags and featured product)
 * so the text is in the HTML for search engines. The data is handed to SWR as
 * `fallback`, so the browser doesn't fetch it again on load.
 *
 * Rendered per request (the `?sub=` tab is part of the page), then cached by
 * the CDN like the /api/strapi proxy.
 */
export async function getCategoryPageProps(
  context: GetServerSidePropsContext,
  categorySlug: string,
  { notFoundIfMissing = false } = {},
): Promise<GetServerSidePropsResult<CategoryPageProps>> {
  const fallback: Record<string, unknown> = {};
  let failed = false;

  let categories: StrapiList<StoreCategory> | null = null;
  try {
    categories = await serverStrapi<StrapiList<StoreCategory>>(Requests.fetchCategories);
    fallback[Requests.fetchCategories] = categories;
  } catch (error) {
    // Backend down: send the page anyway; the browser fetches and retries.
    failed = true;
    console.error(`Category page ${categorySlug}: categories failed`, error);
  }

  const category = categories?.data.find((c) => c.slug === categorySlug);
  if (categories && !category && notFoundIfMissing) return { notFound: true };

  const subSlug =
    firstValue(context.query.sub) ??
    [...(category?.children ?? [])].sort(bySortOrder)[0]?.slug;

  // Without categories we can't tell which sub-category opens first; leave the
  // products to the browser rather than risk caching the wrong ones.
  if (categories || subSlug) {
    const key = categoryProductsKey(categorySlug, subSlug);
    try {
      fallback[key] = await serverStrapi<StrapiList<StoreProduct>>(key);
    } catch (error) {
      failed = true;
      console.error(`Category page ${categorySlug}: products failed`, error);
    }
  }

  // Offer strips. Optional: on failure the browser loads them, and the page
  // still counts as complete.
  try {
    fallback[Requests.fetchActiveBanners] = await serverStrapi<StrapiList<Banner>>(
      Requests.fetchActiveBanners,
    );
  } catch (error) {
    console.error(`Category page ${categorySlug}: banners failed`, error);
  }

  // Only cache complete pages; a partial one would hide content for 10 minutes.
  context.res.setHeader(
    "Cache-Control",
    !failed ? "public, s-maxage=600, stale-while-revalidate=86400" : "no-store",
  );

  return { props: { fallback } };
}

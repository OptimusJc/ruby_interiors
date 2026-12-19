import useSWR from "swr";
import Requests from "@/utils/Requests";
import { strapiFetcher } from "@/utils/strapi";
import type { StoreCategory, StrapiList } from "@/types/strapi";

export const bySortOrder = (a: StoreCategory, b: StoreCategory) =>
  (a.sortOrder ?? 0) - (b.sortOrder ?? 0) || a.name.localeCompare(b.name);

/**
 * Top-level product types with their sub-categories. Shared by the header,
 * home page and category pages, so SWR serves them all from one request.
 */
export default function useCategories() {
  const { data, error, isLoading } = useSWR<StrapiList<StoreCategory>>(
    Requests.fetchCategories,
    strapiFetcher,
  );

  const categories = (data?.data ?? [])
    .map((category) => ({
      ...category,
      children: [...(category.children ?? [])].sort(bySortOrder),
    }))
    .sort(bySortOrder);

  return { categories, error, isLoading };
}

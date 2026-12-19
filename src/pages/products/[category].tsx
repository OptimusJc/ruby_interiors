import { useRouter } from "next/router";
import StoreCategoryPage from "@/components/store/StoreCategoryPage";

/**
 * Generic product-type page for categories created in the CMS that have no
 * dedicated page (e.g. /products/<slug>). Known types keep their own routes.
 */
export default function ProductTypePage() {
  const router = useRouter();
  const slug = Array.isArray(router.query.category)
    ? router.query.category[0]
    : router.query.category;

  if (!router.isReady || !slug) return null;

  return <StoreCategoryPage categorySlug={slug} route={`/products/${slug}`} />;
}

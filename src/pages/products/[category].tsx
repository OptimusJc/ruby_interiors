import type { GetServerSideProps } from "next";
import StoreCategoryPage from "@/components/store/StoreCategoryPage";
import {
  firstValue,
  getCategoryPageProps,
  type CategoryPageProps,
} from "@/components/store/categoryPageProps";

type Props = CategoryPageProps & { slug: string };

/**
 * Generic product-type page for categories created in the CMS that have no
 * dedicated page (e.g. /products/<slug>). Known types keep their own routes.
 */
export default function ProductTypePage({ slug, fallback }: Props) {
  return (
    <StoreCategoryPage
      key={slug}
      fallback={fallback}
      categorySlug={slug}
      route={`/products/${slug}`}
    />
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async (context) => {
  const slug = firstValue(context.params?.category);
  if (!slug) return { notFound: true };

  // Unknown types get a real 404 instead of an empty page.
  const result = await getCategoryPageProps(context, slug, { notFoundIfMissing: true });
  if (!("props" in result)) return result;
  return { props: { ...(await result.props), slug } };
};

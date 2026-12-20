import useSWR from "swr";
import Product from "./Product";
import useCategories from "@/hooks/useCategories";
import { productImage } from "@/components/store/StoreProductCard";
import Requests from "@/utils/Requests";
import { productServices } from "@/utils/imageUtils";
import { categoryHref } from "@/utils/categories";
import { PLACEHOLDER_IMAGE, mediaUrl, strapiFetcher } from "@/utils/strapi";
import type { StoreCategory, StoreProduct, StrapiList } from "@/types/strapi";

/** Products looked through, in sort order, for one with a picture. */
const IMAGE_LOOKUP_SIZE = 12;

/**
 * Picture of the first product of a product type that has one. Only asked
 * for when the type has no image of its own (`enabled`).
 */
function useFirstProductImage(slug: string, enabled: boolean): string | undefined {
  const { data } = useSWR<StrapiList<StoreProduct>>(
    enabled ? Requests.productsByMainCategory(slug, { pageSize: IMAGE_LOOKUP_SIZE }) : null,
    strapiFetcher,
  );
  for (const product of data?.data ?? []) {
    const image = productImage(product);
    if (image) return image;
  }
  return undefined;
}

/**
 * One product-type card. Image: the type's own, else its first product's,
 * else the bundled photo for that type, else the placeholder.
 */
function CategoryCard({ category }: { category: StoreCategory }) {
  const href = categoryHref(category.slug);
  const known = productServices.find((s) => `/${s.href}` === href);
  const ownImage = mediaUrl(category.image, "medium");
  const productImageUrl = useFirstProductImage(category.slug, !ownImage);

  return (
    <Product
      href={href.replace(/^\//, "")}
      url={ownImage ?? productImageUrl ?? known?.url ?? PLACEHOLDER_IMAGE}
      description={category.description ?? known?.description ?? ""}
      title={category.name}
      tag={known?.tag}
    />
  );
}

/** "Products & Services" cards: product types from the API, static list as fallback. */
export default function ProductTypes() {
  const { categories } = useCategories();

  if (categories.length === 0) {
    return (
      <>
        {productServices.map((service) => (
          <Product
            key={service.title}
            href={service.href}
            url={service.url}
            description={service.description}
            title={service.title}
            tag={service.tag}
          />
        ))}
      </>
    );
  }

  return (
    <>
      {categories.map((category) => (
        <CategoryCard key={category.documentId} category={category} />
      ))}
    </>
  );
}

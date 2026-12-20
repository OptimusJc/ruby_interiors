import Product from "./Product";
import useCategories from "@/hooks/useCategories";
import { productServices } from "@/utils/imageUtils";
import { categoryHref } from "@/utils/categories";
import { PLACEHOLDER_IMAGE, mediaUrl } from "@/utils/strapi";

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
      {categories.map((category) => {
        const href = categoryHref(category.slug);
        const known = productServices.find((s) => `/${s.href}` === href);

        return (
          <Product
            key={category.documentId}
            href={href.replace(/^\//, "")}
            url={mediaUrl(category.image, "medium") ?? known?.url ?? PLACEHOLDER_IMAGE}
            description={category.description ?? known?.description ?? ""}
            title={category.name}
            tag={known?.tag}
          />
        );
      })}
    </>
  );
}

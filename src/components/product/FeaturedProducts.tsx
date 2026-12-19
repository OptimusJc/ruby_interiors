import useSWR from "swr";
import StoreProductCard from "@/components/store/StoreProductCard";
import Requests from "@/utils/Requests";
import { strapiFetcher } from "@/utils/strapi";
import type { StoreProduct, StrapiList } from "@/types/strapi";

const LIMIT = 8;

/** Home-page grid of products flagged "featured" in the CMS. Hidden if there are none. */
export default function FeaturedProducts() {
  const { data } = useSWR<StrapiList<StoreProduct>>(
    Requests.fetchFeaturedProducts,
    strapiFetcher,
  );
  const products = (data?.data ?? []).slice(0, LIMIT);
  if (products.length === 0) return null;

  return (
    <section className="py-12" aria-labelledby="featured-products">
      <div className="container">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h3 id="featured-products" className="font-bold text-4xl lg:text-5xl">
            Featured Products
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <StoreProductCard key={product.documentId} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

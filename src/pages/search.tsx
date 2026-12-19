import { useRouter } from "next/router";
import Link from "next/link";
import useSWR from "swr";
import Meta from "@/components/Meta";
import LoadingSpinner from "@/components/LoadingSpinner";
import StoreProductCard from "@/components/store/StoreProductCard";
import ArticleCard from "@/components/blog/ArticleCard";
import Requests from "@/utils/Requests";
import { strapiFetcher } from "@/utils/strapi";
import type { Article, StoreProduct, StrapiList } from "@/types/strapi";

export default function SearchPage() {
  const router = useRouter();
  const raw = router.query.q;
  const term = (Array.isArray(raw) ? raw[0] : raw)?.trim() ?? "";
  const ready = router.isReady && term.length > 0;

  const products = useSWR<StrapiList<StoreProduct>>(
    ready ? Requests.searchProducts(term, { pageSize: 24 }) : null,
    strapiFetcher,
  );
  const articles = useSWR<StrapiList<Article>>(
    ready ? Requests.searchArticles(term, { pageSize: 6 }) : null,
    strapiFetcher,
  );

  const productList = products.data?.data ?? [];
  const articleList = articles.data?.data ?? [];
  const loading =
    ready && (products.isLoading || articles.isLoading) && !products.data;
  const nothing =
    ready &&
    products.data &&
    articles.data &&
    productList.length === 0 &&
    articleList.length === 0;

  return (
    <>
      <Meta title={`${term ? `Search: ${term}` : "Search"} | Ruby Interiors`} />
      <main className="container mx-auto min-h-screen px-4 py-10">
        <h1 className="text-3xl font-bold text-gray-900">
          {term ? (
            <>
              Results for <span className="text-red-700">&ldquo;{term}&rdquo;</span>
            </>
          ) : (
            "Search"
          )}
        </h1>

        {router.isReady && !term && (
          <p className="mt-4 text-gray-600">
            Type a product name in the search box to get started.
          </p>
        )}

        {loading && <LoadingSpinner />}

        {products.error && articles.error && (
          <p role="alert" className="mt-6 rounded-lg bg-red-50 p-4 text-red-800">
            Search is unavailable right now. Please try again shortly.
          </p>
        )}

        {nothing && (
          <p className="mt-6 text-gray-600">
            Nothing matched your search. Try a different word, or{" "}
            <Link href="/quotes" className="text-red-700 underline">
              ask us for a quote
            </Link>
            .
          </p>
        )}

        {productList.length > 0 && (
          <section className="mt-8" aria-labelledby="products-heading">
            <h2 id="products-heading" className="mb-4 text-xl font-semibold text-gray-900">
              Products ({products.data?.meta?.pagination?.total ?? productList.length})
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {productList.map((product) => (
                <StoreProductCard key={product.documentId} product={product} />
              ))}
            </div>
          </section>
        )}

        {articleList.length > 0 && (
          <section className="mt-12" aria-labelledby="articles-heading">
            <h2 id="articles-heading" className="mb-4 text-xl font-semibold text-gray-900">
              Articles
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {articleList.map((article) => (
                <ArticleCard key={article.documentId} article={article} />
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}

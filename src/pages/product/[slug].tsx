import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Meta from "@/components/Meta";
import ProductDetail from "@/components/store/ProductDetail";
import Requests from "@/utils/Requests";
import { FetchError, mediaUrl, serverStrapi } from "@/utils/strapi";
import type { StoreProduct, StrapiList } from "@/types/strapi";

type Props = { product: StoreProduct };

export const getStaticPaths: GetStaticPaths = async () => ({
  // Pages are generated on first request, so builds don't depend on the backend.
  paths: [],
  fallback: "blocking",
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const slug = typeof params?.slug === "string" ? params.slug : "";
  if (!slug) return { notFound: true };

  try {
    const result = await serverStrapi<StrapiList<StoreProduct>>(
      Requests.productBySlug(slug),
    );
    const product = result.data?.[0];
    if (!product) return { notFound: true, revalidate: 60 };

    return { props: { product }, revalidate: 600 };
  } catch (error) {
    // Don't cache an outage as a 404; surface it so Next retries next request.
    if (error instanceof FetchError && error.status === 404) {
      return { notFound: true, revalidate: 60 };
    }
    throw error;
  }
};

export default function ProductPage({ product }: Props) {
  const image = mediaUrl(product.coverImage ?? product.images?.[0], "large");
  const description =
    product.seo?.metaDescription ||
    product.shortDescription ||
    `${product.name} from Ruby Interiors.`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description,
    sku: product.sku ?? undefined,
    image: image ? [image] : undefined,
    brand: product.brand ? { "@type": "Brand", name: product.brand } : undefined,
    offers:
      !product.priceOnRequest && product.price != null
        ? {
            "@type": "Offer",
            priceCurrency: product.currency || "KES",
            price: product.salePrice ?? product.price,
            availability: product.inStock
              ? "https://schema.org/InStock"
              : "https://schema.org/PreOrder",
          }
        : undefined,
  };

  return (
    <>
      <Meta
        title={`${product.seo?.metaTitle || product.name} | Ruby Interiors`}
        description={description}
      />
      <Head>
        {image && <meta property="og:image" content={image} />}
        <meta property="og:title" content={product.name} />
        <meta property="og:description" content={description} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>

      <main className="container py-8">
        <ProductDetail key={product.documentId} product={product} />
      </main>
    </>
  );
}

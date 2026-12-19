import { useState } from "react";
import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";
import useSWR from "swr";
import ReactMarkdown from "react-markdown";
import Breadcrumb from "@/components/Breadcrumb";
import Meta from "@/components/Meta";
import StoreImage from "@/components/store/StoreImage";
import StoreProductCard from "@/components/store/StoreProductCard";
import { availability, formatPrice } from "@/components/store/price";
import Requests from "@/utils/Requests";
import { FetchError, mediaUrl, serverStrapi, strapiFetcher } from "@/utils/strapi";
import { categoryHref, subCategoryHref } from "@/utils/categories";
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

function Gallery({ product }: { product: StoreProduct }) {
  const urls = Array.from(
    new Set(
      [product.coverImage, ...(product.images ?? [])]
        .map((media) => mediaUrl(media, "large"))
        .filter((url): url is string => Boolean(url)),
    ),
  );
  const [selected, setSelected] = useState(0);
  const active = urls[selected];

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-100">
        <StoreImage
          src={active}
          categorySlug={product.mainCategory?.slug}
          alt={product.name}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
        {!active && (
          <span className="absolute bottom-3 left-3 rounded bg-black/60 px-2 py-1 text-xs text-white">
            Representative image
          </span>
        )}
      </div>
      {urls.length > 1 && (
        <ul className="mt-3 grid grid-cols-5 gap-3">
          {urls.map((url, index) => (
            <li key={url}>
              <button
                type="button"
                onClick={() => setSelected(index)}
                aria-label={`Show image ${index + 1}`}
                aria-current={index === selected}
                className={`relative block aspect-square w-full overflow-hidden rounded-lg border-2 ${
                  index === selected ? "border-red-700" : "border-transparent"
                }`}
              >
                <StoreImage
                  src={url}
                  alt=""
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function RelatedProducts({ product }: { product: StoreProduct }) {
  const mainSlug = product.mainCategory?.slug;
  const { data } = useSWR<StrapiList<StoreProduct>>(
    mainSlug
      ? Requests.productsByMainCategory(mainSlug, { pageSize: 5 })
      : null,
    strapiFetcher,
  );

  const related = (data?.data ?? [])
    .filter((item) => item.documentId !== product.documentId)
    .slice(0, 4);
  if (related.length === 0) return null;

  return (
    <section className="mt-16" aria-labelledby="related-heading">
      <h2 id="related-heading" className="mb-6 text-2xl font-bold text-gray-900">
        You may also like
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {related.map((item) => (
          <StoreProductCard key={item.documentId} product={item} />
        ))}
      </div>
    </section>
  );
}

export default function ProductPage({ product }: Props) {
  const main = product.mainCategory;
  const sub = product.category;
  const route = main ? categoryHref(main.slug) : "/";

  const attributes: [string, string | number | null | undefined][] = [
    ["Brand", product.brand],
    ["Material", product.material],
    ["Colour", product.color],
    ["Finish", product.finish],
    ["Pattern", product.pattern],
    ["Width", product.widthCm ? `${product.widthCm} cm` : null],
    ["Length", product.lengthCm ? `${product.lengthCm} cm` : null],
    ["Thickness", product.thicknessMm ? `${product.thicknessMm} mm` : null],
    ...(product.specifications ?? []).map(
      (spec) => [spec.label, spec.value] as [string, string],
    ),
  ];
  const details = attributes.filter(([, value]) => value);

  const image = mediaUrl(product.coverImage ?? product.images?.[0], "large");
  const description =
    product.seo?.metaDescription ||
    product.shortDescription ||
    `${product.name} from Ruby Interiors.`;

  const whatsappText = encodeURIComponent(
    `Hello, I'm interested in ${product.name}${product.sku ? ` (SKU ${product.sku})` : ""}. Could you confirm availability and price?`,
  );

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

      {main && (
        <Breadcrumb
          route={route}
          subcategory={sub ? sub.name.toLowerCase().replace(/\s+/g, "-") : undefined}
        />
      )}

      <main className="container mx-auto px-4 py-10">
        <div className="grid gap-10 lg:grid-cols-2">
          <Gallery key={product.documentId} product={product} />

          <div>
            <div className="mb-3 flex flex-wrap gap-2 text-sm">
              {main && (
                <Link
                  href={categoryHref(main.slug)}
                  className="rounded-full bg-red-50 px-3 py-1 font-medium text-red-700 hover:bg-red-100"
                >
                  {main.name}
                </Link>
              )}
              {main && sub && (
                <Link
                  href={subCategoryHref(main.slug, sub.slug)}
                  className="rounded-full bg-gray-100 px-3 py-1 text-gray-700 hover:bg-gray-200"
                >
                  {sub.name}
                </Link>
              )}
            </div>

            <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
            {product.sku && (
              <p className="mt-1 text-sm text-gray-500">SKU: {product.sku}</p>
            )}

            <p className="mt-5 text-2xl font-bold text-red-800">
              {formatPrice(product)}
            </p>
            <p className="mt-1 text-sm font-medium text-gray-600">
              {availability(product)}
            </p>

            {product.shortDescription && (
              <p className="mt-5 text-gray-700">{product.shortDescription}</p>
            )}

            {(product.variants?.length ?? 0) > 0 && (
              <div className="mt-6">
                <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">
                  Options
                </h2>
                <ul className="flex flex-wrap gap-2">
                  {product.variants!.map((variant, index) => (
                    <li
                      key={variant.sku ?? `${variant.label}-${index}`}
                      className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                        variant.isAvailable === false
                          ? "border-gray-200 text-gray-400 line-through"
                          : "border-gray-300 text-gray-700"
                      }`}
                    >
                      {variant.colorHex && (
                        <span
                          aria-hidden
                          className="h-4 w-4 rounded-full border border-gray-300"
                          style={{ backgroundColor: variant.colorHex }}
                        />
                      )}
                      {variant.label}
                      {variant.size ? ` · ${variant.size}` : ""}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/quotes?product=${encodeURIComponent(product.documentId)}`}
                className="rounded-lg bg-red-700 px-6 py-3 font-medium text-white transition-colors hover:bg-red-800"
              >
                Request a quote
              </Link>
              <a
                href={`https://wa.me/254791333689?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border-2 border-red-700 px-6 py-3 font-medium text-red-700 transition-colors hover:bg-red-700 hover:text-white"
              >
                Chat on WhatsApp
              </a>
            </div>

            {details.length > 0 && (
              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 border-t pt-6 text-sm">
                {details.map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-gray-500">{label}</dt>
                    <dd className="font-medium text-gray-900">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>

        {product.description && (
          <section className="mt-12 max-w-3xl" aria-labelledby="description-heading">
            <h2 id="description-heading" className="mb-3 text-2xl font-bold text-gray-900">
              Description
            </h2>
            <article className="prose">
              <ReactMarkdown>{product.description}</ReactMarkdown>
            </article>
          </section>
        )}

        <RelatedProducts product={product} />
      </main>
    </>
  );
}

import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import useSWR from "swr";
import ReactMarkdown from "react-markdown";

import ArticleCard, { articleMeta, formatDate } from "@/components/blog/ArticleCard";
import BlocksContent, { articleHeadings } from "@/components/blog/BlocksContent";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { categoryHref } from "@/utils/categories";
import Meta from "@/components/Meta";
import StoreProductCard from "@/components/store/StoreProductCard";
import Requests from "@/utils/Requests";
import {
  PLACEHOLDER_IMAGE,
  mediaUrl,
  serverStrapi,
  strapiFetcher,
} from "@/utils/strapi";
import type { Article, StrapiList } from "@/types/strapi";
import { buttonVariants } from "@/components/ui/button";

type Props = {
  /** null for old numeric URLs (/blogs/8), which carry their content in the query string. */
  article: Article | null;
};

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: [],
  fallback: "blocking",
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const slug = typeof params?.slug === "string" ? params.slug : "";
  if (!slug) return { notFound: true };

  // Old links such as /blogs/8 are rewritten (next.config.js) to a URL that
  // carries the post in the query string; keep rendering those.
  if (/^\d+$/.test(slug)) return { props: { article: null } };

  const result = await serverStrapi<StrapiList<Article>>(Requests.articleBySlug(slug));
  const article = result.data?.[0];
  if (!article) return { notFound: true, revalidate: 60 };

  return { props: { article }, revalidate: 600 };
};

function Recommendations({ excludeDocumentId }: { excludeDocumentId?: string }) {
  const { data } = useSWR<StrapiList<Article>>(Requests.fetchArticles(), strapiFetcher);
  const recent = (data?.data ?? [])
    .filter((item) => item.documentId !== excludeDocumentId)
    .slice(0, 3);
  if (recent.length === 0) return null;

  return (
    <section
      aria-labelledby="recommendations-heading"
      className="flex flex-col gap-6 border-t border-gray-200 pt-10"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 id="recommendations-heading" className="text-2xl font-semibold tracking-tight text-gray-900">
          Recommendations
        </h2>
        <Link
          href="/blogs"
          className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
        >
          View all
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {recent.map((item) => (
          <ArticleCard key={item.documentId} article={item} />
        ))}
      </div>
    </section>
  );
}

function BackToBlog() {
  return (
    <Link
      href="/blogs"
      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden />
      Back to our blog
    </Link>
  );
}

/** Legacy view for old numeric URLs. */
function LegacyPost() {
  const router = useRouter();
  const pick = (value: string | string[] | undefined) =>
    Array.isArray(value) ? value[0] : value;
  const title = pick(router.query.title);
  const description = pick(router.query.description);
  const url = pick(router.query.url);

  if (!router.isReady) return null;
  if (!title) {
    return (
      <main className="container py-16 text-center">
        <h1 className="text-2xl font-bold">Article not found</h1>
        <Link href="/blogs" className="mt-4 inline-block text-brand-700 underline">
          Browse all articles
        </Link>
      </main>
    );
  }

  return (
    <main className="container flex flex-col gap-12 py-10 lg:py-14">
      <div className="flex max-w-3xl flex-col gap-4">
        <BackToBlog />
        <h1 className="page-title">{title}</h1>
      </div>
      {url && (
        <div className="relative aspect-[16/9] max-h-[480px] w-full overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
          <Image priority src={url} alt="" fill sizes="100vw" className="object-cover" />
        </div>
      )}
      <article className="prose max-w-3xl prose-headings:text-gray-900 prose-a:text-brand-700">
        <ReactMarkdown>{description ?? ""}</ReactMarkdown>
      </article>
      <Recommendations />
    </main>
  );
}

export default function ArticlePage({ article }: Props) {
  if (!article) return <LegacyPost />;

  const cover = mediaUrl(article.coverImage, "large");
  const date = formatDate(article.publishedOn ?? article.publishedAt);
  const description = article.seo?.metaDescription || article.excerpt || undefined;
  const related = (article.relatedProducts ?? []).slice(0, 4);

  const headings = Array.from(articleHeadings(article.content).values());
  const productType = related.find((p) => p.mainCategory)?.mainCategory;
  const meta = articleMeta(article);

  return (
    <>
      <Meta
        title={`${article.seo?.metaTitle || article.title} | Ruby Interiors`}
        description={description}
      />
      <Head>
        {cover && <meta property="og:image" content={cover} />}
        <meta property="og:title" content={article.title} />
        {description && <meta property="og:description" content={description} />}
      </Head>

      <main className="container flex flex-col gap-12 py-10 lg:py-14">
        <header className="flex max-w-4xl flex-col gap-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            <BackToBlog />
            {meta && (
              <>
                <span aria-hidden className="text-gray-400">·</span>
                {article.blogCategory ? (
                  <Link
                    href={`/blogs?topic=${encodeURIComponent(article.blogCategory.slug)}`}
                    className="font-medium text-brand-700 hover:text-brand-800"
                  >
                    {meta}
                  </Link>
                ) : (
                  <span className="font-medium text-brand-700">{meta}</span>
                )}
              </>
            )}
          </div>
          <h1 className="page-title">{article.title}</h1>
          {article.excerpt && <p className="section-lead max-w-3xl text-lg">{article.excerpt}</p>}
          {(date || article.authorName) && (
            <p className="text-sm text-gray-500">
              {[article.authorName && `By ${article.authorName}`, date].filter(Boolean).join(" · ")}
            </p>
          )}
        </header>

        <div className="relative aspect-[16/9] max-h-[480px] w-full overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
          <Image
            priority
            src={cover ?? PLACEHOLDER_IMAGE}
            alt={article.coverImage?.alternativeText || ""}
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-12">
          <article className="flex flex-col gap-10 lg:col-span-8">
            <div className="prose max-w-none prose-headings:text-gray-900 prose-h2:border-t prose-h2:border-gray-200 prose-h2:pt-8 [&>h2:first-child]:border-0 [&>h2:first-child]:pt-0 prose-a:text-brand-700 prose-strong:text-gray-900">
              <BlocksContent blocks={article.content} />
            </div>

            <aside className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-gray-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <div className="flex flex-col gap-1">
                <h2 className="text-lg font-semibold text-gray-900">
                  See the options in person
                </h2>
                <p className="text-pretty text-sm text-gray-600">
                  Compare samples at our showroom, or book a site measurement and we&apos;ll bring
                  them to you.
                </p>
              </div>
              <Link href="/quotes" className={buttonVariants({ className: "shrink-0 self-start sm:self-auto" })}>
                Request Quote
              </Link>
            </aside>

            {related.length > 0 && (
              <section aria-labelledby="related-products" className="flex flex-col gap-4">
                <h2 id="related-products" className="text-xl font-semibold text-gray-900">
                  Products mentioned in this post
                </h2>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {related.map((product) => (
                    <StoreProductCard key={product.documentId} product={product} />
                  ))}
                </div>
              </section>
            )}
          </article>

          {(headings.length > 0 || productType) && (
            <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:col-span-4">
              {headings.length > 0 && (
                <nav aria-labelledby="toc-heading" className="card flex flex-col gap-4 p-6">
                  <h2 id="toc-heading" className="text-sm font-semibold text-gray-900">
                    In this guide
                  </h2>
                  <ol className="flex flex-col gap-2.5 border-t border-gray-200 pt-4">
                    {headings.map((heading) => (
                      <li key={heading.id}>
                        <a
                          href={`#${heading.id}`}
                          className="text-sm text-gray-600 transition-colors hover:text-brand-700"
                        >
                          {heading.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              {productType && (
                <section className="card flex flex-col gap-4 p-6">
                  <p className="eyebrow">Featured category</p>
                  <h2 className="text-lg font-semibold text-gray-900">{productType.name}</h2>
                  <p className="text-pretty text-sm text-gray-600">
                    Made to order for your exact window and wall sizes, with professional
                    installation.
                  </p>
                  <Link
                    href={categoryHref(productType.slug)}
                    className={buttonVariants({ variant: "secondary", className: "w-full" })}
                  >
                    Explore {productType.name}
                  </Link>
                </section>
              )}
            </aside>
          )}
        </div>

        <Recommendations excludeDocumentId={article.documentId} />
      </main>
    </>
  );
}

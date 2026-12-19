import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import useSWR from "swr";
import ReactMarkdown from "react-markdown";

import ArticleCard, { formatDate } from "@/components/blog/ArticleCard";
import BlocksContent from "@/components/blog/BlocksContent";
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

function RecentArticles({ excludeDocumentId }: { excludeDocumentId?: string }) {
  const { data } = useSWR<StrapiList<Article>>(Requests.fetchArticles(), strapiFetcher);
  const recent = (data?.data ?? [])
    .filter((item) => item.documentId !== excludeDocumentId)
    .slice(0, 4);
  if (recent.length === 0) return null;

  return (
    <aside className="my-10 md:my-0 md:w-72 lg:w-80">
      <h3 className="mb-4 text-lg font-semibold">Recommendations</h3>
      <div className="space-y-5">
        {recent.map((item) => (
          <ArticleCard key={item.documentId} article={item} />
        ))}
      </div>
      <Link
        href="/blogs"
        className="mt-6 inline-block border-b-2 border-maroon-500 text-maroon-500 hover:bg-maroon-500 hover:text-white-100"
      >
        View All
      </Link>
    </aside>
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
        <Link href="/blogs" className="mt-4 inline-block text-red-700 underline">
          Browse all articles
        </Link>
      </main>
    );
  }

  return (
    <div className="container">
      <div className="my-5 md:flex md:justify-between lg:justify-around xl:justify-evenly">
        <div className="py-2 mr-5 lg:mr-0 lg:w-full lg:max-w-2xl xl:max-w-3xl">
          {url && (
            <Image
              priority
              src={url}
              alt={title}
              width={600}
              height={600}
              className="object-cover h-60 lg:w-full lg:max-w-2xl lg:h-96 xl:max-w-3xl"
            />
          )}
          <div className="p-2 lg:max-w-2xl lg:p-4 xl:max-w-3xl xl:p-8 xl:pl-4">
            <h1 className="pb-4 text-lg font-bold text-maroon-500 lg:text-2xl">{title}</h1>
            <article className="text-base prose">
              <ReactMarkdown>{description ?? ""}</ReactMarkdown>
            </article>
          </div>
        </div>
        <RecentArticles />
      </div>
    </div>
  );
}

export default function ArticlePage({ article }: Props) {
  if (!article) return <LegacyPost />;

  const cover = mediaUrl(article.coverImage, "large");
  const date = formatDate(article.publishedOn ?? article.publishedAt);
  const description = article.seo?.metaDescription || article.excerpt || undefined;
  const related = (article.relatedProducts ?? []).slice(0, 4);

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

      <div className="container">
        <div className="my-5 md:flex md:justify-between md:gap-10 lg:justify-around xl:justify-evenly">
          <article className="py-2 lg:w-full lg:max-w-2xl xl:max-w-3xl">
            <Image
              priority
              src={cover ?? PLACEHOLDER_IMAGE}
              alt={article.coverImage?.alternativeText || article.title}
              width={900}
              height={600}
              className="h-60 w-full rounded-lg object-cover lg:h-96"
            />

            <div className="p-2 lg:p-4 xl:p-8 xl:pl-4">
              <p className="mb-3 flex flex-wrap items-center gap-x-3 text-xs text-gray-500">
                {article.blogCategory && (
                  <Link
                    href={`/blogs?topic=${encodeURIComponent(article.blogCategory.slug)}`}
                    className="rounded-full bg-red-50 px-3 py-1 font-medium text-red-700 hover:bg-red-100"
                  >
                    {article.blogCategory.name}
                  </Link>
                )}
                {date && <span>{date}</span>}
                {article.authorName && <span>By {article.authorName}</span>}
                {article.readingMinutes ? <span>{article.readingMinutes} min read</span> : null}
              </p>
              <h1 className="pb-4 text-lg font-bold text-maroon-500 lg:text-3xl">
                {article.title}
              </h1>
              <div className="prose max-w-none">
                <BlocksContent blocks={article.content} />
              </div>
            </div>

            {related.length > 0 && (
              <section className="mt-10" aria-labelledby="related-products">
                <h2 id="related-products" className="mb-4 text-xl font-semibold">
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

          <RecentArticles excludeDocumentId={article.documentId} />
        </div>
      </div>
    </>
  );
}

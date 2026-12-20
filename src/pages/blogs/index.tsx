import type { GetStaticProps } from "next";
import Link from "next/link";
import { useRouter } from "next/router";
import useSWR from "swr";

import ArticleCard from "@/components/blog/ArticleCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import Meta from "@/components/Meta";
import Pagination from "@/components/store/Pagination";
import Requests, { ARTICLES_PAGE_SIZE } from "@/utils/Requests";
import { serverStrapi, strapiFetcher } from "@/utils/strapi";
import type { Article, BlogCategory, StrapiList } from "@/types/strapi";

type Props = {
  initialArticles: StrapiList<Article> | null;
  categories: BlogCategory[];
  featured: Article[];
};

export const getStaticProps: GetStaticProps<Props> = async () => {
  // A backend outage must not break the build or the page: render empty and
  // let the client fetch (and ISR retry soon).
  try {
    const [articles, categories, featured] = await Promise.all([
      serverStrapi<StrapiList<Article>>(Requests.fetchArticles()),
      serverStrapi<StrapiList<BlogCategory>>(Requests.fetchBlogCategories),
      serverStrapi<StrapiList<Article>>(Requests.fetchFeaturedArticles),
    ]);

    return {
      props: {
        initialArticles: articles,
        categories: categories.data,
        featured: featured.data.slice(0, 1),
      },
      revalidate: 600,
    };
  } catch (error) {
    console.error("[blogs] could not load articles:", error);
    return {
      props: { initialArticles: null, categories: [], featured: [] },
      revalidate: 60,
    };
  }
};

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

const BlogPosts = ({ initialArticles, categories, featured }: Props) => {
  const router = useRouter();
  const term = first(router.query.q)?.trim() ?? "";
  const topic = first(router.query.topic) ?? "";
  const page = Math.max(1, Number(first(router.query.page)) || 1);
  const isDefaultView = !term && !topic && page === 1;

  const pagination = { page, pageSize: ARTICLES_PAGE_SIZE };
  const key = !router.isReady
    ? null
    : term
      ? Requests.searchArticles(term, pagination)
      : topic
        ? Requests.articlesByCategory(topic, pagination)
        : Requests.fetchArticles(pagination);

  const { data, error, isLoading } = useSWR<StrapiList<Article>>(
    key,
    strapiFetcher,
    {
      keepPreviousData: true,
      fallbackData: isDefaultView && initialArticles ? initialArticles : undefined,
    },
  );

  const lead = isDefaultView ? featured[0] : undefined;
  // The featured article sits above the grid; don't list it twice.
  const articles = (data?.data ?? []).filter((a) => a.documentId !== lead?.documentId);
  const pageCount = data?.meta?.pagination?.pageCount ?? 1;
  const total = data?.meta?.pagination?.total;

  const hrefFor = (query: Record<string, string | number | undefined>) => {
    const params = new URLSearchParams();
    for (const [name, value] of Object.entries(query)) {
      if (value !== undefined && value !== "" && !(name === "page" && value === 1)) {
        params.set(name, String(value));
      }
    }
    const qs = params.toString();
    return `/blogs${qs ? `?${qs}` : ""}`;
  };

  const chip = (active: boolean) => (active ? "chip chip-active" : "chip");
  const activeTopic = categories.find((c) => c.slug === topic);
  const gridTitle = term
    ? `Results for \u201c${term}\u201d`
    : activeTopic
      ? activeTopic.name
      : "Latest guides";

  return (
    <main className="container flex flex-col gap-12 py-10 lg:py-14">
      <Meta
        title="Blog | Ruby Interiors"
        description="Decorating tips and guides on wallpapers, window blinds, window films, wall murals and carpets from Ruby Interiors."
      />

      <header className="flex flex-col gap-6 border-b border-gray-200 pb-8">
        <div className="flex max-w-2xl flex-col gap-2">
          <p className="eyebrow">Ruby Interiors journal · 10+ years experience</p>
          <h1 className="page-title">Our Blog</h1>
          <p className="section-lead">
            Practical guides on window films, custom blinds, wallpapers, wall murals and carpets
            to help transform your home or office into a functional space.
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {categories.length > 0 && (
            <nav aria-label="Blog topics" className="flex flex-wrap gap-2">
              <Link
                href="/blogs"
                aria-current={!topic && !term ? "page" : undefined}
                className={chip(!topic && !term)}
              >
                All articles
              </Link>
              {categories.map((category) => {
                const active = topic === category.slug && !term;
                return (
                  <Link
                    key={category.documentId}
                    href={hrefFor({ topic: category.slug })}
                    aria-current={active ? "page" : undefined}
                    className={chip(active)}
                  >
                    {category.name}
                  </Link>
                );
              })}
            </nav>
          )}
          <form action="/blogs" method="get" role="search" className="w-full lg:ml-auto lg:w-72">
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <input
              id="blog-search"
              key={term}
              name="q"
              type="search"
              defaultValue={term}
              placeholder="Search articles…"
              className="field"
            />
          </form>
        </div>
      </header>

      {lead && (
        <section aria-label="Featured article">
          <ArticleCard article={lead} featured />
        </section>
      )}

      <section aria-labelledby="articles-heading" className="flex flex-col gap-6">
        <div className="flex items-center justify-between gap-4">
          <h2 id="articles-heading" className="text-2xl font-semibold tracking-tight text-gray-900">
            {gridTitle}
          </h2>
          {typeof total === "number" && total > 0 && (
            <p className="text-sm tabular-nums text-gray-500">
              {total} {total === 1 ? "article" : "articles"}
            </p>
          )}
        </div>

        {isLoading && !data && <LoadingSpinner />}

        {error && !data && (
          <p role="alert" className="rounded-lg border border-gray-200 bg-white p-6 text-center text-gray-700">
            We couldn&apos;t load the articles right now. Please try again shortly.
          </p>
        )}

        {data && articles.length === 0 && !lead && (
          <div className="rounded-lg border border-gray-200 bg-white px-6 py-14 text-center">
            <p className="text-lg font-semibold text-gray-900">No articles found</p>
            <p className="mt-2 text-sm text-gray-600">
              {term || topic ? (
                <>
                  Try another topic or search, or{" "}
                  <Link href="/blogs" className="font-semibold text-brand-700 hover:text-brand-800">
                    see all articles
                  </Link>
                  .
                </>
              ) : (
                "New guides are on the way. Please check back soon."
              )}
            </p>
          </div>
        )}

        {articles.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.documentId} article={article} />
            ))}
          </div>
        )}

        <Pagination
          page={page}
          pageCount={pageCount}
          hrefFor={(n) => hrefFor({ q: term, topic: term ? "" : topic, page: n })}
        />
      </section>
    </main>
  );
};

export default BlogPosts;

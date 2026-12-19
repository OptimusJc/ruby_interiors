import type { GetStaticProps } from "next";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import useSWR from "swr";

import secondaryImage1 from "../../../public/blogs/Ruby-Interiors Ltd.jpg";
import secondaryImage2 from "../../../public/blogs/Ruby-Interiors-Ltd-2.jpg";
import mainBlogImage from "../../../public/blogs/Verticle-Blinds-blue.jpg";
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
        featured: featured.data.slice(0, 3),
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

  const articles = data?.data ?? [];
  const pageCount = data?.meta?.pagination?.pageCount ?? 1;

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

  const chip = (active: boolean) =>
    `rounded-full border px-4 py-2 text-sm transition-colors ${
      active
        ? "border-red-700 bg-red-700 text-white"
        : "border-gray-300 bg-white text-gray-700 hover:border-red-700 hover:text-red-700"
    }`;

  return (
    <div>
      <Meta
        title="Blog | Ruby Interiors"
        description="Decorating tips and guides on wallpapers, window blinds, window films, wall murals and carpets from Ruby Interiors."
      />

      {/* intro section */}
      <div>
        <div className="container lg:mt-4">
          <div className="flex flex-col lg:flex-row lg:justify-around">
            <div className="my-4 lg:max-w-xl">
              <div className="my-2">
                <h1 className="py-1 text-2xl font-bold md:pb-4 lg:pb-5 lg:text-4xl xl:text-5xl">
                  Blogs
                </h1>
                <p className="text-sm ">
                  Ruby interiors Ltd has in operation for the past 10 years. We
                  take pride in both supply of window films, Wallpapers. Wall
                  murals, window blinds and office carpets. Within this time we
                  have built capacity and experience to undertake and deliver
                  large commercial projects. We have a team big enough to
                  deliver quality services to small scale domestic projects as
                  well.
                </p>
                <br />
                <p className="text-sm ">
                  Incorporating our products in your interiors design can help
                  you transform space in your homes or office into a functional
                  state of art. On top of offering top quality and reliable
                  products and services, we strive to provide as much
                  information you need to know.
                </p>
              </div>
              <div className="flex flex-col md:flex-row md:justify-around md:my-6">
                <Image
                  src={secondaryImage1}
                  alt="secondary image 1"
                  width={400}
                  height={400}
                  className="mb-4 h-40 w-full object-cover object-center mr-4"
                />
                <Image
                  src={secondaryImage2}
                  alt="secondary image 2"
                  width={400}
                  height={400}
                  className="h-40 w-full object-cover object-center"
                />
              </div>
            </div>

            <div className="hidden lg:block">
              <Image
                priority
                src={mainBlogImage}
                alt="main blogs image"
                className="lg:max-w-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* blog posts section */}
      <div className="bg-maroon-200 lg:my-12">
        <div className="container">
          <div className="py-12">
            <h2 className="text-lg capitalize font-bold my-5 md:text-center md:text-xl md:max-w-xl md:mx-auto lg:text-2xl ">
              transform space in your homes or office into a functional state of
              art
            </h2>

            {/* featured posts */}
            {isDefaultView && featured.length > 0 && (
              <section aria-labelledby="featured-heading" className="mb-12">
                <h3 id="featured-heading" className="mb-4 text-xl font-semibold">
                  Featured
                </h3>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {featured.map((article) => (
                    <ArticleCard key={article.documentId} article={article} />
                  ))}
                </div>
              </section>
            )}

            {/* topics + search */}
            <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              {categories.length > 0 && (
                <nav aria-label="Blog topics" className="flex flex-wrap gap-2">
                  <Link href="/blogs" className={chip(!topic && !term)}>
                    All posts
                  </Link>
                  {categories.map((category) => (
                    <Link
                      key={category.documentId}
                      href={hrefFor({ topic: category.slug })}
                      className={chip(topic === category.slug && !term)}
                    >
                      {category.name}
                    </Link>
                  ))}
                </nav>
              )}
              <form action="/blogs" method="get" role="search" className="w-full lg:w-72">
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
                  className="w-full rounded-full border border-gray-300 bg-white px-4 py-2 text-sm focus:border-red-700 focus:outline-none focus:ring-1 focus:ring-red-700"
                />
              </form>
            </div>

            {term && (
              <p className="mb-4 text-sm text-gray-600">
                Results for &ldquo;{term}&rdquo;
              </p>
            )}

            {isLoading && !data && <LoadingSpinner />}

            {error && !data && (
              <p role="alert" className="rounded-lg bg-red-50 p-4 text-center text-red-800">
                We couldn&apos;t load the articles right now. Please try again shortly.
              </p>
            )}

            {data && articles.length === 0 && (
              <p className="py-10 text-center text-gray-600">
                No articles found.
              </p>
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPosts;

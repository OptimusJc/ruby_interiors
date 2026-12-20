import dynamic from "next/dynamic";
import { GetStaticProps, InferGetStaticPropsType } from "next";
import Head from "next/head";
import useSWR, { SWRConfig } from "swr";

import Hero from "@/components/hero/Hero";
import { HeroBanners, PromoBanners } from "@/components/banner/Banner";
import SectionHeader from "@/components/SectionHeader";
import ArticleCard from "@/components/blog/ArticleCard";
import TestimonialsSection from "@/components/testimonial/TestimonialsSection";
import Requests from "@/utils/Requests";
import { serverStrapi, strapiFetcher } from "@/utils/strapi";
import type { Article, Banner, StrapiList } from "@/types/strapi";

const ProductTypes = dynamic(() => import("../components/product/ProductTypes"));
const FeaturedProducts = dynamic(() => import("../components/product/FeaturedProducts"));
const Clients = dynamic(() => import("../components/portfolio/Clients"));

const HIGH_PRIORITY = { fetchpriority: "high" } as Record<string, string>;
const ARTICLE_COUNT = 3;

/** Seconds before a CMS banner change shows in the pre-rendered page. */
const REVALIDATE_SECONDS = 300;

type HomeProps = {
  heroImage: string;
  /** SWR cache entries pre-loaded on the server (the live banners). */
  fallback: Record<string, unknown>;
};

export const getStaticProps = (async () => {
  const fallback: Record<string, unknown> = {};
  try {
    fallback[Requests.fetchActiveBanners] = await serverStrapi<StrapiList<Banner>>(
      Requests.fetchActiveBanners,
    );
  } catch (error) {
    // Backend down: build the page anyway; the browser fetches the banners.
    console.error("[home] banners failed", error);
  }

  return {
    props: { heroImage: "/new-hero-image.jpeg", fallback },
    revalidate: REVALIDATE_SECONDS,
  };
}) satisfies GetStaticProps<HomeProps>;

const Home = ({ heroImage, fallback }: InferGetStaticPropsType<typeof getStaticProps>) => (
  <SWRConfig value={{ fallback }}>
    <HomeContent heroImage={heroImage} />
  </SWRConfig>
);

const HomeContent = ({ heroImage }: { heroImage: string }) => {
  const { data: articles, error } = useSWR<StrapiList<Article>>(
    Requests.fetchArticles({ pageSize: ARTICLE_COUNT }),
    strapiFetcher,
  );
  const latest = (articles?.data ?? []).filter((a) => a.slug).slice(0, ARTICLE_COUNT);

  return (
    <>
      <Head>
        {/* React 18 only passes the lowercase spelling through to the DOM. */}
        <link {...HIGH_PRIORITY} rel="preload" href={heroImage} as="image" />
      </Head>

      <main className="flex flex-col gap-16 pb-4 lg:gap-20">
        <HeroBanners fallback={<Hero heroImage={heroImage} />} />

        {/* Products & services */}
        <section
          id="products"
          aria-labelledby="products-title"
          className="container flex scroll-mt-24 flex-col gap-8"
        >
          <SectionHeader
            id="products-title"
            eyebrow="What we do"
            title="Products & Services"
            lead="Pick a finish to explore designs, specifications and made-to-measure options."
          />
          <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <ProductTypes />
          </div>
        </section>

        <PromoBanners />

        <FeaturedProducts />

        <TestimonialsSection />

        <Clients />

        {/* Blog */}
        {!error && latest.length > 0 && (
          <section aria-labelledby="blog-title" className="container flex flex-col gap-8">
            <SectionHeader
              id="blog-title"
              eyebrow="Guides & tips"
              title="From Our Blog"
              lead="Practical guides on window films, blind sizing and caring for your wall finishes."
              action={{ href: "/blogs", label: "View all articles" }}
            />
            <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {latest.map((article) => (
                <ArticleCard key={article.documentId} article={article} />
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
};

export default Home;

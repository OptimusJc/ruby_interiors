import dynamic from "next/dynamic";
import { GetStaticProps, InferGetStaticPropsType } from "next";
import Head from "next/head";
import useSWR from "swr";

import Hero from "@/components/hero/Hero";
import SectionHeader from "@/components/SectionHeader";
import ArticleCard from "@/components/blog/ArticleCard";
import TestimonialsSection from "@/components/testimonial/TestimonialsSection";
import Requests from "@/utils/Requests";
import { strapiFetcher } from "@/utils/strapi";
import type { Article, StrapiList } from "@/types/strapi";

const ProductTypes = dynamic(() => import("../components/product/ProductTypes"));
const FeaturedProducts = dynamic(() => import("../components/product/FeaturedProducts"));
const Clients = dynamic(() => import("../components/portfolio/Clients"));

const HIGH_PRIORITY = { fetchpriority: "high" } as Record<string, string>;
const ARTICLE_COUNT = 3;

export const getStaticProps = (async () => {
  return {
    props: {
      heroImage: "/new-hero-image.jpeg",
    },
  };
}) satisfies GetStaticProps<{ heroImage: string }>;

const Home = ({ heroImage }: InferGetStaticPropsType<typeof getStaticProps>) => {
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
        <Hero heroImage={heroImage} />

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

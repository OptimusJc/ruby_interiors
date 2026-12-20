import dynamic from "next/dynamic";
import { GetStaticProps, InferGetStaticPropsType } from "next";
import Image from "next/image";
import Head from "next/head";
import useSWR from "swr";

import Hero from "@/components/hero/Hero";
import SectionHeader from "@/components/SectionHeader";
import ArticleCard from "@/components/blog/ArticleCard";
import TestimonialsSection from "@/components/testimonial/TestimonialsSection";
import { clients } from "@/utils/imageUtils";
import Requests from "@/utils/Requests";
import { strapiFetcher } from "@/utils/strapi";
import type { Article, StrapiList } from "@/types/strapi";

const ProductTypes = dynamic(() => import("../components/product/ProductTypes"));
const FeaturedProducts = dynamic(() => import("../components/product/FeaturedProducts"));
const Portfolio = dynamic(() => import("../components/portfolio/Portfolio"));

const HIGH_PRIORITY = { fetchpriority: "high" } as Record<string, string>;
const ARTICLE_COUNT = 3;

const CLIENT_NAMES = [
  "Design Forty",
  "Kenya Orient Insurance Limited",
  "b-arcade",
  "Optiven Group",
  "The National Treasury",
];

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

        <Portfolio />

        <TestimonialsSection />

        {/* Client logos */}
        <section aria-labelledby="clients-title" className="container flex flex-col gap-8">
          <SectionHeader
            id="clients-title"
            title="Clients We've Worked With"
            lead="Trusted by Kenyan property developers, corporate offices, institutions and design studios."
          />
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {clients.map((logo, idx) => (
              <li
                key={CLIENT_NAMES[idx] ?? idx}
                className="flex h-28 items-center justify-center rounded-lg border border-gray-200 bg-white p-5"
              >
                <Image
                  src={logo}
                  alt={CLIENT_NAMES[idx] ?? "Client logo"}
                  className="max-h-full w-auto object-contain"
                  sizes="200px"
                />
              </li>
            ))}
          </ul>
        </section>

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

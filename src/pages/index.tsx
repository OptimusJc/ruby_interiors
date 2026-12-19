import dynamic from "next/dynamic";
import { GetStaticProps, InferGetStaticPropsType } from "next";
import Image from "next/image";
import Link from "next/link";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

import { productServices, clients } from "../utils/imageUtils";

// component imports
const Hero = dynamic(() => import("../components/hero/Hero"));
const Testimonial = dynamic(
  () => import("../components/testimonial/Testimonial"),
);
const Blog = dynamic(() => import("../components/blog/Blog"));
const Portfolio = dynamic(() => import("../components/portfolio/Portfolio"));
const Product = dynamic(() => import("../components/product/Product"));

import { Suspense } from "react";
import { Service, Testimony } from "../utils/PropTypes";
import testimonies from "../components/testimonial/reviews.json";
import Loading from "@/components/loading/Loading";
import fetchBlogs from "@/utils/fetchBlogs";
import useSWR from "swr";
import Head from "next/head";
import {
  RESPONSIVE_CONFIG_TESTIMONIALS,
  RESPONSIVE_CONFIG_2,
} from "@/utils/utilFunctions";

type HeroPropType = {
  heroBackgroundImage: string;
  heroImage: string;
};

export const getStaticProps = (async () => {
  return {
    props: {
      heroBackgroundImage: "/desktop_hero.webp",
      heroImage: "/new-hero-image.jpeg",
    },
  };
}) satisfies GetStaticProps<HeroPropType>;

const Home = ({
  heroBackgroundImage,
  heroImage,
}: InferGetStaticPropsType<typeof getStaticProps>) => {
  const { data: blogs, error } = useSWR("/", fetchBlogs, {
    fallbackData: [],
  });

  return (
    <>
      <Head>
        <link
          fetchPriority="high"
          rel="preload"
          href={heroBackgroundImage}
          as="image"
        />
        <link fetchPriority="high" rel="preload" href={heroImage} as="image" />
      </Head>
      <main>
        {/* hero section */}
        <Hero heroBackgroundImage={heroBackgroundImage} heroImage={heroImage} />
        {/* intro section */}
        <div className="pt-12">
          <div className="container">
            <div className="intro md:flex md:justify-center">
              <p className="text-lg font-semibold py-10 italic  border-y-2 text-center md:w-72 md:text-base lg:text-xl lg:w-96">
                Ruby Interiors offers high-quality, beautiful, and affordable
                decor options for your home. We believe that every home deserves
                to have a facelift.
              </p>
            </div>
          </div>
        </div>
        {/* products and services section */}
        <div className="text-center py-12">
          <div className="container">
            <h3 className="font-bold text-4xl pb-6 lg:text-5xl">
              Products & Services
            </h3>

            <div className="md:flex md:flex-wrap md:justify-around">
              {/* card  */}
              {productServices.map((service: Service) => (
                <Product
                  key={service.title}
                  href={service.href}
                  url={service.url}
                  description={service.description}
                  title={service.title}
                />
              ))}
            </div>
          </div>
        </div>
        {/* portfolio section */}
        <div className="relative w-full flex items-center justify-center py-12">
          <Image
            src={heroBackgroundImage}
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 1280px, 1920px"
            className="object-cover z-0"
            alt="Hero Background Image"
            fill
            priority
          />

          <div className="absolute inset-0 bg-black bg-opacity-20 z-10"></div>
          <div className="relative z-10 container">
            <div className="">
              <h3 className="font-bold text-4xl pb-6 lg:text-5xl text-center">
                Portfolio
              </h3>
              <Portfolio />
            </div>
          </div>
        </div>
        {/* happy clients section */}

        <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto px-4">
            {/* Section Header */}
            <div className="text-center mb-12">
              <div
                className="inline-flex items-center justify-center w-16 h-16 
                      bg-gradient-to-br from-maroon-500 to-red-700 
                      rounded-full mb-6 shadow-lg"
              >
                <svg
                  className="w-8 h-8 text-gray-50"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2L13.09 8.26L22 9L13.09 15.74L12 22L10.91 15.74L2 9L10.91 8.26L12 2Z" />
                </svg>
              </div>

              <h2 className="text-4xl font-bold text-gray-900 mb-4 lg:text-5xl">
                Happy <span className="text-red-700">Clients</span>
              </h2>

              <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
                Don't just take our word for it. Here's what our satisfied
                customers have to say about their experience with us.
              </p>

              {/* Decorative Line */}
              <div className="mt-8 flex justify-center">
                <div className="w-24 h-1 bg-gradient-to-r from-maroon-400 to-maroon-600 rounded-full" />
              </div>
            </div>

            {/* Testimonials Carousel */}
            <div className="relative bg-gray-100">
              <Carousel
                swipeable={true}
                draggable={true}
                showDots={true}
                responsive={RESPONSIVE_CONFIG_TESTIMONIALS}
                ssr={true}
                deviceType="desktop"
                infinite={true}
                autoPlay={true}
                autoPlaySpeed={5000}
                keyBoardControl={true}
                customTransition="transform 600ms ease-in-out"
                transitionDuration={600}
                containerClass="testimonial-carousel-container"
                removeArrowOnDeviceType={["tablet", "mobile"]}
                dotListClass="custom-testimonial-dots !mt-8"
                itemClass="testimonial-item h-full"
                sliderClass="h-full"
                arrows={true}
                renderArrowsWhenDisabled={false}
                customLeftArrow={
                  <button
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4
                           bg-gray-200/30 shadow-lg rounded-full p-4 z-10
                           hover:bg-red-700/10 hover:shadow-xl
                           transition-all duration-300 group border border-gray-300"
                  >
                    <svg
                      className="w-5 h-5 text-gray-600 group-hover:text-red-700 
                           transition-colors duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>
                }
                customRightArrow={
                  <button
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4
                           bg-gray-200/30 shadow-lg rounded-full p-4 z-10
                           hover:bg-red-700/10 hover:shadow-xl
                           transition-all duration-300 group border border-gray-300"
                  >
                    <svg
                      className="w-5 h-5 text-gray-600 group-hover:text-red-700 
                           transition-colors duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                }
              >
                {testimonies &&
                  testimonies?.result.reviews.map((testimony: Testimony) => {
                    return (
                      <Testimonial
                        key={testimony.author_name}
                        text={testimony.text}
                        author_name={testimony.author_name}
                        rating={testimony.rating}
                      />
                    );
                  })}
              </Carousel>
            </div>
          </div>
        </section>

        {/* client brands section */}
        <div className="bg-maroon-200 py-12">
          <div className="container">
            <div className="text-center">
              <h3 className="font-bold text-4xl pb-6 lg:text-5xl">
                Our Clients
              </h3>

              <div className="flex flex-col justify-evenly items-center h-96 md:flex-row md:h-32">
                {clients.map((client, idx) => (
                  <Image
                    key={idx}
                    src={client}
                    className="w-40 h-auto md:w-32 lg:w-44 xl:w-48"
                    alt="optiven logo"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* blog section */}
        <div className="py-12">
          <div className="container">
            <div>
              <h3 className="font-bold text-4xl pb-6 lg:text-5xl">Our Blogs</h3>
              <Link
                href="blogs"
                className="capitalize text-maroon-500 border-b-2 border-maroon-500"
              >
                View all blogs
              </Link>

              <div className="mt-6">
                {error ? (
                  <div className="text-maroon-500 text-lg font-semibold text-center">
                    Error loading blogs.
                  </div>
                ) : (
                  <Carousel
                    swipeable={true}
                    draggable={false}
                    showDots={true}
                    responsive={RESPONSIVE_CONFIG_2}
                    ssr
                    deviceType="desktop"
                    infinite={true}
                    autoPlay={false}
                    autoPlaySpeed={1000}
                    keyBoardControl={true}
                    customTransition="all .5"
                    transitionDuration={500}
                    containerClass="carousel-container"
                    removeArrowOnDeviceType={["tablet", "mobile"]}
                    dotListClass="custom-dot-list-style"
                    itemClass="carousel-item-padding-40-px"
                  >
                    {blogs.map((blog: any) => (
                      <div key={blog.id}>
                        <Suspense fallback={<Loading content="blogs" />}>
                          <Blog
                            title={blog.title}
                            id={blog.id}
                            description={blog.description}
                            url={blog.image.data.attributes.url}
                          />
                        </Suspense>
                      </div>
                    ))}
                  </Carousel>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Home;

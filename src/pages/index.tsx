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
import { PortfolioType, Service, Testimony } from "../utils/PropTypes";
import testimonies from "../components/testimonial/reviews.json";
import Loading from "@/components/loading/Loading";
import Requests from "@/utils/Requests";
import fetchBlogs from "@/utils/fetchBlogs";
import useSWR from "swr";
import Head from "next/head";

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

const responsive = {
  superLargeDesktop: {
    // the naming can be any, depends on you.
    breakpoint: { max: 4000, min: 3000 },
    items: 5,
    slidesToSlide: 3, // optional, default to 1.
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 3,
    slidesToSlide: 3, // optional, default to 1.
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2,
    slidesToSlide: 2, // optional, default to 1.
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
    slidesToSlide: 1, // optional, default to 1.
  },
};

const Home = ({
  heroBackgroundImage,
  heroImage,
}: InferGetStaticPropsType<typeof getStaticProps>) => {
  const { data: blogs, isLoading, error } = useSWR("/", fetchBlogs);

  if (isLoading) return;
  if (error)
    return (
      <div className="text-maroon-500 text-lg font-semibold text-center">
        "Error Loading Blogs!"
      </div>
    );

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
              <p className="text-lg font-semibold py-10 italic  border-y-2 text-center md:w-72 md:text-base lg:text-lg lg:w-80">
                Ruby Interiors offers high-quality, beautiful, and affordable
                decor options for your home. We believe that every home deserves
                to have a facelift.
              </p>
            </div>
          </div>
        </div>
        {/* products and services section */}
        <div className="text-center pt-12">
          <div className="container">
            <h3 className="font-bold text-2xl pb-6 lg:text-3xl">
              Products & Services
            </h3>

            <div className="md:flex md:flex-wrap md:justify-around">
              {/* card  */}
              {productServices.map((service: Service) => (
                <Product
                  key={service.title}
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
              <h3 className="font-bold text-2xl pb-6 lg:text-3xl text-center">
                Portfolio
              </h3>
              <Portfolio />
            </div>
          </div>
        </div>
        {/* happy clients section */}
        <div className="py-12">
          <div className="container text-center">
            <div>
              <h3 className="font-bold text-2xl pb-6 lg:text-3xl">
                Happy Clients
              </h3>
              <div className="bg-white-200">
                <Carousel
                  swipeable={true}
                  draggable={true}
                  showDots={true}
                  responsive={responsive}
                  ssr
                  infinite={true}
                  autoPlay={true}
                  autoPlaySpeed={4000}
                  keyBoardControl={true}
                  customTransition="all .5"
                  transitionDuration={600}
                  containerClass="carousel-container"
                  removeArrowOnDeviceType={["tablet", "mobile"]}
                  dotListClass="custom-dot-list-style"
                  itemClass="carousel-item-padding-40-px"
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
          </div>
        </div>
        {/* client brands section */}
        <div className="bg-maroon-200 py-12">
          <div className="container">
            <div className="text-center">
              <h3 className="font-bold text-2xl pb-6 lg:text-3xl">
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
              <h3 className="font-bold text-2xl pb-6 lg:text-3xl">Our Blogs</h3>
              <Link
                href="blogs"
                className="capitalize text-maroon-500 border-b-2 border-maroon-500"
              >
                View all blogs
              </Link>

              <div className="mt-6">
                <Carousel
                  swipeable={true}
                  draggable={false}
                  showDots={true}
                  responsive={responsive}
                  ssr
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
                  {blogs &&
                    blogs?.map((blog: any) => {
                      return (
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
                      );
                    })}
                </Carousel>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Home;

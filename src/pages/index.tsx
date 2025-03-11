import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

import {
  productServices,
  aside_hero_image,
  clients,
} from "../utils/imageUtils";

// component imports
const Testimonial = dynamic(
  () => import("../components/testimonial/Testimonial"),
);
const Blog = dynamic(() => import("../components/blog/Blog"));
const Portfolio = dynamic(
  () => import("../components/portfolio/Portfolio") as any,
);
const Product = dynamic(() => import("../components/product/Product"));
import heroImage from "../../public/desktop_hero.webp";

import { Suspense } from "react";
import { PortfolioType, Service, Testimony } from "../utils/PropTypes";
import testimonies from "../components/testimonial/reviews.json";
import Loading from "@/components/loading/Loading";
import Requests from "@/utils/Requests";
import fetchBlogs from "@/utils/fetchBlogs";
import useSWR from "swr";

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

const Home = () => {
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
      <main>
        {/* hero section */}
        <div className="relative w-full h-[70vh] flex items-center justify-center ">
          <Image
            src={heroImage}
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 1280px, 1920px"
            className="object-cover z-0"
            alt="Hero Background Image"
            fill
            priority
          />

          <div className="absolute inset-0 bg-black bg-opacity-10 z-10"></div>
          <div className="relative z-10 container">
            <div className="md:flex md:flex-row md:items-center md:justify-around md:px-10 md:py-14 xl:py-20">
              <div className="py-8 px-2">
                <h1 className="text-4xl font-bold lg:text-5xl">
                  Transform your space
                </h1>
                <p className="text-sm py-2 pb-8 md:w-4/6">
                  Our designs must inspire and elevate the hearts and minds of
                  all those who lay eyes on it
                </p>
                <Link
                  href="quotes"
                  className="font-medium capitalize rounded-sm p-4 text-sm md:p-3 lg:p-4 bg-maroon-500 text-white-100"
                >
                  Request Quote
                </Link>
              </div>
              <div className="py-6 md:w-full lg:max-w-lg xl:max-w-xl lg:py-auto">
                <Image
                  src={aside_hero_image}
                  width={400}
                  height={400}
                  className="lg:min-w-full"
                  alt="Hero aside image"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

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
        <div className="bg-[url('../../public/desktop_hero.webp')] bg-cover bg-no-repeat pt-12 text-center">
          <div className="container">
            <h3 className="font-bold text-2xl pb-6 lg:text-3xl">Portfolio</h3>
            <Portfolio />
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

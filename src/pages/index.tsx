import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import Carousel from "react-multi-carousel";

import design40 from "../../public/client_logos/design40.png";
import kenya_orient from "../../public/client_logos/kenya_orient.png";
import b_arcade from "../../public/client_logos/logo.png";
import optiven from "../../public/client_logos/optiven-group-logo.png";
import national_treasury from "../../public/client_logos/TNT_Logo_New_Compressed.png";
// client logos and background images
import aside_hero_image from "../../public/new-hero-image.jpeg";
import carpets from "../../public/products/Carpets-min.jpg";
import contact_paper from "../../public/products/Contact Papers-min.jpg";
import wall_murals from "../../public/products/Wall Murals-min.jpg";
import wallpapers from "../../public/products/Wallpapers-min.jpg";
import window_blinds from "../../public/products/Window Blinds (2)-min.jpg";
// products n services images
import window_films from "../../public/products/Window Films-min.jpg";

import "react-multi-carousel/lib/styles.css";

// component imports
const Testimonial = dynamic(
	() => import("../components/testimonial/Testimonial")
);
const Blog = dynamic(() => import("../components/blog/Blog"));
const Portfolio = dynamic(() => import("../components/portfolio/Portfolio"));
const Product = dynamic(() => import("../components/product/Product"));

import { Suspense } from "react";
import { PortfolioType, Testimony } from "../utils/PropTypes";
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
				<div className="bg-[url('../../public/desktop_hero.webp')] bg-cover bg-no-repeat">
					<div className="container">
						<div className="md:flex md:flex-row md:items-center md:justify-around md:px-10 md:py-14 xl:py-20">
							<div className="py-6 px-2">
								<h1 className="text-2xl font-bold lg:text-4xl">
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
							<Product
								url={window_blinds}
								description="One stop shop for vertical blinds, roller blinds and zebra
											blinds. Fabricated upon order to fit your window."
								title="Window Blinds"
							/>
							<Product
								url={window_films}
								description="We stick window films on window glass to offer privacy,
								reduce sun heat, light, glare and also to decorate the
								windows."
								title="Window Films"
							/>

							<Product
								url={wallpapers}
								description="We have modern design premium quality wallpapers with over
								200 different designs to choose from."
								title="Wallpapers"
							/>

							<Product
								url={wall_murals}
								description="We print 3D wallpapers or wall murals on order. You get
								unique and personalised wallpaper designs."
								title="Wall Murals"
							/>

							<Product
								url={carpets}
								description="We have a wide collection of superior quality Artificial
								grass, wall to wall carpets and carpet tiles ideal for
								home and office use."
								title="Carpets"
							/>

							<Product
								url={contact_paper}
								description="Self Adhesive waterproof contact papers for covering
								spaces like kitchen tops, bathrooms, table tops and more"
								title="Contact Paper"
							/>
						</div>
					</div>
				</div>

				{/* portfolio section */}
				<div className="bg-[url('../../public/desktop_hero.webp')] bg-cover bg-no-repeat pt-12 text-center">
					<div className="container">
						<h3 className="font-bold text-2xl pb-6 lg:text-3xl">Portfolio</h3>
						<div className="pb-12 md:flex md:flex-wrap md:justify-around">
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
								<Image
									src={optiven}
									className="w-40 h-auto md:w-32 lg:w-44 xl:w-48"
									alt="optiven logo"
								/>

								<Image
									src={kenya_orient}
									className="w-40 h-auto md:w-32 lg:w-44 xl:w-48"
									alt="kenya orient logo"
								/>
								<Image
									src={design40}
									className="w-40 h-auto md:w-32 lg:w-44 xl:w-48"
									alt="design40 logo"
								/>
								<Image
									src={national_treasury}
									className="w-40 h-auto md:w-32 lg:w-44 xl:w-48"
									alt="national treasury logo"
								/>
								<Image
									src={b_arcade}
									className="w-40 h-auto md:w-32 lg:w-44 xl:w-48"
									alt="b-arcade logo"
								/>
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

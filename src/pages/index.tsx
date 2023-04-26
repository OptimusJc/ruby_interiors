"use client";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel, { EmblaOptionsType } from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

// client logos and background images
import aside_hero_image from "../../public/new-hero-image.jpeg";
import kenya_orient from "../../public/client_logos/kenya_orient.png";
import b_arcade from "../../public/client_logos/logo.png";
import design40 from "../../public/client_logos/design40.png";
import national_treasury from "../../public/client_logos/TNT_Logo_New_Compressed.png";
import optiven from "../../public/client_logos/optiven-group-logo.png";

// products n services images
import window_films from "../../public/products/Window Films.jpg";
import window_blinds from "../../public/products/Window Blinds (2).jpg";
import carpets from "../../public/products/Carpets.jpg";
import wallpapers from "../../public/products/Wallpapers.jpg";
import wall_murals from "../../public/products/Wall Murals.jpg";
import contact_paper from "../../public/products/Contact Papers.jpg";

// component imports
import Testimonial from "../components/testimonial/Testimonial";
import Blog from "../components/blog/Blog";
import testimonies from "../components/testimonial/reviews.json";

import { Suspense, useEffect, useState } from "react";
import { Blogs, PortfolioType, Testimony } from "../utils/PropTypes";
import Portfolio from "../components/portfolio/Portfolio";
import Loading from "@/components/loading/Loading";
import Requests from "@/utils/Requests";

import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

const OPTIONS: EmblaOptionsType = {
	slidesToScroll: 2,
	containScroll: "trimSnaps",
};

const OPTIONS1: EmblaOptionsType = {
	// draggable: true,
	slidesToScroll: 2,
	containScroll: "trimSnaps",
	loop: true,
};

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

const Home: React.FC = () => {
	const [emblaRef] = useEmblaCarousel(OPTIONS, [Autoplay()]);
	const [emblaRef1] = useEmblaCarousel(OPTIONS);
	const [blogs, setBlogs] = useState<Blogs[]>([]);
	const [portfolios, setPortfolios] = useState<PortfolioType[]>([]);

	let finalBlogs = blogs?.filter((e) => e !== blogs[0]);

	if (!blogs.length) {
		<div>Loading blogs</div>;
	}

	const fetchBlogs = async () => {
		try {
			const res = await fetch("http://rubyinteriors.co.ke/wp-json/wp/v2/posts");
			const blogs = await res.json();
			setBlogs(blogs);
		} catch (error) {
			console.log(error);
		}
	};

	useEffect(() => {
		fetchBlogs();
	}, []);

	const fetchPortfolio = async () => {
		try {
			const res = await fetch(
				`${process.env.NEXT_PUBLIC_BASE_URL}${Requests.fetchPortfolio}`
			);
			const portfolios = await res.json();
			setPortfolios(portfolios.data.attributes.portfolioItem);
		} catch (error) {
			console.log(error);
		}
	};

	useEffect(() => {
		fetchPortfolio();
	}, []);

	return (
		<>
			<main>
				{/* hero section */}
				<div className="bg-[url('../../public/desktop_hero.jpg')] bg-cover bg-no-repeat">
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
									width={500}
									height={500}
									className="lg:min-w-full"
									alt="Hero aside image"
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
							<Link
								href="window-blinds"
								className="mt-6 md:w-52 lg:w-80 xl:w-96"
							>
								<div>
									{/* card head  */}
									<Image
										src={window_blinds}
										className="h-56 md:h-36 lg:h-64"
										alt="lorem"
									/>

									{/* card body */}
									<div className="my-4">
										<h4 className="font-medium text-xl text-maroon-500">
											Window Blinds
										</h4>
										<p className="text-sm py-3">
											One stop shop for vertical blinds, roller blinds and zebra
											blinds. Fabricated upon order to fit your window.
										</p>
									</div>
								</div>
							</Link>
							<Link
								href="window-films"
								className="mt-6 md:w-52 lg:w-80 xl:w-96"
							>
								<div>
									{/* card head  */}
									<Image
										src={window_films}
										className="h-56 md:h-36 lg:h-64"
										alt="lorem"
									/>

									{/* card body */}
									<div className="my-4">
										<h4 className="font-medium text-xl text-maroon-500">
											Window Films
										</h4>
										<p className="text-sm py-3">
											We stick window films on window glass to offer privacy,
											reduce sun heat, light, glare and also to decorate the
											windows.
										</p>
									</div>
								</div>
							</Link>
							<Link href="wallpapers" className="mt-6 md:w-52 lg:w-80 xl:w-96">
								<div>
									{/* card head  */}
									<Image
										src={wallpapers}
										className="h-56 md:h-36 lg:h-64"
										alt="lorem"
									/>

									{/* card body */}
									<div className="my-4">
										<h4 className="font-medium text-xl text-maroon-500">
											Wallpapers
										</h4>
										<p className="text-sm py-3">
											We have modern design premium quality wallpapers with over
											200 different designs to choose from.
										</p>
									</div>
								</div>
							</Link>
							<Link href="wall-murals" className="mt-6 md:w-52 lg:w-80 xl:w-96">
								<div>
									{/* card head  */}
									<Image
										src={wall_murals}
										className="h-56 md:h-36 lg:h-64"
										alt="lorem"
									/>

									{/* card body */}
									<div className="my-4">
										<h4 className="font-medium text-xl text-maroon-500">
											Wall Murals
										</h4>
										<p className="text-sm py-3">
											We print 3D wallpapers or wall murals on order. You get
											unique and personalised wallpaper designs.
										</p>
									</div>
								</div>
							</Link>
							<Link href="carpets" className="mt-6 md:w-52 lg:w-80 xl:w-96">
								<div>
									{/* card head  */}
									<Image
										src={carpets}
										className="h-56 md:h-36 lg:h-64"
										alt="lorem"
									/>

									{/* card body */}
									<div className="my-4">
										<h4 className="font-medium text-xl text-maroon-500">
											Carpets
										</h4>
										<p className="text-sm py-3">
											We have a wide collection of superior quality Artificial
											grass, wall to wall carpets and carpet tiles ideal for
											home and office use.
										</p>
									</div>
								</div>
							</Link>
							<Link
								href="contact-paper"
								className="mt-6 md:w-52 lg:w-80 xl:w-96"
							>
								<div>
									{/* card head  */}
									<Image
										src={contact_paper}
										className="h-56 md:h-36 lg:h-64"
										alt="lorem"
									/>

									{/* card body */}
									<div className="my-4">
										<h4 className="font-medium text-xl text-maroon-500">
											Contact Paper
										</h4>
										<p className="text-sm py-3">
											Self Adhesive waterproof contact papers for covering
											spaces like kitchen tops, bathrooms, table tops and more
										</p>
									</div>
								</div>
							</Link>
						</div>
					</div>
				</div>

				{/* portfolio section */}
				<div className="bg-[url('../../public/desktop_hero.jpg')] bg-cover bg-no-repeat pt-12 text-center">
					<div className="container">
						<h3 className="font-bold text-2xl pb-6 lg:text-3xl">Portfolio</h3>
						<div className="pb-12 md:flex md:flex-wrap md:justify-around">
							{/* overlay card */}

							{/* <Suspense fallback={<div>Loading portfolio images...</div>}> */}
							{portfolios?.map((portfolio) => {
								return (
									<Portfolio
										key={portfolio.id}
										name={portfolio.image.data?.attributes?.name}
										// url={`${process.env.NEXT_PUBLIC_BASE_URL}${portfolio.image.data.attributes.url}`}
										url={portfolio.image.data?.attributes?.url}
										description={portfolio.description}
										title={portfolio.title}
									/>
								);
							})}
							{/* </Suspense> */}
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

							<div className="embla bg-white-200 lg:max-w-7xl lg:mx-auto">
								<div className="embla__viewport overflow-hidden" ref={emblaRef}>
									<div className="embla__container flex items-center ">
										{testimonies &&
											testimonies.result.reviews.map((testimony: Testimony) => {
												return (
													<Testimonial
														key={testimony.author_name}
														text={testimony.text}
														author_name={testimony.author_name}
														rating={testimony.rating}
													/>
												);
											})}
									</div>
								</div>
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
									draggable={true}
									showDots={true}
									responsive={responsive}
									ssr={true} // means to render carousel on server-side.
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
									{finalBlogs &&
										finalBlogs?.map((blog) => {
											const par1 = "<p>";
											const par2 = "</p>";
											const hellip = "[&hellip;]";

											const parFiltered1 = blog.excerpt.rendered.replace(
												par1,
												""
											);
											const parFiltered2 = parFiltered1.replace(par2, "");
											const finalBlogExcerpt = parFiltered2.replace(hellip, "");
											return (
												<>
													<Suspense
														fallback={<Loading content="blogs" />}
														key={blog.id}
													>
														<Blog
															title={blog.title.rendered}
															id={blog.id}
															date={blog.date}
															excerpt={finalBlogExcerpt}
														/>
													</Suspense>
												</>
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

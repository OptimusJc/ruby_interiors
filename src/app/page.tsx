"use client";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel, { EmblaOptionsType } from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
// import styles from "./home.module.css";

// client logos and background images
import hero_image from "../../public/desktop_hero.jpg";
import aside_hero_image from "../../public/hero-image.jpeg";
import kenya_orient from "../../public/client_logos/kenya_orient.png";
import b_arcade from "../../public/client_logos/logo.png";
import design40 from "../../public/client_logos/design40.png";
import national_treasury from "../../public/client_logos/TNT_Logo_New_Compressed.png";
import optiven from "../../public/client_logos/optiven-group-logo.png";

// portfolio images
import p_kenya_orient from "../../public/portfolio/Kenya Orient.jpg";
import p_b_arcade from "../../public/portfolio/B-Arcade.jpg";
import p_design40 from "../../public/portfolio/PSX_20220328_100349.jpg";
import p_national_treasury from "../../public/portfolio/Treasury.jpg";
import p_optiven from "../../public/portfolio/Optiven.jpg";
import p_top_marine from "../../public/portfolio/Top Marine.jpg";

// products n services images
import window_films from "../../public/products/Window Films.jpg";
import window_blinds from "../../public/products/Window Blinds (2).jpg";
import carpets from "../../public/products/Carpets.jpg";
import wallpapers from "../../public/products/Wallpapers.jpg";
import wall_murals from "../../public/products/Wall Murals.jpg";
import contact_paper from "../../public/products/Contact Papers.jpg";

// component imports
import Testimonial from "./components/testimonial/Testimonial";
import Blog from "./components/blog/Blog";
import testimonies from "./components/testimonial/testimony.json";

import { Suspense, useEffect, useState } from "react";
import { Blogs } from "./utils/PropTypes";
import { FloatingWhatsApp } from "react-floating-whatsapp";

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

const Home: React.FC = () => {
	const [emblaRef] = useEmblaCarousel(OPTIONS, [Autoplay()]);
	const [emblaRef1] = useEmblaCarousel(OPTIONS1);
	const [blogs, setBlogs] = useState<Blogs[]>([]);

	let finalBlogs = blogs?.filter((e) => e !== blogs[0]);

	// if (!blogs.length) {
	// 	<div>Loading blogs</div>;
	// }

	// const fetchBlogs = async () => {
	// 	try {
	// 		const res = await fetch("http://rubyinteriors.co.ke/wp-json/wp/v2/posts");
	// 		const blogs = await res.json();
	// 		setBlogs(blogs);
	// 	} catch (error) {
	// 		console.log(error);
	// 	}
	// };
	// useEffect(() => {
	// 	fetchBlogs();
	// }, []);

	return (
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
								Our designs must inspire and elevate the hearts and minds of all
								those who lay eyes on it
							</p>
							<Link
								href="quotes"
								className="font-medium capitalize rounded-sm p-4 text-sm md:p-3 lg:p-4 bg-maroon-500 text-white-100"
							>
								Request Quote
							</Link>
						</div>
						<div className="py-6 md:w-full lg:w-auto lg:py-auto">
							<Image
								src={aside_hero_image}
								width={500}
								height={500}
								alt="Wallpaper Image"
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
						<Link href="window-blinds" className="mt-6 md:w-52 lg:w-80 xl:w-96">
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
						<Link href="window-films" className="mt-6 md:w-52 lg:w-80 xl:w-96">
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
										grass, wall to wall carpets and carpet tiles ideal for home
										and office use.
									</p>
								</div>
							</div>
						</Link>
						<Link href="contact-paper" className="mt-6 md:w-52 lg:w-80 xl:w-96">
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
										Self Adhesive waterproof contact papers for covering spaces
										like kitchen tops, bathrooms, table tops and more
									</p>
								</div>
							</div>
						</Link>
					</div>
				</div>
			</div>
			<div>
				<FloatingWhatsApp
					phoneNumber="+254 797 982 789"
					accountName="Ruby Interiors"
				/>
			</div>
			{/* portfolio section */}
			<div className="bg-[url('../../public/desktop_hero.jpg')] bg-cover bg-no-repeat pt-12 text-center">
				<div className="container">
					<h3 className="font-bold text-2xl pb-6 lg:text-3xl">Portfolio</h3>
					<div className="pb-12 md:flex md:flex-wrap md:justify-around">
						{/* overlay card */}
						<div className="relative flex justify-center items-center my-4 md:w-56 lg:w-80 xl:w-96 md:text-xs lg:text-sm">
							{/* card head  */}
							<span className="absolute top-0 right-0 left-0 bottom-0 bg-black-100 opacity-50"></span>
							<Image
								src={p_optiven}
								className="h-56 md:h-36 lg:h-64"
								alt="optiven portfolio image"
							/>

							{/* card body */}
							<div className="absolute text-center w-64 text-white-100 md:w-56 xl:w-64">
								<h4 className="font-bold text-base xl:text-xl">
									Optiven Limited
								</h4>
								<p className="text-sm py-3">
									installed roller blinds at their offices at absa plaza
								</p>
							</div>
						</div>
						<div className="relative flex justify-center items-center my-4 md:w-56 lg:w-80 xl:w-96 md:text-xs lg:text-sm">
							{/* card head  */}
							<span className="absolute top-0 right-0 left-0 bottom-0 bg-black-100 opacity-50"></span>
							<Image
								src={p_national_treasury}
								className="h-56 md:h-36 lg:h-64"
								alt="lorem"
							/>

							{/* card body */}
							<div className="absolute text-center w-64 text-white-100 md:w-56 xl:w-64">
								<h4 className="font-bold text-base xl:text-xl">
									National Treasury of Kenya
								</h4>
								<p className="text-sm py-3">installed roller blinds</p>
							</div>
						</div>
						<div className="relative flex justify-center items-center my-4 md:w-56 lg:w-80 xl:w-96 md:text-xs lg:text-sm">
							{/* card head  */}
							<span className="absolute top-0 right-0 left-0 bottom-0 bg-black-100 opacity-50"></span>
							<Image
								src={p_top_marine}
								className="h-56 md:h-36 lg:h-64"
								alt="lorem"
							/>

							{/* card body */}
							<div className="absolute text-center w-64 text-white-100 md:w-56 xl:w-64">
								<h4 className="font-bold text-base xl:text-xl">Top Marine</h4>
								<p className="text-sm py-3">
									installed vertical blinds and wallpapers
								</p>
							</div>
						</div>
						<div className="relative flex justify-center items-center my-4 md:w-56 lg:w-80 xl:w-96 md:text-xs lg:text-sm">
							{/* card head  */}
							<span className="absolute top-0 right-0 left-0 bottom-0 bg-black-100 opacity-50"></span>
							<Image src={p_kenya_orient} alt="lorem" />

							{/* card body */}
							<div className="absolute text-center w-64 text-white-100 md:w-56 xl:w-64">
								<h4 className="font-bold text-base xl:text-xl">
									Kenya Orient Limited
								</h4>
								<p className="text-sm py-3">installed vertical blinds</p>
							</div>
						</div>
						<div className="relative flex justify-center items-center my-4 md:w-56 lg:w-80 xl:w-96 md:text-xs lg:text-sm">
							{/* card head  */}
							<span className="absolute top-0 right-0 left-0 bottom-0 bg-black-100 opacity-50"></span>
							<Image src={p_design40} alt="lorem" />

							{/* card body */}
							<div className="absolute text-center w-64 text-white-100 md:w-56 xl:w-64">
								<h4 className="font-bold text-base xl:text-xl">
									Vogue Capital Limited
								</h4>
								<p className="text-sm py-3">installed sheer roller blinds</p>
							</div>
						</div>
						<div className="relative flex justify-center items-center my-4 md:w-56 lg:w-80 xl:w-96 md:text-xs lg:text-sm">
							{/* card head  */}
							<span className="absolute top-0 right-0 left-0 bottom-0 bg-black-100 opacity-50"></span>
							<Image src={p_b_arcade} alt="lorem" />

							{/* card body */}
							<div className="absolute text-center w-64 text-white-100 md:w-56 xl:w-64">
								<h4 className="font-bold text-base xl:text-xl">B-Arcade</h4>
								<p className="text-sm py-3">installed sunscreen blinds</p>
							</div>
						</div>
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
										testimonies.map((testimony) => {
											return (
												<Testimonial
													key={testimony.id}
													content={testimony.content}
													author={testimony.author}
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
						<h3 className="font-bold text-2xl pb-6 lg:text-3xl">Our Clients</h3>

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
							<div className="embla overflow-hidden" ref={emblaRef1}>
								<div className="embla__container flex">
									<Suspense fallback={<div>Loadig blogs...</div>}>
										{/* {finalBlogs?.map((blog) => {
										return (
											<div key={blog.id}>
													<Blog
														key={blog.id}
														title={blog.title.rendered}
														// rendered={blog.title.rendered}
														date={blog.date}
														excerpt={blog.excerpt.rendered}
													/>
													</div>
													);
												})} */}
									</Suspense>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</main>
	);
};

export default Home;

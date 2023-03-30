"use client";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";

import styles from "./home.module.css";
import Button from "./components/button/Button";
import hero_image from "../../public/desktop_hero.jpg";
import image1 from "../../public/wallpaper.jpg";
import kenya_orient from "../../public/client_logos/kenya_orient.png";
import b_arcade from "../../public/client_logos/logo.png";
import design40 from "../../public/client_logos/design40.png";
import national_treasury from "../../public/client_logos/TNT_Logo_New_Compressed.png";
import optiven from "../../public/client_logos/optiven-group-logo.png";
import Testimonial from "./components/testimonial/Testimonial";
import Blog from "./components/blog/Blog";

export default function Home() {
	const [emblaRef] = useEmblaCarousel();
	const [emblaRef1] = useEmblaCarousel();

	return (
		<main>
			{/* hero section */}
			<div className="bg-[url('../../public/desktop_hero.jpg')] bg-cover bg-no-repeat">
				<div className="container">
					<div
						className={[
							styles.hero_section,
							"md:flex md:flex-row md:items-center md:justify-around md:px-10 xl:py-20",
						].join(" ")}
					>
						<div className={[styles.heroText, "py-6 px-2"].join(" ")}>
							<h1 className="text-2xl font-bold lg:text-4xl">
								Transform your home
							</h1>
							<p className="text-sm py-2 pb-8 md:w-4/6">
								Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt
								culpa distinctio reiciendis pariatur molestiae eaque harum.
							</p>
							<Link
								href="quotes"
								className="font-medium capitalize rounded-sm p-3 md:p-2 text-sm bg-maroon-500 text-white-100"
							>
								Request Quote
							</Link>
						</div>
						<div className={[styles.hero_image, "py-6 lg:py-auto"].join(" ")}>
							<Image src={image1} alt="Wallpaper Image" />
						</div>
					</div>
				</div>
			</div>
			{/* intro section */}
			<div className="pt-12">
				<div className="container">
					<div className="intro md:flex md:justify-center">
						<p className="text-lg font-semibold py-10 italic text-center md:w-72 border-y-2 lg:w-80">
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

					<div
						className={[
							"md:flex md:flex-wrap md:justify-around",
							styles.cards,
						].join(" ")}
					>
						{/* card  */}
						<Link href="window-blinds" className="mt-6 md:w-52 lg:w-80 xl:w-96">
							<div>
								{/* card head  */}
								<Image src={hero_image} alt="lorem" />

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
								<Image src={hero_image} alt="lorem" />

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
								<Image src={hero_image} alt="lorem" />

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
								<Image src={hero_image} alt="lorem" />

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
								<Image src={hero_image} alt="lorem" />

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
								<Image src={hero_image} alt="lorem" />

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
			{/* portfolio section */}
			<div className="bg-[url('../../public/desktop_hero.jpg')] bg-cover bg-no-repeat pt-12 text-center">
				<div className="container">
					<h3 className="font-bold text-2xl pb-6 lg:text-3xl">Portfolio</h3>
					<div className="pb-12 md:flex md:flex-wrap md:justify-around">
						{/* overlay card */}
						<div className="relative flex justify-center items-center my-4 md:w-56 lg:w-80 xl:w-96">
							{/* card head  */}
							<span className="absolute top-0 right-0 left-0 bottom-0 bg-black-100 opacity-50"></span>
							<Image src={hero_image} alt="lorem" />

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
						<div className="relative flex justify-center items-center my-4 md:w-56 lg:w-80 xl:w-96">
							{/* card head  */}
							<span className="absolute top-0 right-0 left-0 bottom-0 bg-black-100 opacity-50"></span>
							<Image src={hero_image} alt="lorem" />

							{/* card body */}
							<div className="absolute text-center w-64 text-white-100 md:w-56 xl:w-64">
								<h4 className="font-bold text-base xl:text-xl">
									National Treasury of Kenya
								</h4>
								<p className="text-sm py-3">installed roller blinds</p>
							</div>
						</div>
						<div className="relative flex justify-center items-center my-4 md:w-56 lg:w-80 xl:w-96">
							{/* card head  */}
							<span className="absolute top-0 right-0 left-0 bottom-0 bg-black-100 opacity-50"></span>
							<Image src={hero_image} alt="lorem" />

							{/* card body */}
							<div className="absolute text-center w-64 text-white-100 md:w-56 xl:w-64">
								<h4 className="font-bold text-base xl:text-xl">Top Marine</h4>
								<p className="text-sm py-3">
									installed vertical blinds and wallpapers
								</p>
							</div>
						</div>
						<div className="relative flex justify-center items-center my-4 md:w-56 lg:w-80 xl:w-96">
							{/* card head  */}
							<span className="absolute top-0 right-0 left-0 bottom-0 bg-black-100 opacity-50"></span>
							<Image src={hero_image} alt="lorem" />

							{/* card body */}
							<div className="absolute text-center w-64 text-white-100 md:w-56 xl:w-64">
								<h4 className="font-bold text-base xl:text-xl">
									Kenya Orient Limited
								</h4>
								<p className="text-sm py-3">installed vertical blinds</p>
							</div>
						</div>
						<div className="relative flex justify-center items-center my-4 md:w-56 lg:w-80 xl:w-96">
							{/* card head  */}
							<span className="absolute top-0 right-0 left-0 bottom-0 bg-black-100 opacity-50"></span>
							<Image src={hero_image} alt="lorem" />

							{/* card body */}
							<div className="absolute text-center w-64 text-white-100 md:w-56 xl:w-64">
								<h4 className="font-bold text-base xl:text-xl">
									Vogue Capital Limited
								</h4>
								<p className="text-sm py-3">installed sheer roller blinds</p>
							</div>
						</div>
						<div className="relative flex justify-center items-center my-4 md:w-56 lg:w-80 xl:w-96">
							{/* card head  */}
							<span className="absolute top-0 right-0 left-0 bottom-0 bg-black-100 opacity-50"></span>
							<Image src={hero_image} alt="lorem" />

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

						<div className="bg-white-200 lg:max-w-4xl lg:mx-auto xl:max-w-5xl">
							<div className="embla overflow-hidden" ref={emblaRef}>
								<div className="embla__container flex">
									<div className="embla__slide min-w-0 flex-grow-0 flex-shrink-0 basis-11/12 mr-4 md:mr-7 lg:mr-1 md:basis-7/12">
										<Testimonial
											content="The best services with expert installation service. A woow experience"
											author="Nyara Matei, Public Relationship"
										/>
									</div>
									<div className="embla__slide min-w-0 flex-grow-0 flex-shrink-0 basis-11/12 mr-4 md:mr-7 lg:mr-1 md:basis-7/12">
										<Testimonial
											content="Thank you for the quick response on my short notice request. The work done was impeccable and I would definitely recommend you guys"
											author="Stella Bosire, Former CEO, Kenya Medical Association"
										/>
									</div>
									<div className="embla__slide min-w-0 flex-grow-0 flex-shrink-0 basis-11/12 mr-4 md:mr-7 lg:mr-1 md:basis-7/12">
										<Testimonial
											content="I loved the wallpaper it was delivered on time, good quality too and response was quickly I'll want to shop more from you guys you are genuine and your wallpapers are amazing they are just exactly as the pictures. Thumbs up. I'll recommend anyone to buy from bespoke wallcovering I am a happy client"
											author="Janet Gesare, Homeowner"
										/>
									</div>
									<div className="embla__slide min-w-0 flex-grow-0 flex-shrink-0 basis-11/12 mr-4 md:mr-7 lg:mr-1 md:basis-7/12">
										<Testimonial
											content="Your wallpapers are so heavenly... You are the best and I always appreciate it working with you guys. Thank you @bespoke wallcovering"
											author="Muthoni Mumbi"
										/>
									</div>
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
							href="#"
							className="capitalize text-maroon-500 border-b-2 border-maroon-500"
						>
							View all blogs
						</Link>

						<div className="mt-6">
							<div className="embla overflow-hidden" ref={emblaRef1}>
								<div className="embla__container flex">
									<div className="embla__slide min-w-0 flex-grow-0 flex-shrink-0 basis-11/12 mr-4 md:mr-7 lg:mr-6 md:basis-7/12 lg:basis-5/12 xl:basis-4/12">
										<Blog />
									</div>

									<div className="embla__slide min-w-0 flex-grow-0 flex-shrink-0 basis-11/12 mr-4 md:mr-7 lg:mr-6 md:basis-7/12 lg:basis-5/12 xl:basis-4/12">
										<Blog />
									</div>

									<div className="embla__slide min-w-0 flex-grow-0 flex-shrink-0 basis-11/12 mr-4 md:mr-7 lg:mr-6 md:basis-7/12 lg:basis-5/12 xl:basis-4/12">
										<Blog />
									</div>

									<div className="embla__slide min-w-0 flex-grow-0 flex-shrink-0 basis-11/12 mr-4 md:mr-7 lg:mr-6 md:basis75/1 lg:basis-5/12 xl:basis-4/122">
										<Blog />
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</main>
	);
}

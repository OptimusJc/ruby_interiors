import Image from "next/image";
import Link from "next/link";

import styles from "./home.module.css";
import Button from "./components/button/Button";
import hero_image from "../../public/desktop_hero.jpg";
import image1 from "../../public/wallpaper.jpg";

export default function Home() {
	return (
		<main>
			<div className={styles.hero}>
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
							<Button
								url="quotes"
								title="Request Quote"
								className="text-sm bg-maroon-500 text-white-100"
							/>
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
					<h3 className="font-bold text-2xl pb-6">Products & Services</h3>

					<div
						className={[
							"md:flex md:flex-wrap md:justify-around",
							styles.cards,
						].join(" ")}
					>
						{/* card  */}
						<Link href="window-blinds" className="mt-6 md:w-52 lg:w-80">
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
						<Link href="window-films" className="mt-6 md:w-52 lg:w-80">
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
						<Link href="wallpapers" className="mt-6 md:w-52 lg:w-80">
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
						<Link href="wall-murals" className="mt-6 md:w-52 lg:w-80">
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
						<Link href="carpets" className="mt-6 md:w-52 lg:w-80">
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
						<Link href="contact-paper" className="mt-6 md:w-52 lg:w-80">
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
		</main>
	);
}

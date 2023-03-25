import Image from "next/image";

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

			<div className="my-4">
				<div className="intro  md:flex md:justify-center">
					<p className="text-lg font-semibold py-10 italic text-center md:w-72 border-y-2 lg:w-80">
						Ruby Interiors offers high-quality, beautiful, and affordable decor
						options for your home. We believe that every home deserves to have a
						facelift.
					</p>
				</div>
			</div>
		</main>
	);
}

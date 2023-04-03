"use  client";
import Link from "next/link";
import Image from "next/image";
import image from "../../../public/desktop_hero.jpg";
import Gallery from "../components/gallery/Gallery";
import { EmblaOptionsType } from "embla-carousel-react";

import axios from "../utils/Axios";
import Requests from "../utils/Requests";

const OPTIONS: EmblaOptionsType = {};
const SLIDE_COUNT = 7;
const SLIDES = Array(SLIDE_COUNT).keys();

const WindowFilms = () => {
	const fetchData = () => {
		axios.get(Requests.fetchProducts).then((res) => console.log(res.data));
	};

	fetchData();

	return (
		<div>
			<div className="container text-sm">
				<div>
					<ul className="flex flex-wrap justify-evenly h-24 mt-2 lg:justify-start">
						<li>
							<Link
								href="#"
								className="px-4 py-1 border-r-2 bg-maroon-200 lg:px-6 lg:py-2"
							>
								Frosted Films
							</Link>
						</li>
						<li>
							<Link href="#" className="px-4 py-1 border-r-2 lg:px-6 lg:py-2">
								Partial Privacy
							</Link>
						</li>
						<li>
							<Link href="#" className="px-4 py-1 border-r-2 lg:px-6 lg:py-2">
								Solar Protection
							</Link>
						</li>
						<li>
							<Link href="#" className="px-4 py-1 lg:px-6 lg:py-2">
								Blackout Protection
							</Link>
						</li>
					</ul>

					<div className="my-4 lg:flex lg:justify-between xl:justify-center xl:items-center">
						<Image
							src={image}
							alt="image"
							className="py-5 lg:py-0 lg:mr-12 xl:max-w-3xl"
						/>

						<div className="lg:max-w-xl xl:max-w-2xl">
							<p>
								These are peel and stick PVC vinyl which you stick on the glass.
								They have sandblasted of frosted surface. Once stuck on the
								glass they blur visibility. Depending on the opacity of the
								frosting, you may see a silhouette and on others you may not.
							</p>

							<h3 className="font-bold text-xl py-2">
								Functions of Frosted Films
							</h3>
							<p>
								The main function of the frosted film is to block visibility
								while letting through the desired amount of light. The are ideal
								for office partitions where your want to shield the employees
								from distractions . You as well get privacy in your premise and
								protection from prying eyes.At home they are ideal for areas
								where you don’t want to use curtains. For example kitchen or
								bathroom windows. You can choose plain frosted film if you like
								to keep your space design simple. We also have a collection of
								patterned designs for that vibrant and engaging outcome. For
								glass doors, you can install a stripe of window film to clearly
								mark it. This helps you avoid injuries which would be caused if
								people missed to see the clear glass door and end up hitting it
								head first. We also do customized patterns by either printing of
								cutting out. Such unique design helps in brand recognition. You
								can engage a graphic designer to create a unique design to be
								associated with your brand. All these window films act as
								anti-shatter. When a glass breaks, the films holds the glass
								pieces together. This helps prevents injuries from the scattered
								glass pieces. We also have clear anti-shatter films which comes
								in different thickness.
							</p>
						</div>
					</div>

					{/* gallery section */}

					<div>
						<div>{/* <Gallery slides={SLIDES} options={OPTIONS} /> */}</div>

						<div className="pb-12 pt-6 flex flex-col justify-between lg:items-end">
							{/* amount */}
							<div className="font-bold flex justify-between my-4">
								<p className="mr-12">Amount/Meter</p>
								<p className="text-2xl">
									<span>ksh</span>1000.00
								</p>
							</div>
							{/* counter and button */}
							<div className="flex justify-between items-center">
								<div className="font-bold lg:mr-12">
									<button className="rounded-2xl p-5 shadow-lg shadow-maroon-200">
										-
									</button>
									<span className="p-4">1</span>
									<button className="rounded-2xl p-5 shadow-lg shadow-maroon-200">
										+
									</button>
								</div>
								<Link
									className="bg-maroon-500 text-white-100 rounded flex items-center justify-center px-6 py-4"
									href="#"
								>
									Buy Now
								</Link>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default WindowFilms;

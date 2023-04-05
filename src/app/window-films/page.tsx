"use client";
import Link from "next/link";
import Image from "next/image";
import image from "../../../public/desktop_hero.jpg";
import Gallery from "../components/gallery/Gallery";
import { EmblaOptionsType } from "embla-carousel-react";
import { useEffect, useState } from "react";

import axios from "../utils/Axios";
import Requests from "../utils/Requests";
import SlideShow from "../components/gallery/SlideShow";

const OPTIONS: EmblaOptionsType = {};
const SLIDE_COUNT = 6;
const SLIDES = Array.from(Array(SLIDE_COUNT).keys());

interface Product {
	id: number;
	productPrice: number;
	productDescription: string;
	productTitle: string;
}

const WindowFilms: React.FC = () => {
	const [products, setProducts] = useState<Product[]>([]);

	const fetchData = async () => {
		const res = await axios.get(Requests.fetchProducts);
		const data = await res.data.data[0].attributes.productComponent;

		setProducts(data);
	};

	useEffect(() => {
		fetchData();
	}, []);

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
						{/* <SlideShow embla_ref={emblaMainRef} slides={slides} /> */}

						<div className="lg:max-w-xl xl:max-w-2xl">
							<h3 className="text-xl font-bold mb-4">
								{products[0]?.productTitle}
							</h3>
							<p>{products[0]?.productDescription}</p>
						</div>
					</div>

					{/* gallery section */}

					<div>
						<div className="pb-12 pt-6 flex flex-col justify-between lg:items-end">
							{/* amount */}
							<div className="font-bold flex justify-between my-4">
								<p className="mr-12">Amount/Meter</p>
								<p className="text-2xl">
									<span>ksh</span>
									{products[0]?.productPrice}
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
									buy now
								</Link>
							</div>
						</div>
					</div>

					{/* gallery section */}
					<div>
						<Gallery slides={SLIDES} options={OPTIONS} />
					</div>
				</div>
			</div>
		</div>
	);
};

export default WindowFilms;

"use client";
import { EmblaOptionsType } from "embla-carousel-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import image from "../../../public/desktop_hero.jpg";

import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Requests from "../utils/Requests";
import { Product } from "../utils/PropTypes";

const OPTIONS: EmblaOptionsType = {};

const responsive = {
	superLargeDesktop: {
		// the naming can be any, depends on you.
		breakpoint: { max: 4000, min: 3000 },
		items: 5,
	},
	desktop: {
		breakpoint: { max: 3000, min: 1024 },
		items: 3,
	},
	tablet: {
		breakpoint: { max: 1024, min: 464 },
		items: 2,
	},
	mobile: {
		breakpoint: { max: 464, min: 0 },
		items: 1,
	},
};

const WindowFilms: React.FC = () => {
	const [products, setProducts] = useState<any[]>([]);
	const [finalCurrent, setFinalCurrent] = useState<Product>();
	let [productListFinal, setProductListFinal] = useState<any[]>([]);

	const fetchProducts = async () => {
		try {
			const res = await fetch(
				`${process.env.NEXT_PUBLIC_BASE_URL}${Requests.fetchProducts}`
			);
			const data = await res.json();
			setProducts(data.data[0].attributes.productComponent);
		} catch (err) {
			console.log(err);
		}
	};

	useEffect(() => {
		fetchProducts();
	}, []);

	if (!products.length) {
		return <div className="text-center text-2xl">loading...</div>;
	}

	// if (!productList.length) {
	// 	return <div>Loading productsList</div>;
	// }

	let current = products[0];
	let productList = products?.filter((e) => e !== current);
	// productListFinal = productList;
	let list: any[];

	const buttonHandler = (e: any) => {
		productList.push(current);

		for (let product of productList) {
			// console.log(product.productTitle);

			if (product.id === Number(e.target.alt)) {
				let temp = product;
				current = temp;

				list = productList.filter((e) => e !== product);
				// console.log(productList);
			}
		}

		setProductListFinal(list);
		setFinalCurrent(current);
	};

	for (let l of productListFinal) {
		console.log(l.productTitle);
	}

	// if (!productListFinal.length) {
	// 	return <div>Loading productsListFinal</div>;
	// }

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
						<div className="w-full h-full relative">
							<Image
								src={
									finalCurrent
										? `${process.env.NEXT_PUBLIC_BASE_URL}${finalCurrent?.productImage.data.attributes.url}`
										: `${process.env.NEXT_PUBLIC_BASE_URL}${current?.productImage.data.attributes.url}`
								}
								width={600}
								height={600}
								alt="image"
								className="py-5 lg:py-0 lg:mr-12 xl:max-w-3xl"
							/>
						</div>

						<div className="lg:max-w-xl xl:max-w-2xl">
							<h3 className="text-2xl font-bold mb-4">
								{finalCurrent
									? finalCurrent.productTitle
									: current?.productTitle}
							</h3>
							<p>
								{finalCurrent
									? finalCurrent.productDescription
									: current?.productDescription}
							</p>
							<h2 className="font-bold text-lg pt-5 pb-3">
								{finalCurrent
									? finalCurrent.productFunction
									: current?.productFunction}
							</h2>
							<p>
								{finalCurrent
									? finalCurrent.productFunctionDescription
									: current?.productFunctionDescription}
							</p>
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
									{finalCurrent
										? finalCurrent.productPrice
										: current?.productPrice}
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
									className="bg-maroon-500 text-white-100 rounded flex items-center justify-center px-6 py-4 uppercase"
									href="#"
								>
									buy now
								</Link>
							</div>
						</div>
					</div>

					<div>
						<Carousel
							responsive={responsive}
							swipeable={false}
							draggable={true}
							showDots={true}
							ssr={true} // means to render carousel on server-side.
							infinite={true}
							autoPlay={false}
							autoPlaySpeed={100}
							keyBoardControl={true}
							customTransition="all .5"
							transitionDuration={500}
							containerClass="carousel-container"
							removeArrowOnDeviceType={["tablet", "mobile"]}
							dotListClass="custom-dot-list-style"
							itemClass="carousel-item-padding-40-px"
						>
							{productListFinal.length
								? productListFinal?.map((product) => {
										return (
											<button
												type="button"
												title={product.productTitle}
												className="boder-2 w-36 h-36"
												key={product.id}
												onClick={buttonHandler}
											>
												<Image
													src={`${process.env.NEXT_PUBLIC_BASE_URL}${product?.productImage.data.attributes.url}`}
													alt={product.id}
													width={500}
													height={500}
												/>
											</button>
										);
								  })
								: productList?.map((product) => {
										return (
											<button
												type="button"
												title={product.productTitle}
												className="boder-2 w-36 h-36"
												key={product.id}
												onClick={buttonHandler}
											>
												<Image
													src={`${process.env.NEXT_PUBLIC_BASE_URL}${product?.productImage.data.attributes.url}`}
													alt={product.id}
													width={500}
													height={500}
												/>
											</button>
										);
								  })}
						</Carousel>
					</div>
				</div>
			</div>
		</div>
	);
};

export default WindowFilms;

"use client";
import Link from "next/link";
import Image from "next/image";
import { Suspense, useEffect, useState } from "react";

import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Requests from "../../../utils/Requests";
import { Product, OptionalImages } from "../../../utils/PropTypes";

const responsive = {
	desktop: {
		breakpoint: { max: 3000, min: 1024 },
		items: 3,
		paritialVisibilityGutter: 60,
	},
	tablet: {
		breakpoint: { max: 1024, min: 464 },
		items: 2,
		paritialVisibilityGutter: 50,
	},
	mobile: {
		breakpoint: { max: 464, min: 0 },
		items: 1,
		paritialVisibilityGutter: 30,
	},
};

const Discounted: React.FC = () => {
	const [products, setProducts] = useState<any[]>([]);
	const [finalCurrent, setFinalCurrent] = useState<Product>();
	const [imageArrayFinal, setImageArrayFinal] = useState<OptionalImages[]>([]);
	const [finalTemp, setFinalTemp] = useState<OptionalImages>();

	const fetchProducts = async () => {
		try {
			const res = await fetch(
				`${process.env.NEXT_PUBLIC_BASE_URL}${Requests.fetchProducts}`
			);
			const data = await res.json();

			setProducts(data.data[10].attributes.productInfo);
		} catch (err) {
			console.log(err);
		}
	};

	useEffect(() => {
		fetchProducts();
	}, []);

	if (!products.length) {
		return (
			<div className="text-center text-2xl capitalize">
				Will be fetched after setting up domains...
			</div>
		);
	}

	let current = products[0].image;

	let list: any[];
	const arrImages = products[0]?.optionalImages.data;

	const buttonHandler = (e: any) => {
		for (let image of arrImages) {
			if (image && image.id === Number(e.target.alt)) {
				let temp = image;
				current = temp;
				setFinalTemp(temp);

				list = arrImages.filter((item: OptionalImages) => item !== image);
			}
		}
		setImageArrayFinal(list);
		setFinalCurrent(current);
	};

	let result = [];
	result.push(finalTemp);

	return (
		<div>
			<div className="container text-sm">
				<div>
					<ul className="flex flex-wrap justify-evenly h-24 mt-2 lg:justify-start">
						<li>
							<Link
								href="/wallpapers"
								className="px-4 py-1 border-r-2 focus:bg-maroon-200 lg:px-6 lg:py-2"
							>
								Standard
							</Link>
						</li>
						<li>
							<Link
								href="/wallpapers/discounted"
								className="px-4 py-1 border-r-2 lg:px-6 lg:py-2 focus:bg-maroon-200"
							>
								Discounted
							</Link>
						</li>
						<li>
							<Link
								href="/wallpapers/premium"
								className="px-4 py-1 border-r-2 lg:px-6 lg:py-2 focus:bg-maroon-200"
							>
								Premium
							</Link>
						</li>
					</ul>
					<Suspense fallback={<div>Data not found!</div>}>
						<div className="my-4 lg:flex lg:justify-between xl:justify-center xl:items-center">
							<div className="w-full h-full relative">
								<Image
									src={
										finalTemp
											? `${process.env.NEXT_PUBLIC_BASE_URL}${finalTemp?.attributes.url}`
											: `${process.env.NEXT_PUBLIC_BASE_URL}${products[0]?.image.data.attributes.url}`
									}
									width={600}
									height={600}
									alt="image"
									className="py-5 lg:py-0 lg:mr-12 xl:max-w-3xl"
								/>
							</div>

							<div className="lg:max-w-xl xl:max-w-2xl">
								<h3 className="text-2xl font-bold mb-4 capitalize">
									{products[0]?.title}
								</h3>
								<p>{products[0]?.productDescription}</p>
								<h2 className="font-bold text-lg pt-5 pb-3">
									{products[0]?.functionTitle}
								</h2>
								<p>{products[0]?.functionDescription}</p>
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
										{products[0]?.price}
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
										buy now rn{" "}
									</Link>
								</div>
							</div>
						</div>

						<div>
							<Carousel
								ssr
								partialVisbile
								// deviceType={deviceType}
								itemClass="image-item"
								responsive={responsive}
								className="bg-white-200"
							>
								{imageArrayFinal?.length
									? imageArrayFinal?.map((product) => {
											return (
												<button
													type="button"
													key={product.id}
													title={product.attributes.name}
													className="w-full h-full p-5 md:h-56 md:w-56 lg:h-60 lg:w-60"
													onClick={buttonHandler}
												>
													<Image
														src={`${process.env.NEXT_PUBLIC_BASE_URL}${product?.attributes.url}`}
														alt={product.id}
														width={600}
														height={600}
													/>
												</button>
											);
									  })
									: products[0]?.optionalImages.data.map(
											(singleData: OptionalImages) => {
												return (
													<button
														type="button"
														key={singleData.id}
														title={singleData.attributes.name}
														className="w-full h-full p-5 md:h-56 md:w-56 lg:h-60 lg:w-60"
														onClick={buttonHandler}
													>
														<Image
															src={`${process.env.NEXT_PUBLIC_BASE_URL}${singleData?.attributes.url}`}
															alt={singleData.id}
															width={600}
															height={600}
														/>
													</button>
												);
											}
									  )}
							</Carousel>
						</div>
					</Suspense>
				</div>
			</div>
		</div>
	);
};

export default Discounted;

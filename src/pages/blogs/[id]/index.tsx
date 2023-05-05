import Image from "next/image";
import Link from "next/link";

import { Blogs } from "../../../utils/PropTypes";
import secondaryImage2 from "../../../../public/blogs/09C9701.jpg";

const BlogPost = ({ article }: { article: Blogs }) => {
	return (
		<div>
			<div className="container">
				{/* main wrapper */}
				<div className="my-5 md:flex md:justify-between lg:justify-around xl:justify-evenly">
					{/* card content */}
					<div className="py-2 mr-5 lg:mr-0 lg:w-full lg:max-w-2xl xl:max-w-3xl">
						<div>
							<Image
								priority
								src={secondaryImage2}
								alt="seconday image"
								width={600}
								height={600}
								className="h-60 object-cover lg:w-full lg:max-w-2xl lg:h-96 xl:max-w-3xl"
							/>
						</div>
						{/* card body */}
						<div className="p-2 lg:max-w-2xl lg:p-4 xl:max-w-3xl xl:p-8 xl:pl-4">
							<h1 className="text-lg font-bold pb-4 text-maroon-500 lg:text-2xl">
								{article.id}
							</h1>
							<p className="text-sm">
								Lorem ipsum dolor sit amet consectetur adipisicing elit.
								Mollitia modi minima beatae voluptatum, saepe praesentium
								repellat facilis optio fugiat temporibus unde tempore ab in
								similique quae asperiores accusamus dignissimos laboriosam.
							</p>
							<br />
							<p className="text-sm">
								Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ad
								molestias sit quo dolore non veniam eaque voluptates saepe
								asperiores, ipsa tempore voluptas qui illo consequuntur rem
								pariatur sint quasi eum?
							</p>
							<p className="text-sm">
								Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime
								cumque assumenda quo minima fugiat laborum, libero velit ratione
								incidunt ex alias, debitis vero cum blanditiis tempore quis
								possimus excepturi tenetur.
							</p>
						</div>
					</div>
					{/* aside */}
					<div className="my-10 md:my-0">
						<h3 className="text-lg font-semibold">Recomendations</h3>
						<div className="">
							{Array(4).fill(
								<Link href={`/blogs/${1}`} key={1}>
									{/* w-40 h-auto md:w-32 lg:w-44 xl:w-48 */}
									<div className="hover:shadow-xl hover:shadow-black-200  my-5 md:w-64 lg:w-full lg:max-w-md lg:flex lg:justify-center lg:items-center">
										{/* blog header */}
										<div>
											<Image
												src={secondaryImage2}
												alt="blog post image"
												width={300}
												height={300}
												className="w-full h-40 object-cover md:h-32 lg:w-60"
											/>
										</div>
										{/* blog body */}
										<div className="px-3 py-4 md:py-2 lg:w-52 xl:w-60 lg:py-1">
											<h3 className="text-md text-maroon-500 font-semibold md:text-xs lg:text-sm">
												Lorem ipsum dolor sit amet consectetur adipisicing elit.
												Aliquam, ullam?
											</h3>

											<p className="pt-2 text-xs flex items-center">
												<span className="pr-2">
													<svg
														xmlns="http://www.w3.org/2000/svg"
														fill="none"
														viewBox="0 0 24 24"
														strokeWidth={1.5}
														stroke="currentColor"
														className="w-4 h-4"
													>
														<path
															strokeLinecap="round"
															strokeLinejoin="round"
															d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
														/>
													</svg>
												</span>
												<span className="text-maroon-500 xl:text-sm">
													Lorem, ipsum dolor.
												</span>
											</p>
											<p className="text-sm py-1 md:text-xs md:h-10 md:overflow-y-hidden lg:text-sm lg:h-12">
												Lorem ipsum dolor sit amet consectetur adipisicing elit.
												Non, odit quas quisquam sint earum quia at animi, cumque
												recusandae tenetur quidem dolor voluptatum
											</p>
										</div>
									</div>
								</Link>
							)}
							<Link
								href="/blogs"
								className="border-b-2 border-maroon-500 text-maroon-500 hover:text-white-100 hover:bg-maroon-500"
							>
								View All
							</Link>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

// export const getStaticProps = async (context: { params: { id: any } }) => {
// 	const res = await fetch(
// 		`http://rubyinteriors.co.ke/wp-json/wp/v2/posts/${context.params.id}?_fields=id,date,slug,title,content,excerpt,status`
// 	);

// 	const article = await res.json();

// 	return {
// 		props: {
// 			article,
// 		},
// 	};
// };

// export const getStaticPaths = async () => {
// 	const res = await fetch(
// 		"https://ruby-app-5zy29.ondigitalocean.app/api/product?populate=deep"
// 	);

// 	const articles = await res.json();
// 	const ids = articles.map((article: Blogs) => article.id);
// 	const paths = ids.map((id: number) => ({ params: { id: id.toString() } }));

// 	return {
// 		paths,
// 		fallback: false,
// 	};
// };

export default BlogPost;

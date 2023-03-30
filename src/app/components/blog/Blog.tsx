import Link from "next/link";
import Button from "../button/Button";

const Blog = () => {
	return (
		<div>
			<Link href="#" className=" md:w-52 lg:w-80 xl:w-96">
				{/* card body */}
				<div className="py-10 px-3 bg-white-200">
					<h4 className="font-medium text-2xl text-maroon-500 mb-6">
						Window Blinds
					</h4>
					<p className="py-2 text-sm flex items-center">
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
						<span>August 23, 2023</span>
					</p>
					<p className="text-sm pt-3 pb-6">
						One stop shop for vertical blinds, roller blinds and zebra blinds.
						Fabricated upon order to fit your window.
					</p>

					<Link
						title="Read More"
						href="#"
						className="border-b-2 border-maroon-500 text-maroon-500 pb-1"
					>
						Read More{" "}
					</Link>
				</div>
			</Link>
		</div>
	);
};

export default Blog;

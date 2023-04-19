import Link from "next/link";
import { Blogs } from "../../utils/PropTypes";

const Blog = ({ title, date, excerpt, id }: Blogs) => {
	return (
		<div className="embla__slide min-w-0 flex-grow-0 flex-shrink-0 basis-11/12 mr-4 md:mr-7 md:basis-6/12 lg:basis-5/12 lg:mr-2 xl:basis-4/12">
			{/* card body */}
			<div className="py-10 px-3 bg-white-200 md:py-6">
				<h4 className="font-medium text-2xl text-maroon-500 mb-6">{title}</h4>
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
					<span>{date}</span>
				</p>
				<p className="text-sm pt-3 pb-6">{excerpt.replace(/\"/g, "")}</p>
				<Link
					title="Read More"
					href={`/blogs/${id}`}
					className="border-b-2 border-maroon-500 text-maroon-500 pb-1"
				>
					Read More{" "}
				</Link>
			</div>
		</div>
	);
};

export default Blog;

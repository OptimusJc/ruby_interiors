import Image from "next/image";
import Link from "next/link";

import { Blogs } from "../../utils/PropTypes";

const Blog = ({ title, description, id, url }: Blogs) => {
	return (
		<div className="min-w-0 flex-grow-0 flex-shrink-0 basis-11/12 md:mr-2 md:basis-6/12 lg:basis-5/12 lg:mr-2 xl:basis-4/12">
			<Link
				href={{
					pathname: `/blogs/${id}`,
					query: {
						title: title,
						description: description,
						url: url,
					},
				}}
				passHref
				as={`/blogs/${id}`}
				key={id}
			>
				{/* w-40 h-auto md:w-32 lg:w-44 xl:w-48 */}
				<div className="hover:shadow-xl hover:shadow-black-200  my-5 lg:w-96">
					{/* blog header */}
					<div>
						<Image
							src={url}
							alt="blog post image"
							width={300}
							height={300}
							className="w-full h-48 lg:h-60"
						/>
					</div>
					{/* blog body */}
					<div className="px-3 py-6 bg-white-100">
						<h3 className="text-md font-semibold">{title}</h3>
						<p className="text-sm py-2 lg:py-4">
							{`${description.substring(0, 90)}...`}
						</p>
					</div>
				</div>
			</Link>
		</div>
	);
};

export default Blog;

import { Blogs } from "@/utils/PropTypes";
import { GetStaticProps } from "next";
import Image from "next/image";
import Link from "next/link";

import secondaryImage1 from "../../../public/blogs/09C9701.jpg";
import secondaryImage2 from "../../../public/blogs/1TA(2).jpg";
import mainBlogImage from "../../../public/blogs/Verticle-Blinds-blue.jpg";
import Blog from "../../components/blog/Blog";
import Loading from "../../components/loading/Loading";
import fetchBlogs from "@/utils/fetchBlogs";

const BlogPosts: React.FC = ({ blogs }: any) => {
	console.log(blogs);

	// const matterResult = matter();
	return (
		<div>
			{/* intro section */}
			<div>
				<div className="container lg:mt-4">
					<div className="flex flex-col lg:flex-row lg:justify-around">
						<div className="my-4 lg:max-w-xl">
							<div className="my-2">
								<p className="py-1 text-xs capitalize text-maroon-500 font-semibold lg:text-sm">
									information center
								</p>
								<h1 className="py-1 text-2xl font-bold md:pb-4 lg:pb-5 lg:text-4xl">
									Blogs
								</h1>
								<p className="text-sm ">
									Lorem ipsum dolor, sit amet consectetur adipisicing elit.
									Sapiente laborum ratione omnis repellendus tempora provident
									ducimus necessitatibus quisquam atque obcaecati? Est maxime
									eaque dicta velit placeat ipsam! Rem, accusantium iste.
								</p>
								<br />
								<p className="text-sm ">
									Lorem ipsum dolor, sit amet consectetur adipisicing elit.
									Sapiente laborum ratione omnis repellendus tempora provident
									ducimus necessitatibus quisquam atque obcaecati? Est maxime
									eaque dicta velit placeat ipsam! Rem, accusantium iste.
								</p>
							</div>
							<div className="flex flex-col md:flex-row md:justify-around md:my-6">
								<Image
									src={secondaryImage1}
									alt="secondary image 1"
									width={400}
									height={400}
									className="mb-4 h-40 w-full object-cover object-center mr-4"
								/>
								<Image
									src={secondaryImage2}
									alt="secondary image 2"
									width={400}
									height={400}
									className="h-40 w-full object-cover object-center"
								/>
							</div>
						</div>

						<div className="hidden lg:block">
							<Image
								priority
								src={mainBlogImage}
								alt="main blogs image"
								className="lg:max-w-lg"
							/>
						</div>
					</div>
				</div>
			</div>

			{/* blog posts section */}
			<div className="bg-maroon-200 lg:my-12">
				<div className="container">
					{/* blogs container */}
					<div className="py-12">
						<h2 className="text-lg font-bold my-5 md:text-center md:text-xl md:max-w-xl md:mx-auto lg:text-2xl ">
							Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo
							animi delectus repellendus
						</h2>
						{/* blogs wrapper */}
						<div className="md:flex md:flex-row md:flex-wrap md:justify-evenly">
							{blogs.map((blog: any) => {
								return (
									<Blog
										key={blog.id}
										description={blog.description}
										title={blog.title}
										url={blog.image.data.attributes.url}
										id={blog.id}
									/>
								);
							})}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export const getStaticProps: GetStaticProps<{ blogs: Blogs[] }> = async (
	context
) => {
	const blogs = await fetchBlogs();

	return {
		props: {
			blogs,
		},
	};
};

export default BlogPosts;

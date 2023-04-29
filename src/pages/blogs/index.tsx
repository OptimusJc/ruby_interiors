import { Suspense } from "react";
import Blog from "../../components/blog/Blog";
import Link from "next/link";
import Loading from "../../components/loading/Loading";
import { Blogs } from "@/utils/PropTypes";
import { GetStaticProps } from "next";

const BlogPosts: React.FC = ({ blogs }: any) => {
	const newBlogs = blogs.slice(1);

	return (
		<div className="p-3">
			<h1 className="font-bold text-4xl text-center mb-5">
				Information Center
			</h1>

			<div className="md:flex md:flex-wrap justify-around">
				{newBlogs &&
					newBlogs?.map((blog: any) => {
						const par1 = "<p>";
						const par2 = "</p>";
						const hellip = "[&hellip;]";

						const garbage =
							".svg]{width:48px}.elementor-widget-image img{vertical-align:middle;display:inline-block} /*! elementor - v3.8.1 - 13-11-2022 */ .elementor-heading-title{padding:0;margin:0;line-height:1}.elementor-widget-heading .elementor-heading-title[class*=elementor-size-]>a{color:inherit;font-size:inherit;line-height:inherit}.elementor-widget-heading .elementor-heading-title.elementor-size-small{font-size:15px}.elementor-widget-heading .elementor-heading-title.elementor-size-medium{font-size:19px}.elemento";

						const parFiltered1 = blog.excerpt.rendered.replace(par1, " ");
						const parFiltered2 = parFiltered1.replace(par2, " ");
						const parFiltered3 = parFiltered2.replace(
							'svg"]{width:48px}.elementor-widget-image img{vertical-align:middle;display:inline-block}',
							""
						);
						const parFiltered4 = parFiltered3.replace(garbage, " ");
						const finalBlogExcerpt = parFiltered4.replace(hellip, " ");

						return (
							<Suspense
								fallback={<Loading content="blogs page" />}
								key={blog.id}
							>
								<Link
									href={`/blogs/${blog.id}`}
									className="mb-3 p-3 text-sm md:basis-6/12 xl:w-64"
								>
									<div className="border-2 border-maroon-200  shadow-white-200 hover:bg-white-200 hover:shadow-lg hover:border-white-200 p-2">
										<h3 className="text-maroon-500 font-bold text-xl mb-4">
											{blog.title.rendered}
										</h3>
										<p className="py-2 text-xs flex items-center">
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
											<span>{blog.date}</span>
										</p>
										<p>{finalBlogExcerpt}</p>
									</div>
								</Link>
							</Suspense>
						);
					})}
			</div>
		</div>
	);
};

export const getStaticProps: GetStaticProps<{ blogs: Blogs[] }> = async (
	context
) => {
	const res = await fetch(
		"http://rubyinteriors.co.ke/wp-json/wp/v2/posts?_fields=id,date,slug,title,content,excerpt,status"
	);
	const blogs = await res.json();
	return {
		props: {
			blogs,
		},
	};
};

export default BlogPosts;

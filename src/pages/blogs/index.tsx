// import Blog from "../../components/blog/Blog";
// import Link from "next/link";

// const fetchBlogs = async () => {
// 	const res = await fetch(
// 		"http://rubyinteriors.co.ke/wp-json/wp/v2/posts?_fields=id,date,slug,title,content,excerpt,status"
// 	);
// 	const blogs = await res.json();
// 	return blogs;
// };

const Blogs = () => {
	return <div>Blogs</div>;
	// 	const blogs = await fetchBlogs();

	// 	if (!blogs.length) {
	// 		<div>Loading blogs</div>;
	// 	}

	// 	return (
	// 		<div className="p-3">
	// 			<h1 className="font-bold text-4xl text-center mb-5">
	// 				Information Center
	// 			</h1>

	// 			<div className="md:flex md:flex-wrap justify-around">
	// 				{blogs.map((blog: any) => {
	// 					const par1 = "<p>";
	// 					const par2 = "</p>";
	// 					const hellip = "[&hellip;]";

	// 					const parFiltered1 = blog.excerpt.rendered.replace(par1, "");
	// 					const parFiltered2 = parFiltered1.replace(par2, "");
	// 					const finalBlogExcerpt = parFiltered2.replace(hellip, "");

	// 					return (
	// 						<div
	// 							key={blog.id}
	// 							className="bg-white-200 mb-3 p-3 text-sm md:basis-5/12 xl:w-64"
	// 						>
	// 							<h3 className="text-maroon-500 font-bold text-xl mb-4">
	// 								{blog.title.rendered}
	// 							</h3>
	// 							<p className="py-2 text-xs flex items-center">
	// 								<span className="pr-2">
	// 									<svg
	// 										xmlns="http://www.w3.org/2000/svg"
	// 										fill="none"
	// 										viewBox="0 0 24 24"
	// 										strokeWidth={1.5}
	// 										stroke="currentColor"
	// 										className="w-4 h-4"
	// 									>
	// 										<path
	// 											strokeLinecap="round"
	// 											strokeLinejoin="round"
	// 											d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
	// 										/>
	// 									</svg>
	// 								</span>
	// 								<span>{blog.date}</span>
	// 							</p>
	// 							<p>{finalBlogExcerpt}</p>
	// 							<Link href={``}>Read More</Link>
	// 						</div>
	// 					);
	// 				})}
	// 			</div>
	// 		</div>
	// 	);
};

export default Blogs;

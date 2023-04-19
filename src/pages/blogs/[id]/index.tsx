import { Blogs } from "../../../utils/PropTypes";
import Link from "next/link";

const BlogPost = ({ article }: { article: Blogs }) => {
	let content = article.content.rendered.replace(/(<([^>]+)>)/gi, "");
	let content2 = content.replace(/class="[^"]*elementor[^"]*"/g, "");
	let content3 = content2.replace(/[^"]*elementor[^"]*="/g, "");

	return (
		<div>
			<div className="container">
				<div className="max-w-5xl mx-auto text-center">
					<section>
						<h1 className="font-bold text-center text-2xl capitalize p-4">
							{article.title.rendered}
						</h1>

						<article>
							<p className="py-2">{content3}</p>
							<Link href="/blogs" className="text-maroon-500 border-b-2 py-1 ">
								Go back
							</Link>
						</article>
					</section>
				</div>
			</div>
		</div>
	);
};

export const getStaticProps = async (context: { params: { id: any } }) => {
	const res = await fetch(
		`http://rubyinteriors.co.ke/wp-json/wp/v2/posts/${context.params.id}?_fields=id,date,slug,title,content,excerpt,status`
	);

	const article = await res.json();

	return {
		props: {
			article,
		},
	};
};

export const getStaticPaths = async () => {
	const res = await fetch(
		`http://rubyinteriors.co.ke/wp-json/wp/v2/posts/?_fields=id,date,slug,title,content,excerpt,status`
	);

	const articles = await res.json();
	const ids = articles.map((article: Blogs) => article.id);
	const paths = ids.map((id: number) => ({ params: { id: id.toString() } }));

	return {
		paths,
		fallback: false,
	};
};

export default BlogPost;

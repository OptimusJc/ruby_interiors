import Requests from "@/utils/Requests";
import { mediaUrl, serverStrapi, strapiFetcher } from "@/utils/strapi";
import type { Article, StrapiList } from "@/types/strapi";

const FALLBACK_IMAGE = "/blogs/09C9701.jpg";

/** Slim card shape used by the home-page carousel. */
export type BlogCard = {
  id: number;
  slug: string;
  title: string;
  description: string;
  url: string;
};

export function toBlogCard(article: Article): BlogCard {
  return {
    id: article.id,
    slug: article.slug,
    title: article.title,
    description: article.excerpt ?? "",
    url: mediaUrl(article.coverImage, "medium") ?? FALLBACK_IMAGE,
  };
}

/** Latest posts (newest first, no body text). Works in the browser and in getStaticProps. */
const fetchBlogs = async (): Promise<BlogCard[]> => {
  const url = Requests.fetchArticles();
  const result =
    typeof window === "undefined"
      ? await serverStrapi<StrapiList<Article>>(url)
      : await strapiFetcher<StrapiList<Article>>(url);

  return result.data.filter((article) => article.slug).map(toBlogCard);
};

export default fetchBlogs;

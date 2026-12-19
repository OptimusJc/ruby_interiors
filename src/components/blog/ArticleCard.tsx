import Image from "next/image";
import Link from "next/link";
import { mediaUrl } from "@/utils/strapi";
import type { Article } from "@/types/strapi";

export const FALLBACK_BLOG_IMAGE = "/blogs/Verticle-Blinds-blue.jpg";

export function formatDate(value?: string | null): string | null {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  // Fixed locale and time zone: the server and the visitor's browser must
  // produce identical text or React fails to hydrate.
  return date.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function ArticleCard({ article }: { article: Article }) {
  const image = mediaUrl(article.coverImage, "medium") ?? FALLBACK_BLOG_IMAGE;
  const date = formatDate(article.publishedOn ?? article.publishedAt);

  return (
    <Link
      href={`/blogs/${article.slug}`}
      className="group block overflow-hidden rounded-xl bg-white shadow-sm transition-shadow hover:shadow-xl"
    >
      <div className="relative h-48 lg:h-56">
        <Image
          src={image}
          alt={article.coverImage?.alternativeText || article.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="px-4 py-5">
        <p className="mb-2 flex flex-wrap items-center gap-x-2 text-xs text-gray-500">
          {article.blogCategory?.name && (
            <span className="rounded-full bg-red-50 px-2 py-0.5 font-medium text-red-700">
              {article.blogCategory.name}
            </span>
          )}
          {date && <span>{date}</span>}
          {article.readingMinutes ? <span>· {article.readingMinutes} min read</span> : null}
        </p>
        <h3 className="text-base font-semibold text-gray-900 group-hover:text-red-700">
          {article.title}
        </h3>
        {article.excerpt && (
          <p className="mt-2 line-clamp-3 text-sm text-gray-600">{article.excerpt}</p>
        )}
      </div>
    </Link>
  );
}

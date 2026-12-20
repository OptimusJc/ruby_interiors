import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PLACEHOLDER_IMAGE, mediaUrl } from "@/utils/strapi";
import { cn } from "@/utils/classname";
import type { Article } from "@/types/strapi";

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

/** "Window Blinds · 4 min read", the line above an article title. */
export function articleMeta(article: Article, ...extra: (string | null | undefined)[]): string {
  return [
    ...extra,
    article.blogCategory?.name,
    article.readingMinutes ? `${article.readingMinutes} min read` : null,
  ]
    .filter(Boolean)
    .join(" · ");
}

/**
 * Blog article tile. `featured` lays it out wide (image beside the text) for
 * the top of the blog page.
 */
export default function ArticleCard({
  article,
  featured = false,
}: {
  article: Article;
  featured?: boolean;
}) {
  const image =
    mediaUrl(article.coverImage, featured ? "large" : "medium") ?? PLACEHOLDER_IMAGE;
  const meta = articleMeta(article, featured ? "Featured" : null);
  const TitleTag = featured ? "h2" : "h3";

  return (
    <Link
      href={`/blogs/${article.slug}`}
      className={cn(
        "group card-interactive flex h-full flex-col",
        featured && "md:grid md:grid-cols-2",
      )}
    >
      <div
        className={cn(
          "relative aspect-[4/3] w-full overflow-hidden border-gray-200 bg-gray-50",
          featured ? "border-b md:aspect-auto md:min-h-[320px] md:border-b-0 md:border-r" : "border-b",
        )}
      >
        <Image
          src={image}
          alt={article.coverImage?.alternativeText || ""}
          fill
          priority={featured}
          sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div
        className={cn(
          "flex flex-1 flex-col justify-between gap-4",
          featured ? "p-6 md:p-8" : "p-5",
        )}
      >
        <div className="flex flex-col gap-2">
          {meta && <p className="text-xs font-semibold text-brand-700">{meta}</p>}
          <TitleTag
            className={cn(
              "text-balance font-semibold text-gray-900 transition-colors group-hover:text-brand-700",
              featured ? "text-2xl tracking-tight md:text-3xl" : "text-lg",
            )}
          >
            {article.title}
          </TitleTag>
          {article.excerpt && (
            <p
              className={cn(
                "text-pretty text-gray-600",
                featured ? "text-base" : "line-clamp-3 text-sm",
              )}
            >
              {article.excerpt}
            </p>
          )}
        </div>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
          {featured ? "Read full guide" : "Read article"}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

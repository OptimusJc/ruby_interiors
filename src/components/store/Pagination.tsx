import Link from "next/link";
import type { UrlObject } from "url";
import { buttonVariants } from "@/components/ui/button";

type PaginationProps = {
  page: number;
  pageCount: number;
  /** Builds the link for a page number. */
  hrefFor: (page: number) => UrlObject | string;
};

function pagesToShow(page: number, pageCount: number): (number | "…")[] {
  const pages = new Set<number>([1, pageCount, page - 1, page, page + 1]);
  const sorted = Array.from(pages)
    .filter((n) => n >= 1 && n <= pageCount)
    .sort((a, b) => a - b);

  const result: (number | "…")[] = [];
  sorted.forEach((n, i) => {
    if (i > 0 && n - sorted[i - 1] > 1) result.push("…");
    result.push(n);
  });
  return result;
}

export default function Pagination({ page, pageCount, hrefFor }: PaginationProps) {
  if (pageCount <= 1) return null;

  const base = buttonVariants({ variant: "secondary", size: "sm", className: "min-w-9" });
  const current = buttonVariants({ size: "sm", className: "min-w-9" });

  return (
    <nav aria-label="Pagination" className="mt-10 flex flex-wrap items-center justify-center gap-2">
      {page > 1 && (
        <Link href={hrefFor(page - 1)} scroll className={base} rel="prev">
          Previous
        </Link>
      )}
      {pagesToShow(page, pageCount).map((n, i) =>
        n === "…" ? (
          <span key={`gap-${i}`} className="px-1 text-gray-400">
            …
          </span>
        ) : (
          <Link
            key={n}
            href={hrefFor(n)}
            aria-current={n === page ? "page" : undefined}
            className={
              n === page
                ? current
                : base
            }
          >
            {n}
          </Link>
        ),
      )}
      {page < pageCount && (
        <Link href={hrefFor(page + 1)} className={base} rel="next">
          Next
        </Link>
      )}
    </nav>
  );
}

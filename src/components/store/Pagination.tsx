import Link from "next/link";
import type { UrlObject } from "url";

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

  const base =
    "rounded-md border px-3 py-2 text-sm transition-colors border-gray-300 text-gray-700 hover:border-red-700 hover:text-red-700";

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
                ? "rounded-md border border-red-700 bg-red-700 px-3 py-2 text-sm text-white"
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

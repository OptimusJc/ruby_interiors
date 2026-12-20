import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type ProductProps = {
  href: string;
  url: string | StaticImageData;
  title: string;
  description: string;
  /** Short spec shown beside the title, e.g. "Made to Fit". */
  tag?: string;
};

/** Product-type card of the home page's "Products & Services" grid. */
function Product({ href, url, title, description, tag }: ProductProps) {
  return (
    <Link href={`/${href}`} className="group card-interactive flex h-full flex-col">
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-gray-200 bg-gray-50">
        <Image
          src={url}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-lg font-semibold text-gray-900 transition-colors group-hover:text-brand-700">
              {title}
            </h3>
            {tag && <span className="shrink-0 text-xs font-medium text-gray-500">{tag}</span>}
          </div>
          <p className="line-clamp-3 text-pretty text-sm text-gray-600">{description}</p>
        </div>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
          View details
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

export default Product;

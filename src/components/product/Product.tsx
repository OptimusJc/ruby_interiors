import Image from "next/image";
import Link from "next/link";

type ProductProps = {
  href: string;
  url: any;
  title: string;
  description: string;
};

function Product({ href, url, title, description }: ProductProps) {
  return (
    <Link
      href={`/${href}`}
      className="group card-interactive block w-full md:w-52 lg:w-80 xl:w-96"
    >
      <div className="overflow-hidden bg-gray-50">
        <Image
          src={url}
          width={400}
          height={400}
          className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-36 lg:h-64"
          alt={title}
        />
      </div>

      <div className="space-y-2 p-6 text-left">
        <h3 className="line-clamp-2 text-lg font-semibold leading-tight text-gray-900 transition-colors group-hover:text-brand-700">
          {title}
        </h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-gray-600">{description}</p>
        <span className="inline-flex items-center gap-1 pt-2 text-sm font-semibold text-brand-700">
          View details
          <svg
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  );
}

export default Product;

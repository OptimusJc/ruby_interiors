import Image from "next/image";
import Link from "next/link";

type ProductType<T> = {
  key: T;
  href: string;
  url: any;
  title: string;
  description: string;
};

function Product<T>({ key, href, url, title, description }: ProductType<T>) {
  return (
    <Link
      href={`/${href}`}
      className="group relative block w-full md:w-52 lg:w-80 xl:w-96 
                 bg-white rounded-2xl overflow-hidden
                 border border-gray-200 shadow-sm
                 transform transition-all duration-300 ease-out
                 hover:scale-[1.02] hover:-translate-y-2 
                 hover:shadow-2xl hover:shadow-gray-200/50
                 hover:border-maroon-300
                 focus:outline-none focus:ring-4 focus:ring-maroon-200 focus:ring-opacity-50
                 active:scale-[0.98]"
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-gray-50">
        <Image
          src={url}
          width={400}
          height={400}
          className="w-full h-56 md:h-36 lg:h-64 object-cover
                     transition-transform duration-500 ease-out
                     group-hover:scale-110"
          alt="product item"
        />

        {/* Gradient Overlay on Hover */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent
                        opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        {/* Floating Action Indicator */}
        <div
          className="absolute top-4 right-4 
                        bg-white/90 backdrop-blur-sm rounded-full p-2
                        transform translate-x-8 opacity-0
                        group-hover:translate-x-0 group-hover:opacity-100
                        transition-all duration-300 delay-100"
        >
          <svg
            className="w-4 h-4 text-maroon-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
        </div>
      </div>

      {/* Content Container */}
      <div className="p-6 space-y-3">
        {/* Title */}
        <h4
          className="font-semibold text-xl text-gray-900 
                       group-hover:text-maroon-600 
                       transition-colors duration-300
                       line-clamp-2 leading-tight"
        >
          {title}
        </h4>

        {/* Description */}
        <p
          className="text-gray-600 text-sm leading-relaxed line-clamp-3
                      group-hover:text-gray-700 transition-colors duration-300"
        >
          {description}
        </p>

        {/* CTA Text */}
        <div
          className="pt-2 flex items-center text-maroon-500 font-medium text-sm
                        opacity-0 group-hover:opacity-100 
                        transform translate-y-2 group-hover:translate-y-0
                        transition-all duration-300 delay-150"
        >
          View Details
          <svg
            className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
      </div>

      {/* Bottom Border Accent */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-maroon-500 to-red-500
                      transform scale-x-0 group-hover:scale-x-100 
                      transition-transform duration-300 origin-left"
      />
    </Link>
  );
}

export default Product;

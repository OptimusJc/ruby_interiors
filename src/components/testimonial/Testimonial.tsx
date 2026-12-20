import { Quote, Star } from "lucide-react";
import { Testimony } from "@/utils/PropTypes";

/** One testimonial card: a Google review (with stars) or a client note. */
const Testimonial: React.FC<Testimony> = ({ text, author_name, rating, source }) => {
  return (
    <figure className="group/card relative flex h-full flex-col justify-between gap-5 overflow-hidden rounded-lg border border-gray-200 bg-white p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg">
      <Quote
        aria-hidden
        className="absolute -right-2 -top-2 h-20 w-20 rotate-180 text-brand-50 transition-colors duration-300 group-hover/card:text-brand-100"
      />

      <div className="relative flex flex-col gap-4">
        {rating != null && (
          <span className="flex" aria-label={`${rating} out of 5 stars`}>
            {Array.from({ length: 5 }, (_, i) => (
              <Star
                key={i}
                aria-hidden
                className={
                  i < rating
                    ? "h-4 w-4 fill-brand-700 text-brand-700"
                    : "h-4 w-4 text-gray-300"
                }
              />
            ))}
          </span>
        )}
        <blockquote className="text-pretty text-base text-gray-800">“{text}”</blockquote>
      </div>

      <figcaption className="relative flex items-center gap-3 border-t border-gray-200 pt-4">
        <span
          aria-hidden
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-sm font-semibold text-brand-700 transition-colors duration-300 group-hover/card:bg-brand-700 group-hover/card:text-white"
        >
          {author_name.charAt(0).toUpperCase()}
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-semibold capitalize text-gray-900">
            {author_name}
          </span>
          {source && <span className="truncate text-xs text-gray-500">{source}</span>}
        </span>
      </figcaption>
    </figure>
  );
};

export default Testimonial;

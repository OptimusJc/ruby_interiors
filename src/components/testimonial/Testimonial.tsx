import { Star } from "lucide-react";
import { Testimony } from "@/utils/PropTypes";

/** A Google review on the home page. */
const Testimonial: React.FC<Testimony> = ({ text, author_name, rating }) => {
  return (
    <figure className="flex h-full flex-col justify-between gap-5 rounded-lg border border-gray-200 bg-gray-50 p-6">
      <blockquote className="text-pretty text-base text-gray-800">
        “{text.trim()}”
      </blockquote>
      <figcaption className="flex items-center justify-between gap-3 border-t border-gray-200 pt-4">
        <span className="text-sm font-semibold capitalize text-gray-900">{author_name}</span>
        <span className="flex items-center gap-1.5" aria-label={`${rating} out of 5 stars`}>
          <span className="flex" aria-hidden>
            {Array.from({ length: 5 }, (_, i) => (
              <Star
                key={i}
                className={
                  i < rating
                    ? "h-4 w-4 fill-brand-700 text-brand-700"
                    : "h-4 w-4 text-gray-300"
                }
              />
            ))}
          </span>
          <span className="text-sm font-semibold tabular-nums text-brand-700" aria-hidden>
            {rating.toFixed(1)}
          </span>
        </span>
      </figcaption>
    </figure>
  );
};

export default Testimonial;

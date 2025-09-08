import Image from "next/image";
import quotes from "../../../public/quotation-marks-svgrepo-com.svg";
import { Testimony } from "@/utils/PropTypes";

type RatingsPropsType = {
  rating: number;
  totalStars: number;
};

const Ratings: React.FC<RatingsPropsType> = ({ rating, totalStars = 5 }) => {
  return (
    <div className="flex justify-center items-center space-x-1">
      {Array.from({ length: totalStars }, (_, i) => (
        <span
          className={`text-xl transition-all duration-200 ${
            i < rating
              ? "text-yellow-400 drop-shadow-sm scale-110"
              : "text-gray-300"
          }`}
          key={i}
        >
          {i < rating ? "★" : "☆"}
        </span>
      ))}
      <span className="ml-2 text-sm font-medium text-gray-600">{rating}.0</span>
    </div>
  );
};

const Testimonial: React.FC<Testimony> = ({ text, author_name, rating }) => {
  return (
    <div className="px-3 h-full">
      <div
        className="relative h-full bg-white rounded-2xl shadow-lg hover:shadow-xl 
                      transform transition-all duration-300 ease-out
                      hover:-translate-y-1 border border-gray-100
                      group overflow-hidden"
      >
        {/* Background Gradient */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-white via-gray-50/50 to-red-50/30 
                        opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        {/* Quote Icon */}
        <div className="absolute -top-4 left-6 z-40">
          <div
            className="bg-gradient-to-br from-maroon-500 to-red-700 
                          p-3 rounded-full shadow-lg
                          transform group-hover:scale-110 group-hover:rotate-6
                          transition-all duration-300"
          >
            <Image
              src={quotes}
              className="w-6 h-6 filter brightness-0 invert"
              alt="quotation mark"
            />
          </div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 pt-8 pb-6 px-6 h-full flex flex-col">
          {/* Quote Text */}
          <div className="flex-grow mb-6">
            <blockquote
              className="text-gray-700 text-base leading-relaxed 
                                 italic font-light text-center
                                 group-hover:text-gray-800 transition-colors duration-300"
            >
              "{text}"
            </blockquote>
          </div>

          {/* Author Section */}
          <div className="mt-auto pt-4 border-t border-gray-300 space-y-3">
            {/* Author Info */}
            <div className="text-center">
              <div
                className="w-12 h-12 bg-gradient-to-br from-red-100 to-red-200 
                              rounded-full mx-auto mb-3 flex items-center justify-center
                              group-hover:from-red-200 group-hover:to-red-300
                              transition-all duration-300"
              >
                <span className="text-red-800 font-bold text-lg">
                  {author_name.charAt(0).toUpperCase()}
                </span>
              </div>

              <h4
                className="font-semibold text-gray-900 text-base capitalize mb-1
                           group-hover:text-maroon-700 transition-colors duration-300"
              >
                {author_name}
              </h4>

              <p className="text-gray-500 text-sm mb-3">Verified Customer</p>
            </div>

            {/* Rating */}
            <Ratings rating={rating} totalStars={5} />
          </div>

          {/* Decorative Elements */}
          <div
            className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 
                          transition-opacity duration-300"
          >
            <div className="w-20 h-20 border-2 border-red-300 rounded-full" />
          </div>

          <div
            className="absolute bottom-6 right-6 opacity-5 group-hover:opacity-10 
                          transition-opacity duration-300"
          >
            <div className="w-16 h-16 bg-red-200 rounded-full" />
          </div>
        </div>

        {/* Bottom Accent */}
        <div
          className="absolute bottom-0 left-0 right-0 h-1 
                        bg-gradient-to-r from-red-700 via-maroon-500 to-red-800
                        transform scale-x-0 group-hover:scale-x-100 
                        transition-transform duration-500 origin-center"
        />
      </div>
    </div>
  );
};

export default Testimonial;

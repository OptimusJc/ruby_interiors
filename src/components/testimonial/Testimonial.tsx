import Image from "next/image";
import quotes from "../../../public/quotation-marks-svgrepo-com.svg";
import { Testimony } from "@/utils/PropTypes";

type RatingsPropsType = {
  rating: number;
  totalStars: number;
};

const Ratings: React.FC<RatingsPropsType> = ({ rating, totalStars = 5 }) => {
  return (
    <div>
      {Array.from({ length: totalStars }, (_, i) => (
        <span className="text-yellow-500 p-[2px] text-xl" key={i}>
          {i < rating ? "★" : "☆"}
        </span>
      ))}
    </div>
  );
};

const Testimonial: React.FC<Testimony> = ({ text, author_name, rating }) => {
  return (
    <div className="embla__slide min-w-0 flex-grow-0 flex-shrink-0 basis-11/12 mr-4 md:basis-6/12 md:mr-2 lg:mr-1">
      <div className="relative my-5 md:my-16">
        <div className="bg-maroon-200 p-3 w-fit -top-8 left-0 absolute z-10 rounded-full md:left-2 md:-top-7 lg:left-10">
          <Image src={quotes} className="w-8" alt="quotation image" />
        </div>
        <div className="text-center px-4 py-10 bg-white-100 lg:w-11/12">
          <p className="text-sm pb-4">{text}</p>
          <p className="text-sm font-bold mb-4">{author_name}</p>

          <Ratings rating={rating} totalStars={5} />
        </div>
      </div>
    </div>
  );
};

export default Testimonial;

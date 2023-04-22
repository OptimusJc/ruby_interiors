import Image from "next/image";
import quotes from "../../../public/quotation-marks-svgrepo-com.svg";
import StarRatings from "react-star-ratings";
import { Testimony } from "@/utils/PropTypes";

const Testimonial: React.FC<Testimony> = ({ text, author_name, rating }) => {
	const changeRating = () => {
		return;
	};

	return (
		<div className="embla__slide min-w-0 flex-grow-0 flex-shrink-0 basis-11/12 mr-4 md:basis-6/12 md:mr-2 lg:mr-1">
			<div className="relative my-5 md:my-16">
				<div className="bg-maroon-200 p-3 w-fit -top-8 left-0 absolute z-10 rounded-full md:left-2 md:-top-7 lg:left-10">
					<Image src={quotes} className="w-8" alt="quotation image" />
				</div>
				<div className="text-center px-4 py-10 bg-white-100 lg:w-11/12">
					<p className="text-sm pb-4">{text}</p>
					<p className="text-sm font-bold mb-4">{author_name}</p>

					<StarRatings
						rating={rating}
						starRatedColor="#9b1c21"
						starDimension="20px"
						changeRating={changeRating}
						numberOfStars={rating}
						name="rating"
					/>
				</div>
			</div>
		</div>
	);
};

export default Testimonial;

import Image from "next/image";
import quotes from "../../../../public/quotation-marks-svgrepo-com.svg";

const Testimonial = () => {
	return (
		<div className="relative my-5 md:my-16">
			<div className="bg-maroon-200 p-3 w-fit -top-8 left-0 absolute z-10 rounded-full md:left-2 md:-top-7">
				<Image src={quotes} className="w-8" alt="quotation image" />
			</div>

			<div className="text-center px-4 py-10 bg-white-100 lg:w-96">
				<p className="text-sm pb-4">
					Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem,
					quis!
				</p>
				<p className="text-sm font-bold">lorem ipsum</p>
			</div>
		</div>
	);
};

export default Testimonial;

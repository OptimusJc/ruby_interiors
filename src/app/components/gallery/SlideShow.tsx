import Image from "next/image";
import styles from "./gallery.module.css";
import imageByIndex from "./imageByIndex";

type Props = {
	slides: number[];
	embla_ref: HTMLDivElement;
};

const SlideShow: React.FC<Props> = ({ slides, embla_ref }) => (
	// embla__viewport
	<div className="overflow-hidden h-48 w-full" ref={embla_ref}>
		{/* embla__container */}
		<div className="flex min-w-max border-2">
			{slides.map((index) => (
				// embla__slide
				<div className="flex-grow-0 flex-shrink-0 basis-full" key={index}>
					{/* embla__slide_number */}
					<div className="w-11 h-11 z-1 absolute top-2 right-2 rounded-lg text-maroon-200 font-bold text-center">
						<span>{index + 1}</span>
					</div>
					{/* embla__slide__image */}
					<Image
						className="block w-80 object-cover h-44"
						src={imageByIndex(index)}
						alt="Your alt text"
					/>
				</div>
			))}
		</div>
	</div>
);

export default SlideShow;

import { useState, useEffect, useCallback, useRef } from "react";
import useEmblaCarousel, { EmblaOptionsType } from "embla-carousel-react";
import { Thumb } from "./GalleryThumbsButton";
import imageByIndex from "./imageByIndex";
import SlideShow from "./SlideShow";
import styles from "./gallery.module.css";

type PropType = {
	slides: number[];
	options?: EmblaOptionsType;
};

const Gallery: React.FC<PropType> = ({ slides, options }) => {
	const [selectedIndex, setSelectedIndex] = useState(0);
	const [emblaMainRef, emblaMainApi] = useEmblaCarousel(options);
	const [emblaThumbsRef, emblaThumbsApi] = useEmblaCarousel({
		containScroll: "keepSnaps",
		dragFree: true,
	});

	const onThumbClick = useCallback(
		(index: number) => {
			if (!emblaMainApi || !emblaThumbsApi) return;
			if (emblaThumbsApi.clickAllowed()) emblaMainApi.scrollTo(index);
		},
		[emblaMainApi, emblaThumbsApi]
	);

	const onSelect = useCallback(() => {
		if (!emblaMainApi || !emblaThumbsApi) return;
		setSelectedIndex(emblaMainApi.selectedScrollSnap());
		emblaThumbsApi.scrollTo(emblaMainApi.selectedScrollSnap());
	}, [emblaMainApi, emblaThumbsApi, setSelectedIndex]);

	useEffect(() => {
		if (!emblaMainApi) return;
		onSelect();
		emblaMainApi.on("select", onSelect);
		emblaMainApi.on("reInit", onSelect);
	}, [emblaMainApi, onSelect]);

	return (
		<div className="bg-maroon-200 ">
			<SlideShow embla_ref={emblaMainRef} slides={slides} />
			<div
				// className={styles["embla-thumbs"]}
				className="border-2"
			>
				<div className={styles["embla-thumbs__viewport"]} ref={emblaThumbsRef}>
					<div className={styles["embla-thumbs__container"]}>
						{slides.map((index) => (
							<Thumb
								onClick={() => onThumbClick(index)}
								selected={index === selectedIndex}
								index={index}
								imgSrc={imageByIndex(index)}
								key={index}
							/>
						))}
					</div>
				</div>
			</div>
		</div>
	);
};

export default Gallery;
